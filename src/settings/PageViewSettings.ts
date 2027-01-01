import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { new_setting } from "src/utils/settings";
import { redraw_page_views } from "src/views/page";

export const _add_settings_page_views = (
	plugin: BreadcrumbsPlugin,
	container_el: HTMLElement,
) => {
	new_setting(container_el, {
		name: t("settings.page.sticky.name"),
		desc: t("settings.page.sticky.desc"),
		toggle: {
			value: plugin.settings.views.page.all.sticky,
			cb: async (value) => {
				plugin.settings.views.page.all.sticky = value;

				await plugin.commitSettings("none");
				redraw_page_views(plugin);
			},
		},
	});
};
