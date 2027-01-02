<script lang="ts">
	import { t } from "src/i18n";

	interface Props {
		label?: string;
		disabled_cb?: (value: string) => boolean;
		submit_cb?: (value: string) => void;
	}

	let {
		label = "",
		disabled_cb = (_value) => false,
		submit_cb = () => {},
	}: Props = $props();

	let value = $state("");
</script>

<div class="bc:flex bc:flex-col bc:gap-1">
	{#if label}
		<label for="input">
			{label}
		</label>
	{/if}

	<input name="input" type="text" bind:value />

	<button disabled={disabled_cb(value)} onclick={() => submit_cb(value)}>
		{t("components.simple_input.submit")}
	</button>
</div>
