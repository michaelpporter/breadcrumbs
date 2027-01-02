import type { App, SettingDefinitionItem } from "obsidian";
import { PluginSettingTab, Setting, SettingPage } from "obsidian";
import { t } from "src/i18n";
import { LOG_LEVELS, log } from "src/logger";
import type BreadcrumbsPlugin from "src/main";
import type { Component } from "svelte";
import { mount, unmount } from "svelte";
import EdgeFieldSettings from "../components/settings/EdgeFieldSettings.svelte";
import TransitiveImpliedRelations from "../components/settings/TransitiveImpliedRelations.svelte";
import { _add_settings_codeblocks } from "./CodeblockSettings";
import { _add_settings_create_canvas } from "./CreateCanvasSettings";
import { _add_settings_dataview_note } from "./DataviewNoteSettings";
import { _add_settings_date_note } from "./DateNoteSettings";
import { _add_settings_dendron_note } from "./DendronNoteSettings";
import { _add_settings_edge_audit } from "./EdgeAuditSettings";
import { _add_settings_edge_field_suggestor } from "./EdgeFieldSuggestorSettings";
import { _add_settings_exclude_folders } from "./ExcludeFoldersSettings";
import { _add_settings_freeze_implied_edges } from "./FreezeImpliedEdgesSettings";
import { _add_settings_general } from "./GeneralSettings";
import { _add_settings_trail_view } from "./GridSettings";
import { _add_settings_johnny_decimal_note } from "./JohnnyDecimalSettings";
import { _add_settings_list_index } from "./ListIndexSettings";
import { _add_settings_list_note } from "./ListNoteSettings";
import { _add_settings_matrix } from "./MatrixSettings";
import { _add_settings_page_views } from "./PageViewSettings";
import { _add_settings_prev_next_view } from "./PrevNextSettings";
import { _add_settings_rebuild_graph } from "./RebuildGraphSettings";
import { _add_settings_regex_note } from "./RegexNoteSettings";
import { _add_settings_tag_note } from "./TagNoteSettings";
import { _add_settings_thread } from "./ThreadSettings";
import { _add_settings_traverse_note } from "./TraverseNoteSettings";
import { _add_settings_tree_view } from "./TreeViewSettings";

/** A Svelte component that a settings sub-page can mount. */
type SettingPageComponent = Component<{ plugin: BreadcrumbsPlugin }>;

/** Sub-page that mounts a Svelte component into the framework-owned page container. */
class SvelteSettingPage extends SettingPage {
	private comp: ReturnType<typeof mount> | undefined;

	constructor(
		private plugin: BreadcrumbsPlugin,
		title: string,
		private Component: SettingPageComponent,
	) {
		super();
		this.title = title;
	}

	display() {
		this.containerEl.empty();
		this.comp = mount(this.Component, {
			props: { plugin: this.plugin },
			target: this.containerEl,
		});
	}

	hide() {
		if (this.comp) {
			void unmount(this.comp);
			this.comp = undefined;
		}
	}
}

/** Sub-page that renders an imperative settings builder into the page container. */
class ImperativeSettingPage extends SettingPage {
	constructor(
		private plugin: BreadcrumbsPlugin,
		title: string,
		private build: (plugin: BreadcrumbsPlugin, el: HTMLElement) => void,
	) {
		super();
		this.title = title;
	}

	display() {
		this.containerEl.empty();
		this.build(this.plugin, this.containerEl);
	}
}

export class BreadcrumbsSettingTab extends PluginSettingTab {
	plugin: BreadcrumbsPlugin;

