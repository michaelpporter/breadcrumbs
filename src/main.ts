import type { WorkspaceLeaf, Menu, TAbstractFile } from "obsidian";
import type { Debouncer } from "obsidian";
import { TFolder } from "obsidian";
import { debounce, Events, Notice, Plugin, TFile } from "obsidian";
import { DEFAULT_SETTINGS } from "src/const/settings";
import { VIEW_IDS } from "src/const/views";
import { rebuild_graph } from "src/graph/builders";
import { InlineFieldCache } from "src/graph/builders/explicit/inline_field_cache";
import { set_language_setting, t } from "src/i18n";
import type { BreadcrumbsSettings } from "src/interfaces/settings";
import { BreadcrumbsSettingTab } from "src/settings/SettingsTab";
import { active_file_store } from "src/stores/active_file";
import { MatrixView } from "src/views/matrix";
import type { NoteGraph } from "../wasm/pkg/breadcrumbs_graph_wasm";
import init, {
	create_graph,
	BatchGraphUpdate,
	RemoveNoteGraphUpdate,
	RenameNoteGraphUpdate,
	AddNoteGraphUpdate,
	GCNodeData,
} from "../wasm/pkg/breadcrumbs_graph_wasm";
import wasmbin from "../wasm/pkg/breadcrumbs_graph_wasm_bg.wasm";
import { BCAPI } from "./api";
import { CodeblockMDRC } from "./codeblocks/MDRC";
import { freeze_edges_in_folder } from "./commands/freeze_edges/index";
import { init_all_commands } from "./commands/init";
import { METADATA_FIELDS_MAP } from "./const/metadata_fields";
import { dataview_plugin } from "./external/dataview";
import type { BreadcrumbsError } from "./interfaces/graph";
import { log } from "./logger";
import type { SettingEffect } from "./settings/commit";
import { commit_setting } from "./settings/commit";
import { migrate_old_settings } from "./settings/migration";
import { reactive_settings } from "./stores/reactive_settings.svelte";
import { EdgeFieldSuggestor } from "./suggestor/edge_fields";
import { CoalescedRunner } from "./utils/coalesced_runner";
import { deep_merge_objects } from "./utils/objects";
import { Timer } from "./utils/timer";
import { cleanup_page_views, redraw_page_views } from "./views/page";
import { TreeView } from "./views/tree";

export enum BCEvent {
	GRAPH_UPDATE = "graph-update",
	REDRAW_CODEBLOCKS = "redraw-codeblocks",
	REDRAW_PAGE_VIEWS = "redraw-page-views",
	REDRAW_SIDE_VIEWS = "redraw-side-views",
}

export default class BreadcrumbsPlugin extends Plugin {
	declare settings: BreadcrumbsSettings;
	graph!: NoteGraph;
	/** Bumped on every graph update, so views can tell their data is stale. */
	graph_version = 0;
	api!: BCAPI;
	events!: Events;
	/** Parsed inline fields per note, so rebuilds skip unchanged notes (#802). */
	inline_field_cache = new InlineFieldCache();

	private _save_debouncer: Debouncer<[], void> = debounce(
		() => {
			void this.saveSettings();
		},
		600,
		true,
	);

	private _rebuild_debouncer: Debouncer<[], void> = debounce(
		() => {
			void this.rebuildGraph();
		},
		1500,
		true,
	);

	private _pending_rebuild = false;

	private _rebuild_runner = new CoalescedRunner(() => this._rebuild_graph());

	private _redraw_page_views_debouncer: Debouncer<[], void> = debounce(
		() => {
			redraw_page_views(this);
		},
		150,
		true,
	);

	saveSettingsDebounced() {
		this._save_debouncer();
	}

	rebuildGraphDebounced() {
		this._rebuild_debouncer();
	}

	async flushPendingSettings() {
		this._save_debouncer.cancel();
		this._rebuild_debouncer.cancel();
		await this.saveSettings();
		await this.rebuildGraph();
	}

