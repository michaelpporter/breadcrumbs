import { t } from "src/i18n";
import type { BreadcrumbsSettings } from "src/interfaces/settings";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";

export const _add_settings_rebuild_graph = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new_setting(containerEl, {
		name: t("settings.rebuild.notify.name"),
		desc: t("settings.rebuild.notify.desc"),
		toggle: {
			value: plugin.settings.commands.rebuild_graph.notify,
			cb: async (value) => {
				plugin.settings.commands.rebuild_graph.notify = value;

				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.rebuild.cache.name"),
		desc: t("settings.rebuild.cache.desc"),
		toggle: {
			value: plugin.settings.commands.rebuild_graph.cache_inline_fields,
			cb: async (value) => {
				plugin.settings.commands.rebuild_graph.cache_inline_fields =
					value;
				if (!value) await plugin.clearInlineFieldCache();

				await plugin.commitSettings("none");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.rebuild.triggers.name"),
		desc: t("settings.rebuild.triggers.desc"),
		checklist: {
			options: {
				note_save:
					plugin.settings.commands.rebuild_graph.trigger.note_save,
				layout_change:
					plugin.settings.commands.rebuild_graph.trigger
						.layout_change,
			} satisfies BreadcrumbsSettings["commands"]["rebuild_graph"]["trigger"],
			labels: {
				note_save: t("settings.rebuild.triggers.note_save"),
				layout_change: t("settings.rebuild.triggers.layout_change"),
			},

			cb: async (value) => {
				plugin.settings.commands.rebuild_graph.trigger = value;

				await plugin.commitSettings("graph");
			},
		},
	});
};