	constructor(app: App, plugin: BreadcrumbsPlugin) {
		super(app, plugin);
		this.plugin = plugin;
		this.icon = "waypoints";
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const { plugin } = this;

		// Sub-page content is mounted into the framework-owned page container via
		// the page() factory. (An earlier items[]+render() approach rendered blank
		// on Obsidian 1.13.1 — see SvelteSettingPage / ImperativeSettingPage.)
		const svelte_page =
			(name: string, Component: SettingPageComponent) => () =>
				new SvelteSettingPage(plugin, name, Component);

		const imp_page =
			(
				name: string,
				addFn: (plugin: BreadcrumbsPlugin, el: HTMLElement) => void,
			) =>
			() =>
				new ImperativeSettingPage(plugin, name, addFn);

		const edge_fields_name = t("settings.tab.page.edge_fields.name");
		const excluded_folders_name = t(
			"settings.tab.page.excluded_folders.name",
		);
		const transitive_name = t("settings.tab.page.transitive.name");
		const tag_notes_name = t("settings.tab.page.tag_notes.name");
		const list_notes_name = t("settings.tab.page.list_notes.name");
		const dendron_notes_name = t("settings.tab.page.dendron_notes.name");
		const johnny_decimal_notes_name = t(
			"settings.tab.page.johnny_decimal_notes.name",
		);
		const date_notes_name = t("settings.tab.page.date_notes.name");
		const dataview_notes_name = t("settings.tab.page.dataview_notes.name");
		const regex_notes_name = t("settings.tab.page.regex_notes.name");
		const traverse_notes_name = t("settings.tab.page.traverse_notes.name");
		const page_name = t("settings.tab.page.page.name");
		const matrix_name = t("settings.tab.page.matrix.name");
		const tree_name = t("settings.tab.page.tree.name");
		const codeblocks_name = t("settings.tab.page.codeblocks.name");
		const rebuild_graph_name = t(
			"settings.tab.page.rebuild_graph.name",
		);
		const list_index_name = t("settings.tab.page.list_index.name");
		const freeze_name = t("settings.tab.page.freeze.name");
		const thread_name = t("settings.tab.page.thread.name");
		const create_canvas_name = t("settings.tab.page.create_canvas.name");
		const edge_audit_name = t("settings.tab.page.edge_audit.name");
		const edge_field_suggestor_name = t(
			"settings.tab.page.edge_field_suggestor.name",
		);
		const general_name = t("settings.general.name");

		return [
			{
				type: "page",
				id: "general",
				name: general_name,
				desc: t("settings.general.desc"),
				page: imp_page(general_name, _add_settings_general),
			},
			{
				type: "page",
				id: "edge-fields",
				name: edge_fields_name,
				desc: t("settings.tab.page.edge_fields.desc"),
				page: svelte_page(edge_fields_name, EdgeFieldSettings),
			},
			{
				type: "page",
				id: "excluded-folders",
				name: excluded_folders_name,
				desc: t("settings.tab.page.excluded_folders.desc"),
				page: imp_page(
					excluded_folders_name,
					_add_settings_exclude_folders,
				),
			},
			{
				type: "group",
				heading: t("settings.tab.group.implied"),
				items: [
					{
						type: "page",
						id: "implied-transitive",
						name: transitive_name,
						desc: t("settings.tab.page.transitive.desc"),
						page: svelte_page(
							transitive_name,
							TransitiveImpliedRelations,
						),
					},
				],
			},
			{
				type: "group",
				heading: t("settings.tab.group.edge_sources"),
				items: [
					{
						type: "page",
						id: "source-tag-notes",
						name: tag_notes_name,
						desc: t("settings.tab.page.tag_notes.desc"),
						page: imp_page(
							tag_notes_name,
							_add_settings_tag_note,
						),
					},
					{
						type: "page",
						id: "source-list-notes",
						name: list_notes_name,
						desc: t("settings.tab.page.list_notes.desc"),
						page: imp_page(
							list_notes_name,
							_add_settings_list_note,
						),
					},
					{
						type: "page",
						id: "source-dendron-notes",
						name: dendron_notes_name,
						desc: t("settings.tab.page.dendron_notes.desc"),
						page: imp_page(
							dendron_notes_name,
							_add_settings_dendron_note,
						),
					},
					{
						type: "page",
						id: "source-johnny-decimal-notes",
						name: johnny_decimal_notes_name,
						desc: t(
							"settings.tab.page.johnny_decimal_notes.desc",
						),
						page: imp_page(
							johnny_decimal_notes_name,
							_add_settings_johnny_decimal_note,
						),
					},
					{
						type: "page",
						id: "source-date-notes",
						name: date_notes_name,
						desc: t("settings.tab.page.date_notes.desc"),
						page: imp_page(
							date_notes_name,
							_add_settings_date_note,
						),
					},
					{
						type: "page",
						id: "source-dataview-notes",
						name: dataview_notes_name,
						desc: t("settings.tab.page.dataview_notes.desc"),
						page: imp_page(
							dataview_notes_name,
							_add_settings_dataview_note,
						),
					},
					{
						type: "page",
						id: "source-regex-notes",
						name: regex_notes_name,
						desc: t("settings.tab.page.regex_notes.desc"),
						page: imp_page(
							regex_notes_name,
							_add_settings_regex_note,
						),
					},
					{
						type: "page",
						id: "source-traverse-notes",
						name: traverse_notes_name,
						desc: t("settings.tab.page.traverse_notes.desc"),
						page: imp_page(
							traverse_notes_name,
							_add_settings_traverse_note,
						),
					},
				],
			},
			{
				type: "group",
				heading: t("settings.tab.group.views"),
				items: [
					{
						type: "page",
						id: "view-page",
						name: page_name,
						desc: t("settings.tab.page.page.desc"),
						page: imp_page(page_name, (plugin, el) => {
							new Setting(el)
								.setHeading()
								.setName(t("settings.tab.heading.general"));
							_add_settings_page_views(plugin, el);
							new Setting(el)
								.setHeading()
								.setName(t("settings.tab.heading.trail"));
							_add_settings_trail_view(plugin, el);
							new Setting(el)
								.setHeading()
								.setName(
									t("settings.tab.heading.prev_next"),
								);
							_add_settings_prev_next_view(plugin, el);
						}),
					},
					{
						type: "page",
						id: "view-matrix",
						name: matrix_name,
						desc: t("settings.tab.page.matrix.desc"),
						page: imp_page(matrix_name, _add_settings_matrix),
					},
					{
						type: "page",
						id: "view-tree",
						name: tree_name,
						desc: t("settings.tab.page.tree.desc"),
						page: imp_page(tree_name, _add_settings_tree_view),
					},
					{
						type: "page",
						id: "view-codeblocks",
						name: codeblocks_name,
						desc: t("settings.tab.page.codeblocks.desc"),
						page: imp_page(
							codeblocks_name,
							_add_settings_codeblocks,
						),
					},
				],
			},
			{
				type: "group",
				heading: t("settings.tab.group.commands"),
				items: [
					{
						type: "page",
						id: "command-rebuild-graph",
						name: rebuild_graph_name,
						desc: t("settings.tab.page.rebuild_graph.desc"),
						page: imp_page(
							rebuild_graph_name,
							_add_settings_rebuild_graph,
						),
					},
					{
						type: "page",
						id: "command-list-index",
						name: list_index_name,
						desc: t("settings.tab.page.list_index.desc"),
						page: imp_page(
							list_index_name,
							_add_settings_list_index,
						),
					},
					{
						type: "page",
						id: "command-freeze-implied-edges",
						name: freeze_name,
						desc: t("settings.tab.page.freeze.desc"),
						page: imp_page(
							freeze_name,
							_add_settings_freeze_implied_edges,
						),
					},
					{
						type: "page",
						id: "command-thread",
						name: thread_name,
						desc: t("settings.tab.page.thread.desc"),
						page: imp_page(thread_name, _add_settings_thread),
					},
					{
						type: "page",
						id: "command-create-canvas",
						name: create_canvas_name,
						desc: t("settings.tab.page.create_canvas.desc"),
						page: imp_page(
							create_canvas_name,
							_add_settings_create_canvas,
						),
					},
					{
						type: "page",
						id: "command-edge-audit",
						name: edge_audit_name,
						desc: t("settings.tab.page.edge_audit.desc"),
						page: imp_page(
							edge_audit_name,
							_add_settings_edge_audit,
						),
					},
				],
			},
			{
				type: "group",
				heading: t("settings.tab.group.suggestors"),
				items: [
					{
						type: "page",
						id: "suggestor-edge-field",
						name: edge_field_suggestor_name,
						desc: t(
							"settings.tab.page.edge_field_suggestor.desc",
						),
						page: imp_page(
							edge_field_suggestor_name,
							_add_settings_edge_field_suggestor,
						),
					},
				],
			},
			{
				type: "group",
				heading: t("settings.tab.group.debug"),
				items: [
					{
						id: "debug-level",
						name: t("settings.tab.debug_level.name"),
						desc: t("settings.tab.debug_level.desc"),
						render: (setting) => {
							setting.addDropdown((d) => {
								const opts = Object.fromEntries(
									LOG_LEVELS.map((l) => [l, l]),
								);
								d.addOptions(opts)
									.setValue(plugin.settings.debug.level)
									.onChange(async (value) => {
										log.set_level(
											value as (typeof LOG_LEVELS)[number],
										);
										plugin.settings.debug.level =
											value as (typeof LOG_LEVELS)[number];
										await plugin.commitSettings("none");
									});
							});
						},
					},
				],
			},
		];
	}

	hide() {
		void this.plugin.flushPendingSettings();
	}
}
