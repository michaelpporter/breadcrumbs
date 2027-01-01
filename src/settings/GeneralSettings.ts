import { Notice, Setting } from "obsidian";
import type { LanguageSetting } from "src/i18n";
import { set_language_setting, t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";

export const _add_settings_general = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new Setting(containerEl)
		.setName(t("settings.general.language.name"))
		.setDesc(t("settings.general.language.desc"))
		.addDropdown((dropdown) =>
			dropdown
				.addOptions({
					auto: t("language.auto"),
					zh: t("language.zh"),
					en: t("language.en"),
				})
				.setValue(plugin.settings.language)
				.onChange(async (value) => {
					const language = value as LanguageSetting;
					plugin.settings.language = language;
					set_language_setting(language);

					await plugin.commitSettings("none");

					new Notice(t("settings.general.language.reload"));
				}),
		);
};
