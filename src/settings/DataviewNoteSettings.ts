import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_dataview_note = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.common.default_field.name"),
		desc: t("settings.dataview.default_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.dataview_note
				.default_field,
			options: plugin.settings.edge_fields.map((f) => f.label),
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.dataview_note.default_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});
};
