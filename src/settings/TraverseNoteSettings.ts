import { Setting } from "obsidian";
import { META_ALIAS } from "src/const/metadata_fields";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";

export const _add_settings_traverse_note = (
	_plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	// Traverse notes have no configurable defaults: the per-note field below is
	// the sole opt-in marker, so a "default field" can't be applied (it would
	// turn every note into a traversal root). This page is informational.
	new Setting(containerEl).setDesc(
		t("settings.traverse.desc", {
			meta: META_ALIAS["traverse-note-field"],
		}),
	);
};
