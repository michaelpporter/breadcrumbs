import type { BreadcrumbsSettings } from "src/interfaces/settings";
import { resolve_field_group_labels } from "src/utils/edge_fields";
import type {
	FlatTraversalResult,
	NoteGraph,
	NodeData,
} from "wasm/pkg/breadcrumbs_graph_wasm";
import type { ChainLink } from "./chain_order";
import { build_chain_ranks } from "./chain_order";

/**
 * Resolve the `prev` / `next` field labels the same way the Prev/Next view
 * does, so both views always agree on what a chain is.
 */
export function resolve_chain_fields(
	edge_field_groups: { label: string; fields: string[] }[],
	prev_next_field_group_labels: { prev: string[]; next: string[] },
) {
	return {
		prev: resolve_field_group_labels(
			edge_field_groups,
			prev_next_field_group_labels.prev,
		),
		next: resolve_field_group_labels(
			edge_field_groups,
			prev_next_field_group_labels.next,
		),
	};
}

/**
 * Walk the live graph and compute `path -> chain rank` for every note that
 * takes part in a `next`/`prev` chain. Returns an empty map when neither field
 * group resolves to any field.
 */
export function compute_chain_ranks(
	graph: NoteGraph,
	next_fields: readonly string[],
	prev_fields: readonly string[],
): Map<string, number> {
	if (!next_fields.length && !prev_fields.length) return new Map();

	const nodes: string[] = [];
	graph.iterate_nodes((node: NodeData) => {
		nodes.push(node.path);
	});

	const next_links: ChainLink[] = [];
	const prev_links: ChainLink[] = [];

	for (const source of nodes) {
		if (next_fields.length) {
			for (const edge of graph
				.get_filtered_outgoing_edges(source, [...next_fields])
				.get_edges()) {
				next_links.push([source, edge.target_path(graph)]);
			}
		}

		if (prev_fields.length) {
			for (const edge of graph
				.get_filtered_outgoing_edges(source, [...prev_fields])
				.get_edges()) {
				prev_links.push([source, edge.target_path(graph)]);
			}
		}
	}

	return build_chain_ranks(nodes, next_links, prev_links);
}

/** Resolve the prev/next field groups straight from the plugin settings. */
export function resolve_chain_fields_for_settings(settings: BreadcrumbsSettings) {
	return resolve_chain_fields(
		settings.edge_field_groups,
		settings.views.page.prev_next.field_group_labels,
	);
}

/** Compute chain ranks for the whole vault using the plugin's prev/next groups. */
export function compute_chain_ranks_for_settings(
	graph: NoteGraph,
	settings: BreadcrumbsSettings,
): Map<string, number> {
	const fields = resolve_chain_fields_for_settings(settings);
	return compute_chain_ranks(graph, fields.next, fields.prev);
}

/**
 * Map each traversal index to the chain rank of the note it points at.
 * Indices that are not on a chain are left out.
 */
export function chain_rank_by_index(
	graph: NoteGraph,
	tree: FlatTraversalResult,
	ranks: Map<string, number>,
): Map<number, number> {
	const by_index = new Map<number, number>();
	tree.data.forEach((datum, index) => {
		const rank = ranks.get(datum.edge.target_path(graph));
		if (rank !== undefined) by_index.set(index, rank);
	});
	return by_index;
}
