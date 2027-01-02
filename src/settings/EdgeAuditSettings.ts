import { Setting } from "obsidian";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_edge_audit = (
	plugin: BreadcrumbsPlugin,
	contentEl: HTMLElement,
) => {
	const { settings } = plugin;

	new_setting(contentEl, {
		name: t("settings.edge_audit.report_path.name"),
		desc: t("settings.edge_audit.report_path.desc"),
		input: {
			value: settings.commands.edge_audit.report_path,
			placeholder: "Breadcrumbs Edge Audit.md",
			cb: async (value) => {
				settings.commands.edge_audit.report_path =
					value.trim() || "Breadcrumbs Edge Audit.md";

				await plugin.commitSettings("none");
			},
		},
	});

	new Setting(contentEl)
		.setName(t("settings.edge_audit.ignore_paths.name"))
		.setDesc(t("settings.edge_audit.ignore_paths.desc"))
		.addTextArea((text) => {
			text.setPlaceholder("Templates\narchive/old").setValue(
				settings.commands.edge_audit.ignore_paths.join("\n"),
			);

			text.inputEl.rows = 4;

			text.inputEl.onblur = async () => {
				settings.commands.edge_audit.ignore_paths = text
					.getValue()
					.split("\n")
					.map((line) => line.trim())
					.filter((line) => line.length > 0);

				await plugin.commitSettings("none");
			};
		});
};