	async onload() {
		// Settings
		await this.loadSettings();
		set_language_setting(this.settings.language);

		await this.backup_old_settings();

		if (this.settings.commands.rebuild_graph.cache_inline_fields) {
			this.inline_field_cache = await InlineFieldCache.load(
				this.app.vault.adapter,
				this.inline_field_cache_path,
			);
		}

		/// Migrations
		migrate_old_settings(this.settings);
		await this.saveSettings();

		// Logger
		log.set_level(this.settings.debug.level);

		log.debug("settings >", this.settings);

		// Init event bus
		this.events = new Events();
		// A graph update triggers a redraw of all views
		// Registered, so a rebuild that ends after unload can't redraw anything
		this.registerEvent(
			this.events.on(BCEvent.GRAPH_UPDATE, () => {
				this.graph_version++;
				this.refreshViews();
			}),
		);
		this.registerEvent(
			this.events.on(BCEvent.REDRAW_PAGE_VIEWS, () => {
				redraw_page_views(this);
			}),
		);

		// Init wasm
		await init({ module_or_path: wasmbin });
		this.graph = create_graph();
		this.graph.set_update_callback(() => {
			// funny micro task so that the rust update function finishes before we access the graph again for the visualization
			// this is needed because otherwise we get an "recursive use of an object detected which would lead to unsafe aliasing in rust" error
			// see https://github.com/rustwasm/wasm-bindgen/issues/1578
			queueMicrotask(() => this.events.trigger(BCEvent.GRAPH_UPDATE));
		});

		this.addSettingTab(new BreadcrumbsSettingTab(this.app, this));
		this.registerEvent(
			this.app.workspace.on("file-menu", this.handleFileMenu.bind(this)),
		);

		// API
		// NOTE: I think this should be done quite early
		// Especially before dataview, since the api would get used alot in dv codeblocks
		this.api = new BCAPI(this);

		// @ts-ignore: I can extend window, but this is the only place
		window.BCAPI = this.api;
		this.register(
			// @ts-ignore: Don't want to make it optional, but still delete on unload
			() => delete window.BCAPI,
		);

		this.registerHoverLinkSource("breadcrumbs", {
			defaultMod: true,
			display: "Breadcrumbs",
		});

		// Suggestors
		if (this.settings.suggestors.edge_field.enabled) {
			this.registerEditorSuggest(new EdgeFieldSuggestor(this));
		}

		// Views
		this.registerView(
			VIEW_IDS.matrix,
			(leaf) => new MatrixView(leaf, this),
		);
		this.registerView(VIEW_IDS.tree, (leaf) => new TreeView(leaf, this));

		this.app.workspace.onLayoutReady(async () => {
			// Set the edge_fields & BC-meta-fields to the right Properties type
			try {
				for (const field of this.settings.edge_fields) {
					const current_type = this.getMetdataPropertyType(
						field.label,
					);
					if (current_type === "multitext" || current_type === "text")
						continue;
					await this.app.metadataTypeManager.setType(
						field.label,
						"multitext",
					);
				}

				for (const [field, { property_type }] of Object.entries(
					METADATA_FIELDS_MAP,
				)) {
					if (this.getMetdataPropertyType(field) === property_type)
						continue;
					await this.app.metadataTypeManager.setType(
						field,
						property_type,
					);
				}
			} catch (error) {
				log.error("metadataTypeManager.setType error >", error);
			}

			// Wait for DV and metadataCache before refreshing
			await dataview_plugin.await_if_enabled(this);

			if (this.app.metadataCache.initialized) {
				await this.rebuildGraph();
			} else {
				const metadatacache_init_event = this.app.metadataCache.on(
					"initialized",
					() => {
						void this.rebuildGraph();

						this.app.metadataCache.offref(metadatacache_init_event);
					},
				);
			}

			// Events
			/// Workspace
			this.registerEvent(
				this.app.workspace.on("layout-change", () => {
					if (
						this.settings.commands.rebuild_graph.trigger
							.layout_change
					) {
						this.rebuildGraphDebounced();
					} else {
						this._redraw_page_views_debouncer();
					}
				}),
			);

			this.registerEvent(
				this.app.workspace.on("active-leaf-change", (leaf) => {
					// NOTE: We only want to refresh the store when changing to another md note
					if (leaf?.getViewState().type !== "markdown") {
						return;
					}

					// Side views (Tree, Matrix) already react to this store on
					// their own -- triggering REDRAW_SIDE_VIEWS here forces a
					// full unmount/remount on every navigation, which wipes
					// their local UI state (e.g. Tree View's expand/collapse).
					// See #768.
					active_file_store.refresh(this.app);
				}),
			);

			/// Vault
			this.registerEvent(
				this.app.vault.on("create", (file) => {
					if (file instanceof TFile && file.extension === "md") {
						this._rebuild_runner.invalidate();
						const batch = new BatchGraphUpdate();
						new AddNoteGraphUpdate(
							new GCNodeData(file.path, [], true, false, false),
						).add_to_batch(batch);
						this.graph.apply_update(batch);
					}
				}),
			);

			this.registerEvent(
				this.app.vault.on("rename", (file, old_path) => {
					if (file instanceof TFile && file.extension === "md") {
						this._rebuild_runner.invalidate();
						this.update_lock_paths(old_path, file.path);
						const batch = new BatchGraphUpdate();
						new RenameNoteGraphUpdate(
							old_path,
							file.path,
						).add_to_batch(batch);
						this.graph.apply_update(batch);
					}
				}),
			);

			this.registerEvent(
				this.app.vault.on("delete", (file) => {
					if (file instanceof TFile && file.extension === "md") {
						this._rebuild_runner.invalidate();
						const batch = new BatchGraphUpdate();
						new RemoveNoteGraphUpdate(file.path).add_to_batch(
							batch,
						);
						this.graph.apply_update(batch);
					}
				}),
			);

			/// MetadataCache
			this.registerEvent(
				this.app.metadataCache.on("changed", () => {
					if (
						this.settings.commands.rebuild_graph.trigger.note_save
					) {
						this._pending_rebuild = true;
					}
				}),
			);

			this.registerEvent(
				this.app.metadataCache.on("resolved", () => {
					if (this._pending_rebuild) {
						this._pending_rebuild = false;
						this.rebuildGraphDebounced();
					}
				}),
			);
		});

		// Codeblocks
		this.registerMarkdownCodeBlockProcessor(
			"breadcrumbs",
			(source, el, ctx) => {
				const mdrc = new CodeblockMDRC(
					this,
					el,
					source,
					ctx.sourcePath,
				);
				ctx.addChild(mdrc);
			},
		);

		// Commands
		init_all_commands(this);
	}

