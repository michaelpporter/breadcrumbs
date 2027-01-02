<script lang="ts">
	import { ArrowDown, ArrowUp, PlusIcon, SaveIcon } from "lucide-svelte";
	import { Menu, Notice } from "obsidian";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";
	import {
		MERMAID_ARROW_TYPES,
		type EdgeField,
		type EdgeFieldGroup,
		type MermaidArrowType,
	} from "src/interfaces/settings";
	import type BreadcrumbsPlugin from "src/main";
	import { reactive_settings } from "src/stores/reactive_settings.svelte";
	import {
		remove_field_references,
		remove_group_references,
		rename_field_references,
		rename_group_references,
	} from "src/utils/edge_fields";
	import Tag from "../obsidian/tag.svelte";
	import EdgeFieldSelector from "../selector/EdgeFieldSelector.svelte";

	interface Props {
		plugin: BreadcrumbsPlugin;
	}

	let { plugin }: Props = $props();

	const settings = $derived(reactive_settings.current);

	// Settings pages can render in their own document (phones, Obsidian 1.16+),
	// so look elements up via this root's `.doc`, not the global `document`.
	let root_el: HTMLElement | undefined = $state();

	let filters = $state({
		fields: "",
		groups: "",
	});

	const autosave = () => {
		settings.is_dirty = true;
		plugin.saveSettingsDebounced();
	};

	const actions = {
		save: async () => {
			await plugin.flushPendingSettings();
		},

		fields: {
			make_id: (label: string) => `BC-edge-field-${label}`,

			scroll_to: (label: string) => {
				const el = root_el?.doc.getElementById(
					actions.fields.make_id(label),
				);

				if (el) {
					el.scrollIntoView({ behavior: "smooth", block: "center" });
					el.focus();
				}
			},

			add: () => {
				const field = {
					label: `Edge Field ${settings.edge_fields.length + 1}`,
				};

				settings.edge_fields.push(field);

				// Wait for Svelte to render the new item
				setTimeout(() => actions.fields.scroll_to(field.label), 0);

				autosave();
			},
			reorder: (from: number, to: number) => {
				if (from === to) return;
				const next = [...settings.edge_fields];
				const [item] = next.splice(from, 1);
				next.splice(to, 0, item);
				settings.edge_fields = next;

				autosave();
			},

			remove: (edge_field: EdgeField) => {
				settings.edge_fields = settings.edge_fields.filter(
					(f) => f.label !== edge_field.label,
				);

				// Clear/drop every other reference to the removed field. See
				// remove_field_references for the full list of slots covered.
				remove_field_references(settings, edge_field.label);

				autosave();
			},

			rename: (edge_field: EdgeField, new_label: string) => {
				if (edge_field.label === new_label) {
					return;
				} else if (new_label === "") {
					return new Notice(t("notices.field_label_empty"));
				} else if (
					settings.edge_fields.some((f) => f.label === new_label)
				) {
					return new Notice(t("notices.field_label_unique"));
				}

				// Point every reference at the new label. See
				// rename_field_references for the full list of slots covered.
				rename_field_references(settings, edge_field.label, new_label);

				// NOTE: Only rename the field after updating the references
				edge_field.label = new_label;

				autosave();
			},

			set_arrow: (edge_field: EdgeField, value: string) => {
				const target = settings.edge_fields.find(
					(f) => f.label === edge_field.label,
				);
				if (!target) return;

				target.mermaid_arrow =
					value === "" ? undefined : (value as MermaidArrowType);

				autosave();
			},

			set_hidden: (edge_field: EdgeField, hidden: boolean) => {
				const target = settings.edge_fields.find(
					(f) => f.label === edge_field.label,
				);
				if (!target) return;

				target.hide_in_views = hidden || undefined;

				autosave();
			},
		},

		groups: {
			make_id: (label: string) => `BC-edge-group-${label}`,

			scroll_to: (label: string) => {
				const el = root_el?.doc.getElementById(
					actions.groups.make_id(label),
				);

				if (el) {
					el.scrollIntoView({ behavior: "smooth", block: "center" });
					el.focus();
				}
			},

			add: () => {
				const group = {
					label: `Group ${settings.edge_field_groups.length + 1}`,
					fields: [],
				};

				settings.edge_field_groups.push(group);

				// Wait for Svelte to render the new item
				setTimeout(() => actions.groups.scroll_to(group.label), 0);

				autosave();
			},

			remove: (group: EdgeFieldGroup) => {
				settings.edge_field_groups = settings.edge_field_groups.filter(
					(g) => g.label !== group.label,
				);

				// Drop every view/command reference to the removed group. See
				// remove_group_references for the full list of slots covered.
				remove_group_references(settings, group.label);

				autosave();
			},

			rename: (group: EdgeFieldGroup, new_label: string) => {
				if (group.label === new_label) return;

				// Point every reference at the new label. See
				// rename_group_references for the full list of slots covered.
				rename_group_references(settings, group.label, new_label);

				group.label = new_label;

				autosave();
			},

			add_field: (
				group: EdgeFieldGroup | undefined,
				field_label: string,
			) => {
				if (!group) return;

				group.fields.push(field_label);

				autosave();
			},

			remove_field: (
				group: EdgeFieldGroup | undefined,
				field_label: string,
			) => {
				if (!group) return;

				group.fields = group.fields.filter((f) => f !== field_label);

				autosave();
			},
		},
	};

	const context_menus = {
		add_to_group: (edge_field: EdgeField) => (e: MouseEvent) => {
			const menu = new Menu();

			const available = settings.edge_field_groups.filter(
				(g) => !g.fields.includes(edge_field.label),
			);

			if (!available.length) {
				menu.addItem((item) =>
					item
						.setTitle(t("settings.edge_fields.no_groups"))
						.setDisabled(true),
				);
			} else {
				available.forEach((group) =>
					menu.addItem((item) =>
						item
							.setTitle(group.label)
							.setIcon("plus")
							.onClick(() =>
								actions.groups.add_field(
									group,
									edge_field.label,
								),
							),
					),
				);
			}

			menu.showAtMouseEvent(e);
		},

		field_group:
			(edge_field: EdgeField, group_label: string) => (e: MouseEvent) => {
				const menu = new Menu();

				menu.addItem((item) =>
					item
						.setTitle(t("settings.edge_fields.remove_from_group"))
						.setIcon("x")
						.onClick(() =>
							actions.groups.remove_field(
								settings.edge_field_groups.find(
									(g) => g.label === group_label,
								),
								edge_field.label,
							),
						),
				);

				menu.showAtMouseEvent(e);
			},

		group_field:
			(group: EdgeFieldGroup, field_label: string) => (e: MouseEvent) => {
				const menu = new Menu();

				menu.addItem((item) =>
					item
						.setTitle(t("settings.edge_fields.remove_field"))
						.setIcon("x")
						.onClick(() =>
							actions.groups.remove_field(group, field_label),
						),
				);

				menu.showAtMouseEvent(e);
			},
	};
