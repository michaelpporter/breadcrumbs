import { Notice, Setting } from "obsidian";
import { t } from "src/i18n";
import type { PeriodNoteConfig } from "src/interfaces/settings";
import type BreadcrumbsPlugin from "src/main";
import { DateNoteSetupModal } from "src/modals/DateNoteSetupModal";
import { new_setting } from "src/utils/settings";

type PeriodKind = "week" | "month" | "quarter" | "year";

const PERIOD_FORMAT_HINT: Record<PeriodKind, string> = {
	week: "kkkk-'W'WW  (e.g. 2024-W03)",
	month: "yyyy-MM  (e.g. 2024-03)",
	quarter: "yyyy-'Q'q  (e.g. 2024-Q1)",
	year: "yyyy  (e.g. 2024)",
};

function add_period_settings(
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
	kind: PeriodKind,
) {
	const label = t(`period.${kind}`);
	const period = label.toLowerCase();
	const cfg = (): PeriodNoteConfig =>
		plugin.settings.explicit_edge_sources.date_note[kind];

	new Setting(containerEl).setHeading().setName(label);

	new_setting(containerEl, {
		name: t("settings.common.enabled.name"),
		desc: t("settings.date.period.enabled.desc", { period }),
		toggle: {
			value: cfg().enabled,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note[kind].enabled =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	const format_frag = new DocumentFragment();
	const format_frag_span = format_frag.createSpan();
	format_frag_span.createEl("a", {
		text: t("settings.date.date_format.link"),
		href: "https://moment.github.io/luxon/#/formatting?id=table-of-tokens",
	});
	format_frag_span.appendText(
		t("settings.date.period.date_format.desc_suffix"),
	);
	format_frag_span.createEl("code", { text: PERIOD_FORMAT_HINT[kind] });

	new_setting(containerEl, {
		name: t("settings.date.date_format.name"),
		desc: format_frag,
		input: {
			value: cfg().date_format,
			placeholder: PERIOD_FORMAT_HINT[kind],
			cb: async (value) => {
				if (!value) {
					new Notice(t("settings.date.date_format.notice"));
				} else {
					plugin.settings.explicit_edge_sources.date_note[
						kind
					].date_format = value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.date.period.folder.name"),
		desc: t("settings.date.period.folder.desc", { period }),
		input: {
			value: cfg().folder,
			placeholder: "",
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note[kind].folder =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	const edge_field_options = plugin.settings.edge_fields.map((f) => f.label);

	new_setting(containerEl, {
		name: t("settings.date.period.next_field.name"),
		desc: t("settings.date.period.next_field.desc", { period }),
		select: {
			value: cfg().next_field,
			options: edge_field_options,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note[
					kind
				].next_field = value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.date.period.up_field.name"),
		desc: t("settings.date.period.up_field.desc", { period }),
		select: {
			value: cfg().up_field,
			options: edge_field_options,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note[kind].up_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});
}

export const _add_settings_date_note = (
	plugin: BreadcrumbsPlugin,
	containerEl: HTMLElement,
) => {
	new Setting(containerEl)
		.setName(t("settings.date.quick_setup.name"))
		.setDesc(t("settings.date.quick_setup.desc"))
		.addButton((btn) =>
			btn
				.setButtonText(t("settings.date.quick_setup.button"))
				.setCta()
				.onClick(() => new DateNoteSetupModal(plugin).open()),
		);

	new_setting(containerEl, {
		name: t("settings.common.enabled.name"),
		desc: t("settings.date.enabled.desc"),
		toggle: {
			value: plugin.settings.explicit_edge_sources.date_note.enabled,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note.enabled = value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.common.default_field.name"),
		desc: t("settings.date.default_field.desc"),
		select: {
			value: plugin.settings.explicit_edge_sources.date_note
				.default_field,
			options: plugin.settings.edge_fields.map((f) => f.label),
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note.default_field =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	const date_format_fragment = new DocumentFragment();
	const date_format_span = date_format_fragment.createSpan();
	date_format_span.createEl("a", {
		text: t("settings.date.date_format.link"),
		href: "https://moment.github.io/luxon/#/formatting?id=table-of-tokens",
	});
	date_format_span.appendText(t("settings.date.date_format.link_suffix"));

	new_setting(containerEl, {
		name: t("settings.date.date_format.name"),
		desc: date_format_fragment,
		input: {
			value: plugin.settings.explicit_edge_sources.date_note.date_format,
			cb: async (value) => {
				if (!value) new Notice(t("settings.date.date_format.notice"));
				else {
					plugin.settings.explicit_edge_sources.date_note.date_format =
						value;
					await plugin.commitSettings("graph");
				}
			},
		},
	});

	new_setting(containerEl, {
		name: t("settings.date.stretch.name"),
		desc: t("settings.date.stretch.desc"),
		toggle: {
			value: plugin.settings.explicit_edge_sources.date_note
				.stretch_to_existing,
			cb: async (value) => {
				plugin.settings.explicit_edge_sources.date_note.stretch_to_existing =
					value;
				await plugin.commitSettings("graph");
			},
		},
	});

	new Setting(containerEl)
		.setName(t("settings.date.week_start.name"))
		.setDesc(t("settings.date.week_start.desc"))
		.addDropdown((d) =>
			d
				.addOption("monday", t("settings.date.week_start.monday"))
				.addOption("sunday", t("settings.date.week_start.sunday"))
				.setValue(
					plugin.settings.explicit_edge_sources.date_note.week_start,
				)
				.onChange(async (value) => {
					plugin.settings.explicit_edge_sources.date_note.week_start =
						value as "monday" | "sunday";
					await plugin.commitSettings("graph");
				}),
		);

	new Setting(containerEl)
		.setHeading()
		.setName(t("settings.date.period_notes.heading"));
	for (const kind of ["week", "month", "quarter", "year"] as PeriodKind[]) {
		add_period_settings(plugin, containerEl, kind);
	}
};
