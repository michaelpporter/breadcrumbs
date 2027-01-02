import { Notice } from "obsidian";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_johnny_decimal_note = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.common.enabled.name"),
		desc: t("settings.johnny_decimal.enabled.desc"),
		toggle: {
			value: plugin.settings.explicit_edge_sources.johnny_decimal_note
				.enabled,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.johnny_decimal_note.enabled =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.johnny_decimal.delimiter.name"),
		desc: t("settings.johnny_decimal.delimiter.desc"),
		input: {
			value: plugin.settings.explicit_edge_sources.johnny_decimal_note
				.delimiter,
			cb: async (value) => {
				if (!value) new Notice(t("settings.common.delimiter_empty"));
				else {
					plugin.settings.explicit_edge_sources.johnny_decimal_note.delimiter =
						value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.common.default_field.name"),
		desc: t("settings.johnny_decimal.default_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.johnny_decimal_note
				.default_field,
			options: plugin.settings.edge_fields.map((f) => f.label),
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.johnny_decimal_note.default_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.common.default_sibling_field.name"),
		desc: t("settings.common.default_sibling_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.johnny_decimal_note
				.default_sibling_field,
			options: ["", ...plugin.settings.edge_fields.map((f) => f.label)],
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.johnny_decimal_note.default_sibling_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});
};