</script>

<div class="bc:flex bc:flex-col" bind:this={root_el}>
	<div class="bc:my-2 bc:flex bc:items-center bc:gap-2">
		<button class="bc:flex bc:items-center bc:gap-1" onclick={actions.save}>
			<SaveIcon size={ICON_SIZE} />
			{t("common.save")}
		</button>

		{#if settings.is_dirty}
			<span class="text-warning">{t("settings.edge_fields.dirty")}</span>
		{/if}
	</div>

	<div class="bc:flex bc:items-center bc:gap-4">
		<h4>{t("settings.edge_fields.fields")}</h4>

		<div class="bc:flex bc:gap-1">
			<input
				type="text"
				placeholder={t("settings.edge_fields.filter_fields")}
				bind:value={filters.fields}
			/>
			<button
				class="bc:w-8"
				aria-label={t("settings.edge_fields.clear_filter")}
				disabled={filters.fields === ""}
				onclick={() => (filters.fields = "")}
			>
				X
			</button>
		</div>

		{#if settings.edge_fields.length > 3}
			<button
				class="bc:w-10"
				aria-label={t("settings.edge_fields.jump_to_bottom")}
				onclick={() =>
					actions.fields.scroll_to(
						settings.edge_fields.last()?.label ?? "",
					)}
			>
				<ArrowDown size={ICON_SIZE} />
			</button>
		{/if}
	</div>

	<div class="bc:flex bc:flex-col">
		{#each settings.edge_fields.filter( (f) => f.label.includes(filters.fields.toLowerCase()), ) as field, i}
			{@const group_labels = settings.edge_field_groups
				.filter((group) => group.fields.includes(field.label))
				.map((g) => g.label)}
			{@const field_i = settings.edge_fields.indexOf(field)}

			{#if i > 0}
				<hr class="bc:my-1 bc:opacity-20" />
			{/if}

			<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-1">
				<input
					id={actions.fields.make_id(field.label)}
					type="text"
					class="bc:w-48 bc:scroll-mt-40"
					placeholder={t("settings.edge_fields.field_label")}
					value={field.label}
					onblur={(e) =>
						actions.fields.rename(field, e.currentTarget.value)}
				/>
				<button
					class="bc:w-8"
					title={t("settings.edge_fields.remove_field_title")}
					onclick={() => actions.fields.remove(field)}
				>
					X
				</button>
				<button
					disabled={field_i === 0}
					title={t("settings.edge_fields.move_up")}
					onclick={() =>
						actions.fields.reorder(field_i, field_i - 1)}
				>
					<ArrowUp size={ICON_SIZE} />
				</button>
				<button
					disabled={field_i === settings.edge_fields.length - 1}
					title={t("settings.edge_fields.move_down")}
					onclick={() =>
						actions.fields.reorder(field_i, field_i + 1)}
				>
					<ArrowDown size={ICON_SIZE} />
				</button>
				<select
					class="dropdown"
					title={t("settings.edge_fields.arrow_title")}
					value={field.mermaid_arrow ?? ""}
					onchange={(e) =>
						actions.fields.set_arrow(
							field,
							e.currentTarget.value,
						)}
				>
					<option value="">{t("settings.edge_fields.default_arrow")}</option>
					{#each MERMAID_ARROW_TYPES as arrow}
						<option value={arrow}>{arrow}</option>
					{/each}
				</select>

				<label
					class="bc:flex bc:items-center bc:gap-1"
					title={t("settings.edge_fields.hide_title")}
				>
					<input
						type="checkbox"
						checked={field.hide_in_views ?? false}
						onchange={(e) =>
							actions.fields.set_hidden(
								field,
								e.currentTarget.checked,
							)}
					/>
					{t("settings.edge_fields.hide_in_side_views")}
				</label>

				{#each group_labels as group_label}
					<Tag
						tag={group_label}
						title={t("settings.edge_fields.tag_group_title")}
						onclick={() =>
							actions.groups.scroll_to(group_label)}
						oncontextmenu={context_menus.field_group(
							field,
							group_label,
						)}
					/>
				{/each}

				<button
					class="bc:w-6"
					title={t("settings.edge_fields.add_to_group")}
					onclick={context_menus.add_to_group(field)}
				>
					<PlusIcon size={ICON_SIZE} />
				</button>
			</div>
		{/each}

		<button
			class="bc:mt-2 bc:flex bc:items-center bc:gap-1"
			onclick={actions.fields.add}
		>
			<PlusIcon size={ICON_SIZE} />
			{t("settings.edge_fields.new_edge_field")}
		</button>
	</div>

	<hr />

	<div class="bc:flex bc:items-center bc:gap-4">
		<h4>{t("settings.edge_fields.groups")}</h4>

		<div class="bc:flex bc:gap-1">
			<input
				type="text"
				placeholder={t("settings.edge_fields.filter_groups")}
				bind:value={filters.groups}
			/>
			<button
				class="bc:w-8"
				aria-label={t("settings.edge_fields.clear_filter")}
				disabled={filters.groups === ""}
				onclick={() => (filters.groups = "")}
			>
				X
			</button>
		</div>

		{#if settings.edge_field_groups.length > 3}
			<button
				class="bc:w-10"
				aria-label={t("settings.edge_fields.jump_to_bottom")}
				onclick={() =>
					actions.groups.scroll_to(
						settings.edge_field_groups.last()?.label ?? "",
					)}
			>
				<ArrowDown size={ICON_SIZE} />
			</button>
		{/if}
	</div>

	<div class="bc:flex bc:flex-col bc:gap-7">
		{#each settings.edge_field_groups.filter( (group) => group.label.includes(filters.groups.toLowerCase()), ) as group}
			<div class="bc:flex bc:flex-col bc:gap-2">
				<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-1">
					<input
						id={actions.groups.make_id(group.label)}
						type="text"
						class="bc:w-48 bc:scroll-mt-40"
						placeholder={t("settings.edge_fields.group_label")}
						value={group.label}
						onblur={(e) =>
							actions.groups.rename(group, e.currentTarget.value)}
					/>

					<button
						class="bc:w-8"
						title={t("settings.edge_fields.remove_group")}
						onclick={() => actions.groups.remove(group)}
					>
						X
					</button>
				</div>

				<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-1.5">
					<span>{t("settings.edge_fields.fields")}</span>

					{#each group.fields as field_label}
						<div class="bc:flex bc:items-center bc:gap-0.5">
							<Tag
								tag={field_label}
								title={t("settings.edge_fields.tag_field_title")}
								onclick={() =>
									actions.fields.scroll_to(field_label)}
								oncontextmenu={context_menus.group_field(
									group,
									field_label,
								)}
							/>
						</div>
					{/each}

					{#if !group.fields.length}
						<span class="search-empty-state bc:my-0">
							{t("settings.edge_fields.no_fields")}
						</span>
					{/if}

					<EdgeFieldSelector
						placeholder={t("settings.edge_fields.add_field")}
						fields={settings.edge_fields.filter(
							(f) => !group.fields.includes(f.label),
						)}
						onselect={(f) =>
							actions.groups.add_field(group, f.label)}
					/>
				</div>
			</div>
		{/each}

		<button class="bc:flex bc:items-center bc:gap-1" onclick={actions.groups.add}>
			<PlusIcon size={ICON_SIZE} />
			{t("settings.edge_fields.new_group")}
		</button>
	</div>
</div>