	onunload() {
		this._rebuild_debouncer.cancel();
		this._redraw_page_views_debouncer.cancel();
		this._save_debouncer.run(); // Saves now, if a save is pending
		cleanup_page_views();
	}

	async loadSettings() {
		const merged = deep_merge_objects<BreadcrumbsSettings>(
			((await this.loadData()) ?? {}) as BreadcrumbsSettings,
			DEFAULT_SETTINGS,
		);
		reactive_settings.init(merged);
		this.settings = reactive_settings.current;
	}

	/** Keep side views locked to a note when it's renamed. */
	private update_lock_paths(old_path: string, new_path: string) {
		const { tree, matrix } = this.settings.views.side;
		for (const view of [tree, matrix]) {
			if (view.lock_path !== old_path) continue;
			view.lock_path = new_path;
			this.saveSettingsDebounced();
		}
	}

	private handleFileMenu(menu: Menu, file: TAbstractFile): void {
		if (!(file instanceof TFolder)) return;

		menu.addItem((item) => {
			item.setTitle(t("menus.freeze_folder"))
				.setIcon("pin")
				.onClick(() => freeze_edges_in_folder(this, file));
		});
	}

	async saveSettings() {
		// `is_dirty` is about this session's graph. Startup always rebuilds.
		await this.saveData({
			...reactive_settings.snapshot(),
			is_dirty: false,
		});
	}

	/**
	 * Save a settings change and run the follow-up effects its `policy` requires.
	 * Call from a settings callback after writing the field. See {@link SettingEffect}.
	 */
	commitSettings(policy: SettingEffect) {
		return commit_setting(this, policy);
	}

	/** Drop the inline-field cache from memory and disk (on opt-out). */
	async clearInlineFieldCache() {
		this.inline_field_cache = new InlineFieldCache();
		const path = this.inline_field_cache_path;
		if (await this.app.vault.adapter.exists(path)) {
			await this.app.vault.adapter.remove(path);
		}
	}

	private get inline_field_cache_path() {
		return `${this.app.vault.configDir}/plugins/${this.manifest.id}/inline-field-cache.json`;
	}

