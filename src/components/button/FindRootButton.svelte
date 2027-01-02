<script lang="ts">
	import { FolderTreeIcon, ListTreeIcon } from "lucide-svelte";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";

	interface Props {
		cls?: string;
		find_root: boolean;
	}

	let { cls = "", find_root = $bindable() }: Props = $props();
</script>

<button
	class={cls}
	aria-label={find_root
		? t("components.buttons.show_tree_from_root")
		: t("components.buttons.show_tree_from_active")}
	onclick={() => (find_root = !find_root)}
>
	{#if find_root}
		<FolderTreeIcon size={ICON_SIZE} />
	{:else}
		<ListTreeIcon size={ICON_SIZE} />
	{/if}
</button>
