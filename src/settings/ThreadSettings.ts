import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_thread = (
	plugin: BreadcrumbsPlugin,
	contentEl: HTMLElement,
) => {
	const { settings } = plugin;

	new_setting(contentEl, {
		name: t("settings.thread.destination.name"),
		desc: t("settings.thread.destination.desc"),
		select: {
			options: ["frontmatter", "dataview-inline", "none"],
			labels: {
				frontmatter: t("destination.frontmatter"),
				"dataview-inline": t("destination.dataview_inline"),
				none: t("destination.none"),
			},
			value: settings.commands.thread.default_options.destination,
			cb: async (value) => {
				settings.commands.thread.default_options.destination = value;

				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.thread.target_path.name"),
		desc: t("settings.thread.target_path.desc"),
		input: {
			value: settings.commands.thread.default_options
				.target_path_template,
			cb: async (value) => {
				settings.commands.thread.default_options.target_path_template =
					value;

				await plugin.commitSettings("none");
			},
		},
	});
};
