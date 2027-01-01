import FieldGroupLabelsSettingItem from "src/components/settings/FieldGroupLabelsSettingItem.svelte";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { mount } from "svelte";

export const _add_settings_freeze_implied_edges = (
	plugin: BreadcrumbsPlugin,
	contentEl: HTMLElement,
) => {
	const { settings } = plugin;

	new_setting(contentEl, {
		name: t("settings.freeze.destination.name"),
		desc: t("settings.freeze.destination.desc"),
		select: {
			options: ["frontmatter", "dataview-inline"],
			labels: {
				frontmatter: t("destination.frontmatter"),
				"dataview-inline": t("destination.dataview_inline"),
			},
			value: settings.commands.freeze_implied_edges.default_options
				.destination,
			cb: async (value) => {
				settings.commands.freeze_implied_edges.default_options.destination =
					value;

				await plugin.commitSettings("none");
			},
		},
	});

	mount(FieldGroupLabelsSettingItem, {
		target: contentEl,
		props: {
			name: t("settings.freeze.included.name"),
			description: t("settings.freeze.included.desc"),
			edge_field_groups: plugin.settings.edge_field_groups,
			field_group_labels:
				plugin.settings.commands.freeze_implied_edges.default_options
					.included_fields,
			select_cb: async (value: string[]) => {
				plugin.settings.commands.freeze_implied_edges.default_options.included_fields =
					value;

				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.freeze.use_alias.name"),
		desc: t("settings.freeze.use_alias.desc"),
		toggle: {
			value: settings.commands.freeze_implied_edges.default_options
				.use_alias,
			cb: async (checked) => {
				settings.commands.freeze_implied_edges.default_options.use_alias =
					checked;

				await plugin.commitSettings("none");
			},
		},
	});
};
