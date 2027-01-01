<script lang="ts">
	import { CheckIcon, ClipboardIcon } from "lucide-svelte";
	import { ICON_SIZE } from "src/const";
	import { t } from "src/i18n";
	import { copy_to_clipboard } from "src/utils/obsidian";

	interface Props {
		cls?: string;
		text: string | (() => string);
		aria_label?: string;
		options?: { notify?: boolean; log?: boolean };
	}

	let {
		cls = "",
		text,
		aria_label = undefined,
		options = {},
	}: Props = $props();

	let copied = $state(false);
	let reset_timer: number | undefined;

	const copy = async () => {
		await copy_to_clipboard(
			typeof text === "string" ? text : text(),
			options,
		);

		copied = true;
		window.clearTimeout(reset_timer);
		reset_timer = window.setTimeout(() => (copied = false), 2_500);
	};
</script>

<button
	class={cls}
	aria-label={copied
		? t("components.buttons.copied")
		: (aria_label ?? t("components.buttons.copy"))}
	onclick={copy}
>
	{#if copied}
		<CheckIcon size={ICON_SIZE} />
	{:else}
		<ClipboardIcon size={ICON_SIZE} />
	{/if}
</button>
