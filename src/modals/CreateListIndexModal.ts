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
			text: "Create list index",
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
			name: "Link Kind",
			desc: "Format to use for links",
			select: {
				options: LINK_KINDS,
				value: this.options.link_kind,
				cb: (value) => void (this.options.link_kind = value),
			},
		});

		new_setting(contentEl, {
			name: "Indent",
			desc: "Indentation to use for each level",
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

		new_setting(contentEl, {
			name: "Prefer prevs/nexts order",
			desc: "At each level, notes on a chain built from the prevs/nexts groups come first in chain order; notes not on a chain keep the field sort above.",
			toggle: {
				value: this.options.chain_first ?? false,
				cb: (value) => void (this.options.chain_first = value),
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
				.setButtonText("Build & copy to clipboard")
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
								? `List index copied to clipboard, but it may be incomplete: it reached the limit of ${LIST_INDEX_MAX_COUNT.toLocaleString()} items. Try building it from a note lower down.`
								: "List index copied to clipboard",
							hit_limit ? 10_000 : undefined,
						);
					} else {
						new Notice("No list items to copy");
					}

					this.close();
				}),
		);
	}

	onClose() {
		this.contentEl.empty();
	}
}
