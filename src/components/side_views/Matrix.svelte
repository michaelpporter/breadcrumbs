<script lang="ts">
	import type BreadcrumbsPlugin from "src/main";
	import { active_file_store } from "src/stores/active_file";
	import {
		omit_hidden_view_fields,
		resolve_field_group_labels,
	} from "src/utils/edge_fields";
	import { create_edge_sorter } from "wasm/pkg/breadcrumbs_graph_wasm";
	import ChevronCollapseButton from "../button/ChevronCollapseButton.svelte";
	import LockViewButton from "../button/LockViewButton.svelte";
	import RebuildGraphButton from "../button/RebuildGraphButton.svelte";
	import EdgeSortIdSelector from "../selector/EdgeSortIdSelector.svelte";
	import FieldGroupSelector from "../selector/FieldGroupLabelsSelector.svelte";
	import ShowAttributesSelectorMenu from "../selector/ShowAttributesSelectorMenu.svelte";
	import MatrixEdgeField from "./MatrixEdgeField.svelte";
	import SearchToggleButton from "../button/SearchToggleButton.svelte";
	import { prepareFuzzySearch } from "obsidian";
	import { log } from "src/logger";
	import { to_node_stringify_options } from "src/graph/utils";
	import { order_by_chain } from "src/graph/chain_order";
	import { compute_chain_ranks, resolve_chain_fields } from "src/graph/chain_rank";
	import { useViewSettings } from "src/stores/use_view_settings.svelte";
	import { useOwned } from "src/stores/use_owned.svelte";
	import { read_open_rows, type OpenRows } from "src/utils/open_rows";
	import { flushSync } from "svelte";

	interface Props {
		plugin: BreadcrumbsPlugin;
	}

	let { plugin }: Props = $props();

	// svelte-ignore state_referenced_locally — `plugin` is a constant singleton per instance
	const settings = useViewSettings(plugin, {
		label: "Matrix",
		read: (p) => p.settings.views.side.matrix,
		write: (p, v) => {
			p.settings.views.side.matrix = v;
		},
	});

	let edge_field_labels = $derived(
		omit_hidden_view_fields(
			plugin.settings.edge_fields,
			resolve_field_group_labels(
				plugin.settings.edge_field_groups,
				settings.field_group_labels,
			),
		),
	);

	let active_file = $derived($active_file_store);

	/** Bumped by `refresh`: the graph isn't reactive, so data reads this too. */
	let graph_version = $state(0);
	let root_el: HTMLElement | undefined = $state();
	let restore_open: OpenRows | undefined = $state.raw();

	/** Reload graph data in place, keeping open rows, search and depth. */
	export function refresh() {
		// The lock can change outside this view: in settings, or by a rename.
		const { lock_view, lock_path } = plugin.settings.views.side.matrix;
		settings.lock_view = lock_view;
		settings.lock_path = lock_path;

		restore_open = root_el && read_open_rows(root_el);
		flushSync(() => graph_version++);
		restore_open = undefined;
	}

	// Resolve to a single effective path first, so that -- while locked --
	// grouped_out_edges only depends on the (unchanging) lock_path instead of
	// re-deriving from active_file on every note navigation. Otherwise the
	// resulting object is rebuilt on every navigation even though the locked
	// data hasn't changed, forcing the `{#key grouped_out_edges}` remount
	// below to discard each field's expand/collapse state. See #768.
	let effective_path = $derived.by(() => {
		void graph_version;
		return settings.lock_view && plugin.graph.has_node(settings.lock_path!)
			? settings.lock_path!
			: active_file?.path;
	});

	let grouped_out_edges = $derived.by(() => {
		void graph_version;
		// The view can mount before the first graph build (views are registered
		// in onload), so the graph may not contain this note yet.
		if (effective_path && plugin.graph.has_node(effective_path)) {
			log.debug("Using path for MatrixView:", effective_path);
			return plugin.graph.get_filtered_grouped_outgoing_edges(
				effective_path,
				edge_field_labels,
			);
		} else {
			return null;
		}
	});

	let sort = $derived(
		create_edge_sorter(
			settings.edge_sort_id.field,
			settings.edge_sort_id.order === -1,
		),
	);

	// Optional: target notes on a prevs/nexts chain come before the field sort.
	let chain_rank_cache:
		| { key: string; ranks: Map<string, number> }
		| undefined;

	let chain_ranks = $derived.by(() => {
		if (!settings.chain_first) return null;
		void graph_version;

		const fields = resolve_chain_fields(
			plugin.settings.edge_field_groups,
			plugin.settings.views.page.prev_next.field_group_labels,
		);
		if (!fields.next.length && !fields.prev.length) return null;

		const key = `${fields.prev.join("\u0000")}|${fields.next.join("\u0000")}|${graph_version}`;
		if (chain_rank_cache?.key === key) return chain_rank_cache.ranks;

		const ranks = compute_chain_ranks(plugin.graph, fields.next, fields.prev);
		chain_rank_cache = { key, ranks };
		return ranks;
	});

	const owned_stringify = useOwned(() =>
		to_node_stringify_options(plugin.settings, settings.show_node_options),
	);
	let node_stringify_options = $derived(owned_stringify.current);

	let search_open = $state(false);
	let search_query = $state("");

	let matcher = $derived.by(() => {
		const query = search_open ? search_query.trim() : "";
		return query ? prepareFuzzySearch(query) : null;
	});

	let matrix_fields = $derived.by(() => {
		const fields = plugin.settings.edge_fields;

		if (!settings.custom_sort_fields) return fields;

		const order = settings.custom_sort_field_labels.filter((label) =>
			fields.some((field) => field.label === label),
		);

		if (!order.length) return fields;

		const rank = new Map(order.map((label, i) => [label, i] as const));

		return [...fields].sort((a, b) => {
			const rank_a = rank.get(a.label) ?? Number.MAX_SAFE_INTEGER;
			const rank_b = rank.get(b.label) ?? Number.MAX_SAFE_INTEGER;

			if (rank_a !== rank_b) return rank_a - rank_b;

			return (
				fields.findIndex((x) => x.label === a.label) -
				fields.findIndex((x) => x.label === b.label)
			);
		});
	});
