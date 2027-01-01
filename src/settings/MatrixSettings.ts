import EdgeSortIdSettingItem from "src/components/settings/EdgeSortIdSettingItem.svelte";
import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import MatrixFieldOrderSettingItem from "src/components/settings/MatrixFieldOrderSettingItem.svelte";
import ShowAttributesSettingItem from "src/components/settings/ShowAttributesSettingItem.svelte";
import type { EdgeSortId } from "src/const/graph";
import type { EdgeAttribute } from "src/graph/utils";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";
import { _add_settings_show_node_options } from "./ShowNodeOptions";

export const _add_settings_matrix = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.matrix.collapse.name"),
		desc: t("settings.matrix.collapse.desc"),
		toggle: {
			value: plugin.settings.views.side.matrix.collapse,
			cb: async (checked) => {
				plugin.settings.views.side.matrix.collapse = checked;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.matrix.custom_sort.name"),
		desc: t("settings.matrix.custom_sort.desc"),
		toggle: {
			value: plugin.settings.views.side.matrix.custom_sort_fields,
			cb: async (checked) => {
				plugin.settings.views.side.matrix.custom_sort_fields = checked;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(MatrixFieldOrderSettingItem, {
		target: containerEl,
		props: {
			edge_fields: plugin.settings.edge_fields,
			custom_sort_field_labels:
				plugin.settings.views.side.matrix.custom_sort_field_labels,
			select_cb: async (value: string[]) => {
				plugin.settings.views.side.matrix.custom_sort_field_labels =
					value;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(EdgeSortIdSettingItem, {
		target: containerEl,
		props: {
			edge_sort_id: plugin.settings.views.side.matrix.edge_sort_id,
			select_cb: async (value: EdgeSortId) => {
				plugin.settings.views.side.matrix.edge_sort_id = value;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(ShowAttributesSettingItem, {
		target: containerEl,
		props: {
			exclude_attributes: ["field", "explicit"],
			show_attributes: plugin.settings.views.side.matrix.show_attributes,
			select_cb: async (value: EdgeAttribute[]) => {
				plugin.settings.views.side.matrix.show_attributes = value;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(FieldGroupLabelsSettingItem, {
		target: containerEl,
		props: {
			edge_field_groups: plugin.settings.edge_field_groups,
			field_group_labels:
				plugin.settings.views.side.matrix.field_group_labels,
			select_cb: async (value: string[]) => {
				plugin.settings.views.side.matrix.field_group_labels = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.matrix.lock_view.name"),
		desc: t("settings.matrix.lock_view.desc"),
		toggle: {
			value: plugin.settings.views.side.matrix.lock_view,
			cb: async (value) => {
				plugin.settings.views.side.matrix.lock_view = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.matrix.lock_path.name"),
		desc: t("settings.matrix.lock_path.desc"),
		input: {
			value: plugin.settings.views.side.matrix.lock_path,
			cb: async (value) => {
				if (!value) plugin.settings.views.side.matrix.lock_path = value;
				else {
					plugin.settings.views.side.matrix.lock_path = value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	_add_settings_show_node_options(plugin, containerEl, {
		get: () => plugin.settings.views.side.matrix.show_node_options,
		set: (value) =>
			(plugin.settings.views.side.matrix.show_node_options = value),
	});
};
