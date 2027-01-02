<script lang="ts">
	import { ChevronsDownUp, ChevronsUpDown } from "lucide-svelte";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";

	interface Props {
		cls?: string;
		collapse: boolean | null;
	}

	let { cls = "", collapse = $bindable() }: Props = $props();
</script>

<button
	class={cls}
	aria-label={collapse
		? t("components.buttons.expand")
		: t("components.buttons.collapse")}
	onclick={() => (collapse = !collapse)}
>
	{#if collapse}
		<ChevronsDownUp size={ICON_SIZE} />
	{:else}
		<ChevronsUpDown size={ICON_SIZE} />
	{/if}
</button>
