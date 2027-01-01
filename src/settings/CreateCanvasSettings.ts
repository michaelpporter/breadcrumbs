import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { resolve_field_group_labels } from "src/utils/edge_fields";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";

export const _add_settings_create_canvas = (
	plugin: BreadcrumbsPlugin,
	contentEl: HTMLElement,
) => {
	const { settings } = plugin;
	const options = settings.commands.create_canvas.default_options;

	mount(FieldGroupLabelsSettingItem, {
		target: contentEl,
		props: {
			edge_field_groups: settings.edge_field_groups,
			field_group_labels: options.field_group_labels,
			select_cb: async (value: string[]) => {
				// Tracking groups for the UI
				options.field_group_labels = value;

				// Resolved fields the traversal actually follows
				options.fields = resolve_field_group_labels(
					settings.edge_field_groups,
					options.field_group_labels,
				);

				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.canvas.depth.name"),
		desc: t("settings.canvas.depth.desc"),
		input: {
			value: String(options.depth),
			cb: async (value) => {
				const n = parseInt(value, 10);
				if (isNaN(n) || n < 0) return;

				options.depth = n;
				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.canvas.direction.name"),
		desc: t("settings.canvas.direction.desc"),
		select: {
			options: { LR: "Left → right", TB: "Top → bottom" },
			labels: {
				LR: t("settings.canvas.direction.lr"),
				TB: t("settings.canvas.direction.tb"),
			},
			value: options.direction,
			cb: async (value) => {
				options.direction = value as "LR" | "TB";
				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.canvas.semantic.name"),
		desc: t("settings.canvas.semantic.desc"),
		toggle: {
			value: options.semantic_sides,
			cb: async (value) => {
				options.semantic_sides = value;
				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.canvas.target_path.name"),
		desc: t("settings.canvas.target_path.desc"),
		input: {
			value: options.target_path_template,
			cb: async (value) => {
				options.target_path_template = value;
				await plugin.commitSettings("none");
			},
		},
	});
};
