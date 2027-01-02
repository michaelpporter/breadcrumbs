import type { App } from "obsidian";
import type { EdgeSortId } from "src/const/graph";
import { order_by_chain } from "src/graph/chain_order";
import { compute_chain_ranks_for_settings } from "src/graph/chain_rank";
import { with_traversal } from "src/graph/traversal";
import type { EdgeAttribute } from "src/graph/utils";
import { to_node_stringify_options } from "src/graph/utils";
import type { LinkKind } from "src/interfaces/links";
import type {
	BreadcrumbsSettings,
	ShowNodeOptions,
} from "src/interfaces/settings";
import { Links } from "src/utils/links";
import type {
	FlatTraversalData,
	FlatTraversalResult,
	NoteGraph,
	NodeStringifyOptions,
} from "wasm/pkg/breadcrumbs_graph_wasm";

/** The engine never visits more than this (`TRAVERSAL_COUNT_LIMIT` in Rust). */
export const LIST_INDEX_MAX_COUNT = 10_000;

export interface ListIndexOptions {
	// TODO: merge_fields: boolean;
	indent: string;
	fields: string[];
	max_count?: number;
	max_depth?: number;
	link_kind: LinkKind;
	edge_sort_id: EdgeSortId;
	field_group_labels: string[];
	show_attributes: EdgeAttribute[];
	show_node_options: ShowNodeOptions;
	/** Prefer prevs/nexts chain order over the field sort. */
	chain_first?: boolean;
}

export const LIST_INDEX_DEFAULT_OPTIONS: ListIndexOptions = {
	fields: [],
	indent: "\\t",
	link_kind: "wiki",
	show_attributes: [],
	field_group_labels: [],
	edge_sort_id: {
		order: 1,
		field: "basename",
	},
	show_node_options: {
		ext: false,
		alias: true,
		folder: false,
	},
	chain_first: false,
};

// TODO(Rust): This should probably be moved to the Rust side
type ListIndexRenderOptions = Pick<
	ListIndexOptions,
	"link_kind" | "indent" | "show_node_options" | "show_attributes" | "chain_first"
> & {
	/** Reverse the chain rank order (descending). */
	chain_reverse?: boolean;
};

export function edge_tree_to_list_index(
	graph: NoteGraph,
	tree: FlatTraversalResult | undefined,
	plugin_settings: BreadcrumbsSettings | undefined,
	options: ListIndexRenderOptions,
	app?: App,
): string {
	if (!tree) {
		return "";
	}

	const all_traversal_data = tree.data;

	const current_nodes = Array.from(tree.entry_nodes).map(
		(node_index) => all_traversal_data[node_index],
	);

	// Optional chain priority: notes on a prevs/nexts chain come first.
	const chain_ranks =
		options.chain_first && plugin_settings
			? compute_chain_ranks_for_settings(graph, plugin_settings)
			: null;

	// Create NodeStringifyOptions once for the entire traversal instead of per edge.
	const stringify_options = to_node_stringify_options(
		plugin_settings,
		options.show_node_options,
	);
	const result = edge_tree_to_list_index_inner(
		graph,
		all_traversal_data,
		current_nodes,
		stringify_options,
		options,
		chain_ranks,
		options.chain_reverse ?? false,
		app,
	);
	stringify_options.free();
	return result;
}

function edge_tree_to_list_index_inner(
	graph: NoteGraph,
	all_traversal_data: FlatTraversalData[],
	current_nodes: FlatTraversalData[],
	stringify_options: NodeStringifyOptions,
	options: ListIndexRenderOptions,
	chain_ranks: Map<string, number> | null,
	chain_reverse: boolean,
	app?: App,
): string {
	let index = "";
	const real_indent = options.indent.replace(/\\t/g, "\t");

	const ordered_nodes = chain_ranks
		? order_by_chain(
				current_nodes,
				(datum) => chain_ranks.get(datum.edge.target_path(graph)),
				chain_reverse,
			)
		: current_nodes;

	ordered_nodes.forEach((datum) => {
		const { edge, children, depth } = datum;

		// self_is_sibling adds a note→itself edge for the views; following it here
		// lists the note as its own child and repeats its siblings (#785).
		if (edge.is_self_loop()) return;

		const display = edge.stringify_target(graph, stringify_options);

		const link = Links.ify(edge.target_path(graph), display, {
			link_kind: options.link_kind,
			app,
			source_path: edge.source_path(graph),
		});

		const attr = edge.get_attribute_label(graph, options.show_attributes);

		index +=
			real_indent.repeat(depth - 1) +
			(attr ? `- ${link} (${attr})\n` : `- ${link}\n`);

		const new_children = Array.from(children).map(
			(child_id) => all_traversal_data[child_id],
		);

		index += edge_tree_to_list_index_inner(
			graph,
			all_traversal_data,
			new_children,
			stringify_options,
			options,
			chain_ranks,
			chain_reverse,
			app,
		);
	});

	return index;
}

export function build_list_index(
	graph: NoteGraph,
	start_node: string,
	plugin_settings: BreadcrumbsSettings | undefined,
	options: ListIndexOptions,
	app?: App,
	/** Called when the item limit was reached, so the list may be incomplete. */
	on_limit?: () => void,
): string {
	const max_count = Math.min(
		options.max_count ?? LIST_INDEX_MAX_COUNT,
		LIST_INDEX_MAX_COUNT,
	);

	return with_traversal(
		graph,
		{
			entry: [start_node],
			fields: options.fields,
			depth: options.max_depth ?? 100,
			maxCount: max_count,
			separateEdges: false,
			sort: options.edge_sort_id,
		},
		(traversal_result) => {
			if (traversal_result.node_count >= max_count) on_limit?.();

			return edge_tree_to_list_index(
				graph,
				traversal_result,
				plugin_settings,
				{
					...options,
					chain_reverse: options.edge_sort_id.order === -1,
				},
				app,
			);
		},
	);
}
