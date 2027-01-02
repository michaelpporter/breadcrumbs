import { Notice } from "obsidian";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_edge_field_suggestor = (
	plugin: BreadcrumbsPlugin,
	contentEl: HTMLElement,
) => {
	const { settings } = plugin;

	new_setting(contentEl, {
		name: t("settings.suggestor.enabled.name"),
		desc: t("settings.suggestor.enabled.desc"),
		toggle: {
			value: settings.suggestors.edge_field.enabled,
			cb: async (value) => {
				settings.suggestors.edge_field.enabled = value;

				if (value) {
					new Notice(t("settings.suggestor.enabled.notice"));
				}

				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(contentEl, {
		name: t("settings.suggestor.trigger.name"),
		desc: t("settings.suggestor.trigger.desc"),
		input: {
			value: settings.suggestors.edge_field.trigger,
			cb: async (value) => {
				if (!value) {
					new Notice(t("settings.suggestor.trigger.notice"));
					return;
				}

				settings.suggestors.edge_field.trigger = value;

				await plugin.commitSettings("none");
			},
		},
	});
};
