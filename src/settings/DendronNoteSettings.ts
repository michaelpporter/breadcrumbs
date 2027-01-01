import { Notice } from "obsidian";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_dendron_note = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.common.enabled.name"),
		desc: t("settings.dendron.enabled.desc"),
		toggle: {
			value: plugin.settings.explicit_edge_sources.dendron_note.enabled,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.dendron_note.enabled =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.dendron.delimiter.name"),
		desc: t("settings.dendron.delimiter.desc"),
		input: {
			value: plugin.settings.explicit_edge_sources.dendron_note.delimiter,
			cb: async (value) => {
				if (!value) new Notice(t("settings.common.delimiter_empty"));
				else {
					plugin.settings.explicit_edge_sources.dendron_note.delimiter =
						value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.common.default_field.name"),
		desc: t("settings.dendron.default_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.dendron_note
				.default_field,
			options: plugin.settings.edge_fields.map((f) => f.label),
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.dendron_note.default_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.common.default_sibling_field.name"),
		desc: t("settings.common.default_sibling_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.dendron_note
				.default_sibling_field,
			options: ["", ...plugin.settings.edge_fields.map((f) => f.label)],
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.dendron_note.default_sibling_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.dendron.display_trimmed.name"),
		desc: t("settings.dendron.display_trimmed.desc"),
		toggle: {
			value: plugin.settings.explicit_edge_sources.dendron_note
				.display_trimmed,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.dendron_note.display_trimmed =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});
};
