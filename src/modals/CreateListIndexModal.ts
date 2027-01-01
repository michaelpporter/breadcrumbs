import type { App, TFile } from "obsidian";
import { Modal, Notice, Setting } from "obsidian";
import type { ListIndexOptions } from "src/commands/list_index";
import {
	build_list_index,
	LIST_INDEX_MAX_COUNT,
} from "src/commands/list_index";
import EdgeSortIdSettingItem from "src/components/settings/EdgeSortIdSettingItem.svelte";
import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import ShowAttributesSettingItem from "src/components/settings/ShowAttributesSettingItem.svelte";
import type { EdgeSortId } from "src/const/graph";
import { LINK_KINDS } from "src/const/links";
import type { EdgeAttribute } from "src/graph/utils";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { _add_settings_show_node_options } from "src/settings/ShowNodeOptions";
import { active_file_store } from "src/stores/active_file";
import { resolve_field_group_labels } from "src/utils/edge_fields";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";
import { get } from "svelte/store";

export class CreateListIndexModal extends Modal {
	plugin: BreadcrumbsPlugin;
	options: ListIndexOptions;
	active_file: TFile | null = get(active_file_store);

	constructor(app: App, plugin: BreadcrumbsPlugin) {
		super(app);

		this.plugin = plugin;
		this.options = plugin.settings.commands.list_index.default_options;
	}

	onOpen() {
		if (!this.active_file) {
			this.close();
			return;
		}

		const { contentEl, plugin } = this;

		contentEl.createEl("h2", {
			text: t("modal.list_index.title"),
		});

		mount(FieldGroupLabelsSettingItem, {
			target: contentEl,
			props: {
				field_group_labels: this.options.field_group_labels,
				edge_field_groups: plugin.settings.edge_field_groups,
				select_cb: (value: string[]) => {
					// Tracking groups for the UI
					this.options.field_group_labels = value;

					// Settings fields for the build call
					this.options.fields = resolve_field_group_labels(
						plugin.settings.edge_field_groups,
						this.options.field_group_labels,
					);
				},
			},
		});

		new_setting(contentEl, {
			name: t("settings.list_index.link_kind.name"),
			desc: t("settings.list_index.link_kind.desc"),
			select: {
				options: LINK_KINDS,
				labels: {
					none: t("settings.list_index.link_kind.none"),
					wiki: t("settings.list_index.link_kind.wiki"),
					markdown: t("settings.list_index.link_kind.markdown"),
				},
				value: this.options.link_kind,
				cb: (value) => void (this.options.link_kind = value),
			},
		});

		new_setting(contentEl, {
			name: t("settings.list_index.indent.name"),
			desc: t("settings.list_index.indent.desc"),
			input: {
				value: this.options.indent,
				cb: (value) => void (this.options.indent = value),
			},
		});

		mount(EdgeSortIdSettingItem, {
			target: contentEl,
			props: {
				edge_sort_id: this.options.edge_sort_id,
				select_cb: (value: EdgeSortId) => {
					this.options.edge_sort_id = value;
				},
			},
		});

		mount(ShowAttributesSettingItem, {
			target: contentEl,
			props: {
				show_attributes: this.options.show_attributes,
				select_cb: (value: EdgeAttribute[]) => {
					this.options.show_attributes = value;
				},
			},
		});

		_add_settings_show_node_options(
			plugin,
			contentEl,
			{
				get: () => this.options.show_node_options,
				set: (value) => (this.options.show_node_options = value),
			},
			{ save_and_refresh: false },
		);

		new Setting(contentEl).addButton((btn) =>
			btn
				.setButtonText(t("modal.list_index.submit"))
				.setCta()
				.onClick(async () => {
					let hit_limit = false;
					const list_index = build_list_index(
						plugin.graph,
						this.active_file!.path,
						plugin.settings,
						{
							...this.options,
							// Resolve now — the saved `fields` is a snapshot from
							// when the groups were picked, so it misses fields
							// added to a group later (see #781).
							fields: resolve_field_group_labels(
								plugin.settings.edge_field_groups,
								this.options.field_group_labels,
							),
						},
						plugin.app,
						() => (hit_limit = true),
					);

					if (list_index) {
						await navigator.clipboard.writeText(list_index);

						new Notice(
							hit_limit
								? t("notices.list_index_limit", {
										limit: LIST_INDEX_MAX_COUNT.toLocaleString(),
									})
								: t("notices.list_index_copied"),
							hit_limit ? 10_000 : undefined,
						);
					} else {
						new Notice(t("notices.list_index_empty"));
					}

					this.close();
				}),
		);
	}

	onClose() {
		this.contentEl.empty();
	}
}
