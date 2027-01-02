<script lang="ts">
	import NestedEdgeList from "./NestedEdgeList.svelte";
	import type BreadcrumbsPlugin from "src/main";
	import ChevronOpener from "./button/ChevronOpener.svelte";
	import TreeItemFlair from "./obsidian/TreeItemFlair.svelte";
	import {
		FlatTraversalResult,
		NodeStringifyOptions,
	} from "wasm/pkg/breadcrumbs_graph_wasm";
	import type { EdgeAttribute } from "src/graph/utils";
	import ObsidianLink from "./ObsidianLink.svelte";
	import { effect_counter } from "src/utils/perf";
	import type { OpenRows } from "src/utils/open_rows";
	import { order_by_chain } from "src/graph/chain_order";
	import { untrack } from "svelte";

	interface Props {
		plugin: BreadcrumbsPlugin;
		data: FlatTraversalResult;
		items: Uint32Array;
		open_signal: boolean | null;
		node_stringify_options: NodeStringifyOptions;
		show_attributes: EdgeAttribute[] | undefined;
		visible_indices?: Set<number> | null;
		/** Open state to start with, overriding `open_signal`. Read once. */
		restore_open?: OpenRows | undefined;
		/** Row key of the parent row, so keys are unique per tree position. */
		parent_key?: string;
		/** Traversal index -> prevs/nexts chain rank. Set when chain ordering is on. */
		rank_by_index?: Map<number, number> | null;
		/** Reverse the chain rank order (descending). */
		rank_reverse?: boolean;
	}

	let {
		plugin,
		data,
		items,
		open_signal = $bindable(),
		node_stringify_options,
		show_attributes,
		visible_indices = null,
		restore_open = undefined,
		parent_key = "",
		rank_by_index = null,
		rank_reverse = false,
	}: Props = $props();

	let visible_items = $derived.by(() => {
		const visible = visible_indices
			? Array.from(items).filter((item) => visible_indices.has(item))
			: Array.from(items);

		if (!rank_by_index) return visible;

		return order_by_chain(
			visible,
			(item) => rank_by_index.get(item),
			rank_reverse,
		);
	});

	let opens = $state<boolean[]>([]);

	const tick_nested_opens = effect_counter("NestedEdgeList.opens_sync");
	$effect(() => {
		tick_nested_opens();
		const n = visible_items.length;
		if (opens.length !== n) {
			opens = with_restored(Array(n).fill(true));
		}
		if (open_signal === true) {
			opens = with_restored(Array(n).fill(true));
			open_signal = null;
		} else if (open_signal === false) {
			opens = with_restored(Array(n).fill(false));
			open_signal = null;
		}
	});

	const row_key = (link_path: string) => `${parent_key}>${link_path}`;

	const with_restored = (defaults: boolean[]) =>
		untrack(() => {
			if (!restore_open) return defaults;
			return defaults.map((open, i) => {
				const row = data.rendering_obj_at_index(
					visible_items[i],
					plugin.graph,
					node_stringify_options,
					[],
				) as EdgeRenderingData | undefined;
				return (
					(row && restore_open!.get(row_key(row.link_path))) ?? open
				);
			});
		});
</script>

{#each visible_items as item, i}
	{@const children = data.children_at_index(item)}
	{@const render_data = data.rendering_obj_at_index(
		item,
		plugin.graph,
		node_stringify_options,
		show_attributes ?? [],
	) as EdgeRenderingData}

	{#if children && render_data}
		{@const link_class = render_data.explicit
			? "BC-edge BC-edge-explicit"
			: `BC-edge BC-edge-implied BC-edge-implied-${render_data.edge_source}`}

		<details
			class="tree-item"
			data-bc-row={row_key(render_data.link_path)}
			bind:open={opens[i]}
		>
			<summary
				class="tree-item-self is-clickable bc:flex bc:items-center"
			>
				{#if children.length || render_data.has_cut_of_children}
					<div class="tree-item-icon collapse-icon mod-collapsible">
						<ChevronOpener open={opens[i]} />
					</div>
				{/if}

				<div class="tree-item-inner">
					<!-- <EdgeLink
						{plugin}
						edge={datum.edge}
						{node_stringify_options}
						cls="tree-item-inner-text"
					/> -->

					<ObsidianLink
						{plugin}
						display={render_data.link_display}
						path={render_data.link_path}
						resolved={render_data.target_resolved}
						cls="tree-item-inner-text BC-edge {link_class}"
					/>
				</div>

				{#if show_attributes?.length}
					<TreeItemFlair label={render_data.attribute_label} />
				{/if}
			</summary>

			{#if children.length && opens[i]}
				<div class="tree-item-children">
					<NestedEdgeList
						{plugin}
						{show_attributes}
						{node_stringify_options}
						{data}
						{open_signal}
						{visible_indices}
						{restore_open}
						{rank_by_index}
						{rank_reverse}
						parent_key={row_key(render_data.link_path)}
						items={children}
					/>
				</div>
			{/if}

			{#if render_data.has_cut_of_children && opens[i]}
				<div class="tree-item-children">
					<details class="tree-item">
						<summary class="tree-item-self bc:flex bc:items-center">
							<div class="tree-item-inner">
								<span>Traversal limit reached...</span>
							</div>
						</summary>
					</details>
				</div>
			{/if}
		</details>
	{/if}
{/each}
