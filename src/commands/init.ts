import { Notice } from "obsidian";
import SimpleInput from "src/components/input/SimpleInput.svelte";
import { VIEW_IDS } from "src/const/views";
import { t } from "src/i18n";
import { log } from "src/logger";
import type BreadcrumbsPlugin from "src/main";
import { CreateCanvasModal } from "src/modals/CreateCanvasModal";
import { CreateListIndexModal } from "src/modals/CreateListIndexModal";
import { GenericModal } from "src/modals/GenericModal";
import { NeighbourFuzzySuggester } from "src/modals/NeighbourFuzzySuggestModal";
import { active_file_store } from "src/stores/active_file";
import { Timer } from "src/utils/timer";
import { redraw_page_views } from "src/views/page";
import { mount } from "svelte";
import { get } from "svelte/store";
import { generate_edge_audit_report } from "./edge_audit";
import { freeze_implied_edges_to_note } from "./freeze_edges";
import { jump_to_neighbour } from "./jump";
import { get_graph_stats } from "./stats";
import { thread } from "./thread";

export function init_all_commands(plugin: BreadcrumbsPlugin) {
	plugin.addCommand({
		id: "rebuild-graph",
		name: t("commands.rebuild_graph.name"),
		callback: async () => await plugin.rebuildGraph(),
	});

	Object.keys(VIEW_IDS).forEach((view_id) => {
		plugin.addCommand({
			id: `open-${view_id}-view`,
			name: t("commands.open_view.name", {
				view: t(
					view_id === "tree"
						? "views.tree.short"
						: "views.matrix.short",
				),
			}),
			callback: () =>
				plugin.activateView(VIEW_IDS[view_id as keyof typeof VIEW_IDS]),
		});
	});

	plugin.addCommand({
		id: "create-list-index",
		name: t("commands.list_index.name"),
		checkCallback: (checking) => {
			if (!get(active_file_store)) return false;
			if (!checking) new CreateListIndexModal(plugin.app, plugin).open();
			return true;
		},
	});

	plugin.addCommand({
		id: "graph-stats",
		name: t("commands.graph_stats.name"),
		callback: async () => {
			const stats = get_graph_stats(plugin.graph, {
				groups: plugin.settings.edge_field_groups,
			});
			log.debug("Graph stats >", stats);

			await navigator.clipboard.writeText(JSON.stringify(stats, null, 2));

			new Notice(t("notices.graph_stats_copied"));
		},
	});

	plugin.addCommand({
		id: "generate-edge-audit-report",
		name: t("commands.edge_audit.name"),
		callback: async () => await generate_edge_audit_report(plugin),
	});

	plugin.addCommand({
		id: "freeze-implied-edges-to-note",
		name: t("commands.freeze_to_note.name"),
		callback: async () => {
			// TODO: Probably add an intermediate modal to specify options
			// The whole point is to make implied edges explicit
			// So once you freeze them, they'll be duplicated
			// So, in the options modal, you could temporarily enabled/disable certain implied_relations on the hierarchy
			// preventing duplicates for implied_relations that weren't properly enabled
			const active_file = get(active_file_store);
			if (!active_file) return;

			await freeze_implied_edges_to_note(
				plugin,
				active_file,
				plugin.settings.commands.freeze_implied_edges.default_options,
			);

			new Notice(t("notices.freeze_to_note_done"));
		},
	});

	plugin.addCommand({
		id: "freeze-implied-edges-to-vault",
		name: t("commands.freeze_to_vault.name"),
		callback: async () => {
			const PROMPT_TARGET = t("commands.freeze_to_vault.prompt_target");

			new GenericModal(plugin.app, (modal) => {
				mount(SimpleInput, {
					target: modal.contentEl,
					props: {
						label: t("commands.freeze_to_vault.prompt", {
							target: PROMPT_TARGET,
						}),
						disabled_cb: (value: string) => value !== PROMPT_TARGET,
						submit_cb: async (value: string) => {
							if (value !== PROMPT_TARGET) {
								new Notice(t("notices.command_cancelled"));
							} else {
								const timer = new Timer();

								const notice = new Notice(
									t("notices.freeze_to_vault_working"),
								);

								await Promise.all(
									plugin.app.vault
										.getMarkdownFiles()
										.map((file) =>
											freeze_implied_edges_to_note(
												plugin,
												file,
												plugin.settings.commands
													.freeze_implied_edges
													.default_options,
											),
										),
								);

								notice.setMessage(
									t("notices.freeze_to_vault_done", {
										ms: timer.elapsed_str(),
									}),
								);
							}

							modal.close();
						},
					},
				});
			}).open();
		},
	});

	// Export the active note's neighbourhood to a JSON Canvas file
	plugin.addCommand({
		id: "export-to-canvas",
		name: t("commands.export_canvas.name"),
		checkCallback: (checking) => {
			if (!get(active_file_store)) return false;
			if (!checking) new CreateCanvasModal(plugin.app, plugin).open();
			return true;
		},
	});

	// Fuzzy-pick a neighbour of the active note and jump to it
	plugin.addCommand({
		id: "jump-to-neighbour-picker",
		name: t("commands.jump_picker.name"),
		checkCallback: (checking) => {
			const active_file = get(active_file_store);
			if (!active_file) return false;
			if (!checking) {
				new NeighbourFuzzySuggester(plugin, active_file.path).open();
			}
			return true;
		},
	});

	/// Jump to first neighbour
	plugin.settings.edge_field_groups.forEach((group) => {
		plugin.addCommand({
			id: `jump-to-first-neighbour-group:${group.label}`,
			name: t("commands.jump_group.name", { label: group.label }),
			callback: () => jump_to_neighbour(plugin, { fields: group.fields }),
		});
	});

	/// Jump to first neighbour by individual field (hotkey-bindable per direction)
	plugin.settings.edge_fields.forEach(({ label }) => {
		plugin.addCommand({
			id: `jump-to-first-neighbour-field:${label}`,
			name: t("commands.jump_field.name", { label }),
			callback: () => jump_to_neighbour(plugin, { fields: [label] }),
		});
	});

	// Thread
	plugin.settings.edge_fields.forEach(({ label }) => {
		plugin.addCommand({
			id: `thread-field:${label}`,
			name: t("commands.thread_field.name", { label }),
			callback: () =>
				thread(
					plugin,
					label,
					plugin.settings.commands.thread.default_options,
				),
		});
	});

	plugin.addCommand({
		id: "toggle-sticky-page-views",
		name: t("commands.toggle_sticky.name"),
		callback: async () => {
			plugin.settings.views.page.all.sticky =
				!plugin.settings.views.page.all.sticky;
			await plugin.saveSettings();
			redraw_page_views(plugin);
			new Notice(
				t("notices.sticky_state", {
					state: plugin.settings.views.page.all.sticky
						? t("common.on")
						: t("common.off"),
				}),
			);
		},
	});
}