</script>

<div class="markdown-rendered BC-matrix-view" bind:this={root_el}>
	<div class="nav-header">
		<div class="nav-buttons-container">
			<RebuildGraphButton
				cls="clickable-icon nav-action-button"
				{plugin}
			/>

			<SearchToggleButton
				cls="clickable-icon nav-action-button"
				bind:active={search_open}
			/>

			<LockViewButton
				cls="clickable-icon nav-action-button"
				bind:lock_view={settings.lock_view}
				bind:lock_path={settings.lock_path}
				active_path={active_file?.path}
			/>

			<EdgeSortIdSelector
				cls="clickable-icon nav-action-button"
				exclude_fields={["field", "neighbour-field:"]}
				bind:edge_sort_id={settings.edge_sort_id}
				chain_first={settings.chain_first}
				on_chain_toggle={(value) => (settings.chain_first = value)}
			/>

			<ChevronCollapseButton
				cls="clickable-icon nav-action-button"
				bind:collapse={settings.collapse}
			/>

			<!-- We can exclude alot of attrs, since they're implied by other info on the Matrix -->
			<ShowAttributesSelectorMenu
				cls="clickable-icon nav-action-button"
				exclude_attributes={["field", "explicit"]}
				bind:show_attributes={settings.show_attributes}
			/>

			<FieldGroupSelector
				cls="clickable-icon nav-action-button"
				edge_field_groups={plugin.settings.edge_field_groups}
				bind:field_group_labels={settings.field_group_labels}
			/>
		</div>
	</div>

	{#if search_open}
		<div class="search-input-container BC-search-input-container">
			<!-- svelte-ignore a11y_autofocus -->
			<input
				type="search"
				placeholder="Search notes..."
				autofocus
				bind:value={search_query}
				onkeydown={(e) => {
					if (e.key === "Escape") {
						search_query = "";
						search_open = false;
					}
				}}
			/>
		</div>
	{/if}

	{#key grouped_out_edges}
		{#if grouped_out_edges}
			<div>
				{#each matrix_fields as field}
					{@const all_edges = grouped_out_edges.get_sorted_edges(
						field.label,
						plugin.graph,
						sort,
					)}
					{@const chain_ordered_edges = chain_ranks
						? order_by_chain(
								all_edges ?? [],
								(edge) =>
									chain_ranks!.get(
										edge.target_path(plugin.graph),
									),
								settings.edge_sort_id.order === -1,
							)
						: all_edges}
					{@const edges = matcher
						? chain_ordered_edges?.filter(
								(edge) =>
									matcher!(
										edge.stringify_target(
											plugin.graph,
											node_stringify_options,
										),
									) !== null,
							)
						: chain_ordered_edges}

					{#if edges?.length}
						<MatrixEdgeField
							{edges}
							{field}
							{plugin}
							show_attributes={settings.show_attributes}
							open={!settings.collapse}
							{restore_open}
						/>
					{/if}
				{/each}
			</div>
		{:else}
			<p class="search-empty-state">No outgoings edges</p>
		{/if}
	{/key}
</div>
