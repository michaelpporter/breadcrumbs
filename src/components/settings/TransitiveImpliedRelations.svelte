<script lang="ts">
	import {
		ArrowDown,
		ArrowUp,
		ClipboardIcon,
		PlusIcon,
		SaveIcon,
	} from "lucide-svelte";
	import { Menu, Notice } from "obsidian";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";
	import type {
		BreadcrumbsSettings,
		EdgeField,
	} from "src/interfaces/settings";
	import { log } from "src/logger";
	import type BreadcrumbsPlugin from "src/main";
	import { reactive_settings } from "src/stores/reactive_settings.svelte";
	import { effect_counter } from "src/utils/perf";
	import { Mermaid } from "src/utils/mermaid";
	import { split_and_trim } from "src/utils/strings";
	import {
		get_transitive_rule_name,
		input_transitive_rule_schema,
		parse_transitive_relation,
		stringify_transitive_relation,
		// transitive_rule_to_edges,
	} from "src/utils/transitive_rules";
	import ChevronOpener from "../button/ChevronOpener.svelte";
	import RenderExternalCodeblock from "../obsidian/RenderExternalCodeblock.svelte";
	import Tag from "../obsidian/tag.svelte";
	import EdgeFieldSelector from "../selector/EdgeFieldSelector.svelte";

	interface Props {
		plugin: BreadcrumbsPlugin;
	}

	let { plugin }: Props = $props();

	type TransitiveRule =
		BreadcrumbsSettings["implied_relations"]["transitive"][number];

	const settings = $derived(reactive_settings.current);

	// Settings pages can render in their own document (phones, Obsidian 1.16+),
	// so look elements up via this root's `.doc`, not the global `document`.
	let root_el: HTMLElement | undefined = $state();
	let bulk_str = $state("");

	const transitives = $derived<TransitiveRule[]>(
		settings.implied_relations.transitive,
	);
	let opens = $state<boolean[]>([]);

	const tick_opens_sync = effect_counter(
		"TransitiveImpliedRelations.opens_sync",
	);
	$effect.pre(() => {
		tick_opens_sync();
		if (opens.length !== transitives.length) {
			opens = transitives.map(() => false);
		}
	});

	let filter = $state("");

	const autosave = () => {
		settings.is_dirty = true;
		plugin.saveSettingsDebounced();
	};

	const actions = {
		save: async () => {
			for (const { close_field } of transitives) {
				if (!close_field) {
					return new Notice(
						t("settings.transitive.notice.closing_empty"),
					);
				}
			}

			await plugin.flushPendingSettings();
		},

		make_id: (rule_i: number) => `BC-transitive-rule-${rule_i}`,

		scroll_to: (rule_i: number) =>
			root_el?.doc
				.getElementById(actions.make_id(rule_i))
				?.scrollIntoView({ behavior: "smooth" }),

		add_transitive: () => {
			const new_length = transitives.push({
				name: "",
				chain: [],
				rounds: 1,
				close_reversed: false,
				close_field: settings.edge_fields[0].label,
			});

			opens[new_length - 1] = true;

			setTimeout(() => actions.scroll_to(new_length - 1), 0);

			autosave();
		},

		add_bulk: () => {
			const value = bulk_str.trim();
			if (!value) {
				return new Notice(t("settings.transitive.notice.no_rules"));
			}

			const lines = split_and_trim(value, "\n").filter(Boolean);

			const parsed = lines
				.map(parse_transitive_relation)
				.filter((r) => r.ok) as Extract<
				ReturnType<typeof parse_transitive_relation>,
				{ ok: true }
			>[];

			if (parsed.length !== lines.length) {
				return new Notice(
					t("settings.transitive.notice.bulk_syntax"),
				);
			}

			const validated = parsed.map((r) =>
				input_transitive_rule_schema({
					fields: plugin.settings.edge_fields,
				}).safeParse(r.data),
			);

			const validation_errors = validated.filter((r) => !r.success);

			if (validation_errors.length) {
				log.error(
					"Bulk-add transitive rule errors >",
					validation_errors.map((r) =>
						r.success ? null : r.error?.issues,
					),
				);

				return new Notice(
					t("settings.transitive.notice.bulk_logs"),
				);
			}

			validated.forEach((r) => {
				if (r.success) {
					transitives.push({ ...r.data, name: "", rounds: 1 });
				}
			});

			new Notice(
				t("settings.transitive.notice.bulk_added", {
					count: validated.length,
				}),
			);

			autosave();
		},

		copy_transitive: (i: number) => {
			const new_length = transitives.push({
				...transitives[i],
				name: t("settings.transitive.copy_name", {
					name: get_transitive_rule_name(transitives[i]),
				}),
			});

			opens[new_length - 1] = true;

			setTimeout(() => actions.scroll_to(new_length - 1), 0);

			autosave();
		},

		remove_transitive: (i: number) => {
			settings.implied_relations.transitive =
				settings.implied_relations.transitive.filter((_, j) => j !== i);
			opens = opens.filter((_, j) => j !== i);

			autosave();
		},

		rename_transitive: (i: number, new_name: string) => {
			if (transitives[i].name === new_name) return;

			transitives[i].name = new_name;

			autosave();
		},

		reorder_transitive: (i: number, j: number) => {
			const temp = transitives[i];
			transitives[i] = transitives[j];
			transitives[j] = temp;

			autosave();
		},

		add_chain_field: (i: number, field: EdgeField | undefined) => {
			if (!field) return;

			transitives[i].chain.push({ field: field.label });

			autosave();
		},

		remove_chain_field: (i: number, j: number) => {
			transitives[i].chain = transitives[i].chain.filter(
				(_, k) => k !== j,
			);

			autosave();
		},

		set_close_field: (i: number, field: EdgeField | undefined) => {
			if (!field) return;

			transitives[i].close_field = field.label;

			autosave();
		},

		set_rounds: (i: number, rounds: number) => {
			if (isNaN(rounds) || rounds < 0) return;

			transitives[i].rounds = rounds;

			autosave();
		},

		set_close_reversed: (i: number, reversed: boolean) => {
			transitives[i].close_reversed = reversed;

			autosave();
		},
	};

	const context_menus = {
		chain_field: (rule_i: number, attr_i: number) => (e: MouseEvent) => {
			const menu = new Menu();

			menu.addItem((item) =>
				item
					.setTitle(t("settings.edge_fields.remove_field"))
					.setIcon("x")
					.onClick(() => actions.remove_chain_field(rule_i, attr_i)),
			);

			menu.showAtMouseEvent(e);
		},
	};
