import { Setting } from "obsidian";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";

export const _add_settings_exclude_folders = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new Setting(containerEl)
		.setName(t("settings.exclude_folders.name"))
		.setDesc(t("settings.exclude_folders.desc"))
		.addTextArea((text) => {
			text.setPlaceholder("Templates\narchive/old")
				.setValue(plugin.settings.exclude_folders.join("\n"));

			text.inputEl.rows = 4;

			text.inputEl.onblur = async () => {
				plugin.settings.exclude_folders = text
					.getValue()
					.split("\n")
					.map((line) => line.trim())
					.filter((line) => line.length > 0);

				await plugin.commitSettings("graph");
			};
		});
};
