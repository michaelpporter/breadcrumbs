import EdgeSortIdSettingItem from "src/components/settings/EdgeSortIdSettingItem.svelte";
import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import MatrixFieldOrderSettingItem from "src/components/settings/MatrixFieldOrderSettingItem.svelte";
import ShowAttributesSettingItem from "src/components/settings/ShowAttributesSettingItem.svelte";
import type { EdgeSortId } from "src/const/graph";
import type { EdgeAttribute } from "src/graph/utils";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";
import { _add_settings_show_node_options } from "./ShowNodeOptions";

export const _add_settings_matrix = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: "Collapse",
		desc: "Collapse the matrix by default",
		toggle: {
			value: plugin.settings.views.side.matrix.collapse,
			cb: async (checked) => {
				plugin.settings.views.side.matrix.collapse = checked;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: "Custom field sorting",
		desc: "Sort matrix edge fields by a custom label order.",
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

	new_setting(containerEl, {
		name: "Prefer prevs/nexts order",
		desc: "Among edges of the same field, target notes on a chain built from the prevs/nexts groups come first in chain order; notes not on a chain keep the field sort above.",
		toggle: {
			value: plugin.settings.views.side.matrix.chain_first,
			cb: async (value) => {
				plugin.settings.views.side.matrix.chain_first = value;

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
		name: "Lock view",
		desc: "Lock the matrix view to the current file",
		toggle: {
			value: plugin.settings.views.side.matrix.lock_view,
			cb: async (value) => {
				plugin.settings.views.side.matrix.lock_view = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: "Lock path",
		desc: "Path to lock the matrix view to (overrides current file)",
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