	async backup_old_settings(): Promise<void> {
		const backup_path = `${this.app.vault.configDir}/plugins/${this.manifest.id}/data-backup__no-directions-migration.json`;
		if (!(await this.app.vault.adapter.exists(backup_path))) {
			await this.app.vault.adapter.write(
				backup_path,
				JSON.stringify(this.settings, null, "\t"),
			);
		}
	}

	/**
	 * Rebuilds the graph.
	 * When done, Rust will emit a `graph-update` event.
	 *
	 * Only one rebuild runs at a time. A call made during a rebuild triggers
	 * one more afterwards, and resolves when that one is done.
	 */
	rebuildGraph() {
		return this._rebuild_runner.request();
	}

	private async _rebuild_graph() {
		// Cleared first, so an edit made during the rebuild sets it again.
		this.settings.is_dirty = false;

		const timer = new Timer();

		const notice = this.settings.commands.rebuild_graph.notify
			? new Notice(t("notices.rebuilding_graph"))
			: null;

		try {
			const rebuild_results = await rebuild_graph(this);

			if (
				this.settings.commands.rebuild_graph.cache_inline_fields &&
				this.inline_field_cache.commit()
			) {
				await this.app.vault.adapter.write(
					this.inline_field_cache_path,
					this.inline_field_cache.to_json(),
				);
			}

			const explicit_edge_errors = rebuild_results.explicit_edge_results
				.filter(({ results }) => results.errors.length)
				.reduce(
					(acc, { source, results }) => {
						acc[source] = results.errors;
						return acc;
					},
					{} as Record<string, BreadcrumbsError[]>,
				);

			if (Object.keys(explicit_edge_errors).length) {
				log.debug("explicit_edge_errors >", explicit_edge_errors);
			}

			notice?.setMessage(
				[
					t("notices.rebuilt_graph", { ms: timer.elapsed_str() }),

					Object.keys(explicit_edge_errors).length
						? t("notices.explicit_edge_errors")
						: null,

					...Object.entries(explicit_edge_errors).map(
						([source, errors]) =>
							t("notices.explicit_edge_error_line", {
								source,
								count: errors.length,
							}),
					),
				]
					.filter(Boolean)
					.join("\n"),
			);
		} catch (error) {
			log.error("_rebuild_graph >", error);
			notice?.hide();
			new Notice(
				t("notices.rebuild_graph_error", {
					message: error instanceof Error ? error.message : String(error),
				}),
				10_000,
			);
		}
	}

	refreshViews() {
		this.events.trigger(BCEvent.REDRAW_PAGE_VIEWS);
		this.events.trigger(BCEvent.REDRAW_CODEBLOCKS);
		this.events.trigger(BCEvent.REDRAW_SIDE_VIEWS);
	}

	// SOURCE: https://docs.obsidian.md/Plugins/User+interface/Views
	async activateView(view_id: string, options?: { side?: "left" | "right" }) {
		const { workspace } = this.app;

		// eslint-disable-next-line no-useless-assignment -- The initialiser is the fallback for the branches below that never assign.
		let leaf: WorkspaceLeaf | null = null;
		const leaves = workspace.getLeavesOfType(view_id);

		if (leaves.length > 0) {
			// A leaf with our view already exists, use that
			leaf = leaves[0];
		} else {
			// Our view could not be found in the workspace, create a new leaf in the right sidebar for it.
			// Default is to open on the right
			leaf =
				options?.side === "left"
					? workspace.getLeftLeaf(false)
					: workspace.getRightLeaf(false);

			if (!leaf) {
				log.debug("activate_view > no leaf found");
				return;
			}

			await leaf.setViewState({ type: view_id, active: true });
		}

		// "Reveal" the leaf in case it is in a collapsed sidebar
		await workspace.revealLeaf(leaf);
	}

	private getMetdataPropertyType(field: string): string | null {
		if ("getAssignedWidget" in this.app.metadataTypeManager) {
			// `getAssignedWidget` exists on newer Obsidian but isn't in the typings
			return (
				this.app.metadataTypeManager as unknown as {
					getAssignedWidget(field: string): string;
				}
			).getAssignedWidget(field);
		} else {
			return this.app.metadataTypeManager.getAssignedType(field);
		}
	}
}
