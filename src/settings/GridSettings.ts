import { Notice } from "obsidian";
import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";
import { _add_settings_show_node_options } from "./ShowNodeOptions";

export const _add_settings_trail_view = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.trail.enable.name"),
		desc: t("settings.trail.enable.desc"),
		toggle: {
			value: plugin.settings.views.page.trail.enabled,
			cb: async (value) => {
				plugin.settings.views.page.trail.enabled = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.format.name"),
		desc: t("settings.trail.format.desc"),
		select: {
			value: plugin.settings.views.page.trail.format,
			options: ["grid", "path"],
			labels: {
				grid: t("settings.trail.format.grid"),
				path: t("settings.trail.format.path"),
			},
			cb: async (value) => {
				plugin.settings.views.page.trail.format = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.selection.name"),
		desc: t("settings.trail.selection.desc"),
		select: {
			value: plugin.settings.views.page.trail.selection,
			options: ["all", "shortest", "longest"],
			labels: {
				all: t("settings.trail.selection.all"),
				shortest: t("settings.trail.selection.shortest"),
				longest: t("settings.trail.selection.longest"),
			},
			cb: async (value) => {
				plugin.settings.views.page.trail.selection = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.default_depth.name"),
		desc: t("settings.trail.default_depth.desc"),
		input: {
			value: plugin.settings.views.page.trail.default_depth.toString(),
			cb: async (value) => {
				const int = parseInt(value);
				if (isNaN(int)) {
					new Notice(t("notices.depth_number"));
					return;
				} else if (int < 0) {
					new Notice(t("notices.depth_non_negative"));
					return;
				}

				plugin.settings.views.page.trail.default_depth = int;

				await plugin.commitSettings("views");
			},
		},
	});

	mount(FieldGroupLabelsSettingItem, {
		target: containerEl,
		props: {
			edge_field_groups: plugin.settings.edge_field_groups,
			field_group_labels:
				plugin.settings.views.page.trail.field_group_labels,
			select_cb: async (value: string[]) => {
				plugin.settings.views.page.trail.field_group_labels = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.merge_fields.name"),
		desc: t("settings.trail.merge_fields.desc"),
		toggle: {
			value: plugin.settings.views.page.trail.merge_fields,
			cb: async (value) => {
				plugin.settings.views.page.trail.merge_fields = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.show_controls.name"),
		desc: t("settings.trail.show_controls.desc"),
		toggle: {
			value: plugin.settings.views.page.trail.show_controls,
			cb: async (value) => {
				plugin.settings.views.page.trail.show_controls = value;

				await plugin.commitSettings("views");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.trail.no_path_message.name"),
		desc: t("settings.trail.no_path_message.desc"),
		input: {
			value: plugin.settings.views.page.trail.no_path_message,
			cb: async (value) => {
				plugin.settings.views.page.trail.no_path_message = value;

				await plugin.commitSettings("views");
			},
		},
	});

	_add_settings_show_node_options(plugin, containerEl, {
		get: () => plugin.settings.views.page.trail.show_node_options,
		set: (value) =>
			(plugin.settings.views.page.trail.show_node_options = value),
	});
};
