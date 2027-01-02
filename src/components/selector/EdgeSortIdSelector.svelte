<script lang="ts">
	import { ArrowDownWideNarrow, ArrowUpNarrowWide } from "lucide-svelte";
	import { ICON_SIZE } from "src/const";
	import { type EdgeSortId } from "src/const/graph";
	import { EdgeSortIdMenu } from "src/menus/EdgeSortIdMenu";

	interface Props {
		edge_sort_id: EdgeSortId;
		exclude_fields?: EdgeSortId["field"][];
		cls?: string;
		/** Opt-in chain ordering; only passed by views that support it. */
		chain_first?: boolean;
		on_chain_toggle?: (value: boolean) => void;
	}

	let {
		edge_sort_id = $bindable(),
		exclude_fields = [],
		cls = "",
		chain_first = false,
		on_chain_toggle = undefined,
	}: Props = $props();
</script>

<button
	class="bc:flex bc:gap-1 {cls}"
	aria-label="Change sort field/order"
	onclick={(e) => {
		EdgeSortIdMenu({
			exclude_fields,
			value: edge_sort_id,
			cb: (value) => (edge_sort_id = value),
			chain_first,
			on_chain_toggle,
		}).showAtMouseEvent(e);
	}}
>
	{#if edge_sort_id.order === 1}
		<ArrowUpNarrowWide size={ICON_SIZE} />
	{:else}
		<ArrowDownWideNarrow size={ICON_SIZE} />
	{/if}
</button>
