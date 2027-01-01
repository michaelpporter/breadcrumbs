<script lang="ts">
	import { Search } from "lucide-svelte";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";

	interface Props {
		cls?: string;
		active: boolean;
	}

	let { cls = "", active = $bindable() }: Props = $props();
</script>

<button
	class={cls}
	class:is-active={active}
	aria-label={active
		? t("components.buttons.hide_search")
		: t("components.buttons.search")}
	onclick={() => (active = !active)}
>
	<Search size={ICON_SIZE} />
</button>