</script>

<div
	class="BC-custom-transitive-implied-relations"
	bind:this={root_el}
>
	<p>
		{t("settings.transitive.intro")}
		<code>
			{stringify_transitive_relation({
				close_reversed: false,
				close_field: "sibling-in-law",
				chain: [{ field: "spouse" }, { field: "sibling" }],
			})}
		</code>{t("settings.transitive.example_note")}
	</p>

	<div class="bc:my-2 bc:flex bc:items-center bc:gap-2">
		<button class="bc:flex bc:items-center bc:gap-1" onclick={actions.save}>
			<SaveIcon size={ICON_SIZE} />
			{t("common.save")}
		</button>

		<div class="bc:flex bc:gap-1">
			<input
				type="text"
				placeholder={t("settings.transitive.filter_rules")}
				bind:value={filter}
			/>
			<button
				class="bc:w-8"
				aria-label={t("settings.edge_fields.clear_filter")}
				disabled={filter === ""}
				onclick={() => (filter = "")}
			>
				X
			</button>
		</div>

		{#if transitives.length > 3}
			<button
				class="bc:w-10"
				aria-label={t("settings.edge_fields.jump_to_bottom")}
				onclick={() => actions.scroll_to(transitives.length - 1)}
			>
				<ArrowDown size={ICON_SIZE} />
			</button>
		{/if}

		{#if settings.is_dirty}
			<span class="text-warning">{t("settings.edge_fields.dirty")}</span>
		{/if}
	</div>

	<div class="bc:flex bc:flex-col bc:gap-3">
		{#each transitives
			.map( (rule, rule_i) => ({ rule, rule_i, name: get_transitive_rule_name(rule) }), )
			.filter( (r) => r.name.includes(filter.toLowerCase()), ) as { rule, rule_i, name } (name + rule_i)}
			<!--  -->
			<details
				id={actions.make_id(rule_i)}
				class="bc:scroll-mt-40 bc:border bc:p-2"
				bind:open={opens[rule_i]}
			>
				<summary class="bc:flex bc:items-center bc:justify-between bc:gap-2">
					<div class="bc:flex bc:items-center bc:gap-2">
						<ChevronOpener open={opens[rule_i]} />

						<code> {name} </code>
					</div>

					<div class="bc:flex bc:gap-1">
						<button
							disabled={rule_i === 0}
							onclick={() =>
								actions.reorder_transitive(rule_i, rule_i - 1)}
						>
							<ArrowUp size={ICON_SIZE} />
						</button>
						<button
							disabled={rule_i === transitives.length - 1}
							onclick={() =>
								actions.reorder_transitive(rule_i, rule_i + 1)}
						>
							<ArrowDown size={ICON_SIZE} />
						</button>

						<button
							aria-label={t("settings.transitive.copy_rule")}
							onclick={() => actions.copy_transitive(rule_i)}
						>
							<ClipboardIcon size={ICON_SIZE} />
						</button>

						<button
							aria-label={t("settings.transitive.delete_rule")}
							onclick={() => actions.remove_transitive(rule_i)}
						>
							X
						</button>
					</div>
				</summary>

				{#key rule}
					<div class="bc:my-2 bc:flex bc:flex-col bc:gap-3 bc:px-4 bc:py-2">
						<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-3">
							<span class="bc:font-semibold"
								>{t("settings.transitive.edge_chain")}</span
							>

							{#if rule.chain.length}
								<div class="bc:flex bc:flex-wrap bc:gap-3">
									{#each rule.chain as attr, attr_i (attr_i + (attr.field ?? ""))}
										<Tag
											tag={attr.field ?? ""}
											title={t("settings.transitive.right_click_actions")}
											oncontextmenu={context_menus.chain_field(
												rule_i,
												attr_i,
											)}
										/>
									{/each}
								</div>
							{:else}
								<span class="search-empty-state bc:my-0">
									{t("settings.transitive.no_fields")}
								</span>
							{/if}

							<EdgeFieldSelector
								fields={settings.edge_fields}
								onselect={(f) =>
									actions.add_chain_field(rule_i, f)}
							/>
						</div>

						<div>
							<span class="bc:font-semibold"
								>{t("settings.transitive.closing_field")}</span
							>

							<EdgeFieldSelector
								undefine_on_change={false}
								fields={settings.edge_fields}
								field={settings.edge_fields.find(
									(f) => f.label === rule.close_field,
								)}
								onselect={(f) =>
									actions.set_close_field(rule_i, f)}
							/>
						</div>

						<div class="bc:flex bc:items-center bc:gap-2">
							<span class="bc:font-semibold"
								>{t("settings.transitive.close_reversed")}</span
							>

							<input
								type="checkbox"
								bind:checked={rule.close_reversed}
								onclick={(e) =>
									actions.set_close_reversed(
										rule_i,
										e.currentTarget.checked,
									)}
							/>
						</div>

						<div>
							<span class="bc:font-semibold"
								>{t("settings.transitive.rounds")}</span
							>

							<input
								type="number"
								min={0}
								max={10}
								value={rule.rounds}
								onblur={(e) =>
									actions.set_rounds(
										rule_i,
										+e.currentTarget.value,
									)}
							/>
						</div>

						<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-3">
							<span class="bc:font-semibold"
								>{t("settings.transitive.name")}</span
							>

							<div class="bc:flex bc:gap-1">
								<input
									type="text"
									value={rule.name}
									placeholder={t(
										"settings.transitive.rule_name",
									)}
									onblur={(e) =>
										actions.rename_transitive(
											rule_i,
											e.currentTarget.value,
										)}
								/>

								<button
									aria-label={t("settings.transitive.reset_name")}
									onclick={() =>
										actions.rename_transitive(rule_i, "")}
								>
									X
								</button>
							</div>
						</div>

						{#if opens[rule_i]}
							<RenderExternalCodeblock
								{plugin}
								type="mermaid"
								code={Mermaid.from_transitive_rule(rule)}
							/>
						{/if}
					</div>
				{/key}
			</details>
		{/each}

		<button
			class="bc:flex bc:items-center bc:gap-1"
			onclick={actions.add_transitive}
		>
			<PlusIcon size={ICON_SIZE} />
			{t("settings.transitive.add_rule")}
		</button>

		<details>
			<summary>{t("settings.transitive.bulk_title")}</summary>

			<div class="bc:flex bc:flex-col bc:gap-1">
				<p>
					{t("settings.transitive.bulk_intro")}<code
						>
						[field-one, field-two] -> close-field
					</code>{t("settings.transitive.bulk_outro")}
				</p>

				<textarea
					bind:value={bulk_str}
					class="bc:h-32 bc:w-60"
					placeholder="[up] <- down"
				></textarea>

				<button class="bc:w-60" onclick={actions.add_bulk}>
					{t("settings.transitive.bulk_add")}
				</button>
			</div>
		</details>

		<div
			class="bc:mt-4 bc:border bc:p-2"
			style="border-radius: var(--radius-m); border: var(--modal-border-width) solid var(--background-modifier-border);"
		>
			<div class="bc:mb-1 bc:font-semibold">
				{t("settings.transitive.self_is_sibling")}
			</div>
			<p class="bc:text-sm bc:mb-2">
				{t("settings.transitive.self_is_sibling_desc")}
			</p>
			<div class="bc:flex bc:flex-wrap bc:items-center bc:gap-1.5">
				{#each settings.self_is_sibling as label (label)}
					<Tag
						tag={label}
						title={t("settings.transitive.right_click_remove")}
						oncontextmenu={(e) => {
							const menu = new Menu();
							menu.addItem((item) =>
								item
									.setTitle(t("common.remove"))
									.setIcon("x")
									.onClick(() => {
										settings.self_is_sibling =
											settings.self_is_sibling.filter(
												(f) => f !== label,
											);
										autosave();
									}),
							);
							menu.showAtMouseEvent(e);
						}}
					/>
				{/each}

				<EdgeFieldSelector
					placeholder={t("settings.edge_fields.add_field")}
					fields={settings.edge_fields.filter(
						(f) => !settings.self_is_sibling.includes(f.label),
					)}
					onselect={(f) => {
						if (!f) return;
						settings.self_is_sibling.push(f.label);
						autosave();
					}}
				/>
			</div>
		</div>
	</div>
</div>

<style>
	.bc\:border {
		border-radius: var(--radius-m);
		border: var(--modal-border-width) solid
			var(--background-modifier-border);
	}
</style>
