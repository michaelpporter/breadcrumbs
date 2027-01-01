import { Notice } from "obsidian";
import EdgeSortIdSettingItem from "src/components/settings/EdgeSortIdSettingItem.svelte";
import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import type { EdgeSortId } from "src/const/graph";
import type { EdgeAttribute } from "src/graph/utils";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";
import ShowAttributesSettingItem from "../components/settings/ShowAttributesSettingItem.svelte";
import { _add_settings_show_node_options } from "./ShowNodeOptions";

export const _add_settings_tree_view = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.tree.collapse.name"),
		desc: t("settings.tree.collapse.desc"),
		toggle: {
			value: plugin.settings.views.side.tree.collapse,
			cb: async (checked) => {
				plugin.settings.views.side.tree.collapse = checked;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.tree.find_root.name"),
		desc: t("settings.tree.find_root.desc"),
		toggle: {
			value: plugin.settings.views.side.tree.find_root,
			cb: async (checked) => {
				plugin.settings.views.side.tree.find_root = checked;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(FieldGroupLabelsSettingItem, {
		target: containerEl,
		props: {
			name: t("settings.tree.find_root_groups.name"),
			description: t("settings.tree.find_root_groups.desc"),
			edge_field_groups: plugin.settings.edge_field_groups,
			field_group_labels:
				plugin.settings.views.side.tree.find_root_field_group_labels,
			select_cb: async (value: string[]) => {
				plugin.settings.views.side.tree.find_root_field_group_labels =
					value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.tree.default_depth.name"),
		desc: t("settings.tree.default_depth.desc"),
		input: {
			value: plugin.settings.views.side.tree.default_depth.toString(),
			cb: async (value) => {
				const int = parseInt(value);
				if (isNaN(int)) {
					new Notice(t("notices.depth_number"));
					return;
				} else if (int < 0) {
					new Notice(t("notices.depth_non_negative"));
					return;
				}

				plugin.settings.views.side.tree.default_depth = int;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(EdgeSortIdSettingItem, {
		target: containerEl,
		props: {
			edge_sort_id: plugin.settings.views.side.tree.edge_sort_id,
			select_cb: async (value: EdgeSortId) => {
				plugin.settings.views.side.tree.edge_sort_id = value;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(ShowAttributesSettingItem, {
		target: containerEl,
		props: {
			show_attributes: plugin.settings.views.side.tree.show_attributes,
			select_cb: async (value: EdgeAttribute[]) => {
				plugin.settings.views.side.tree.show_attributes = value;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(FieldGroupLabelsSettingItem, {
		target: containerEl,
		props: {
			name: t("settings.tree.field_groups.name"),
			description: t("settings.tree.field_groups.desc"),
			edge_field_groups: plugin.settings.edge_field_groups,
			field_group_labels:
				plugin.settings.views.side.tree.field_group_labels,
			select_cb: async (value: string[]) => {
				plugin.settings.views.side.tree.field_group_labels = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.tree.merge_fields.name"),
		desc: t("settings.tree.merge_fields.desc"),
		toggle: {
			value: plugin.settings.views.side.tree.merge_fields,
			cb: async (value) => {
				plugin.settings.views.side.tree.merge_fields = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.tree.lock_view.name"),
		desc: t("settings.tree.lock_view.desc"),
		toggle: {
			value: plugin.settings.views.side.tree.lock_view,
			cb: async (value) => {
				plugin.settings.views.side.tree.lock_view = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.tree.lock_path.name"),
		desc: t("settings.tree.lock_path.desc"),
		input: {
			value: plugin.settings.views.side.tree.lock_path,
			cb: async (value) => {
				if (!value) plugin.settings.views.side.tree.lock_path = value;
				else {
					plugin.settings.views.side.tree.lock_path = value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	_add_settings_show_node_options(plugin, containerEl, {
		get: () => plugin.settings.views.side.tree.show_node_options,
		set: (value) =>
			(plugin.settings.views.side.tree.show_node_options = value),
	});
};
