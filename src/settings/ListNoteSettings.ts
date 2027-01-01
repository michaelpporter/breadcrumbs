import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_list_note = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.list_note.default_neighbour_field.name"),
		desc: t("settings.list_note.default_neighbour_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.list_note
				.default_neighbour_field,
			options: [""].concat(
				plugin.settings.edge_fields.map((f) => f.label),
			),
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.list_note.default_neighbour_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});
};
