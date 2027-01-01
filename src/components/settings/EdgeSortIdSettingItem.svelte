<script lang="ts">
	import { type EdgeSortId } from "src/const/graph";
	import { t } from "src/i18n";
	import { effect_counter } from "src/utils/perf";
	import EdgeSortIdSelector from "../selector/EdgeSortIdSelector.svelte";
	import SettingItem from "./SettingItem.svelte";

	interface Props {
		edge_sort_id: EdgeSortId;
		select_cb?: (value: EdgeSortId) => void;
	}

	let { edge_sort_id = $bindable(), select_cb = () => {} }: Props = $props();

	const tick_esi = effect_counter("EdgeSortIdSettingItem");
	let prev_esi: EdgeSortId | undefined;
	$effect(() => {
		tick_esi();
		if (edge_sort_id === prev_esi) return;
		prev_esi = edge_sort_id;
		if (edge_sort_id) {
			select_cb(edge_sort_id);
		}
	});
</script>

<SettingItem
	name={t("settings.item.edge_sort.name")}
	description={t("settings.item.edge_sort.desc")}
>
	<EdgeSortIdSelector bind:edge_sort_id />
</SettingItem>
