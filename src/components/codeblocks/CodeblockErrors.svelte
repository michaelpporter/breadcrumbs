<script lang="ts">
	import { t } from "src/i18n";
	import type { BreadcrumbsError } from "src/interfaces/graph";
	import type BreadcrumbsPlugin from "src/main";
	import RenderMarkdown from "../obsidian/RenderMarkdown.svelte";

	interface Props {
		plugin: BreadcrumbsPlugin;
		errors: BreadcrumbsError[];
	}

	let { plugin, errors }: Props = $props();

	let markdown = $derived(
		errors.map((e) => `- **\`${e.path}\`**: ${e.message}`).join("\n"),
	);
</script>

{#if errors.length}
	<p class="text-warning bc:text-lg bc:font-semibold">
		{t("components.codeblock_errors.title")}
	</p>

	<p>{t("components.codeblock_errors.desc")}</p>

	<div class="BC-codeblock-errors">
		<RenderMarkdown {plugin} {markdown} />
	</div>

	<hr />

	<p>
		{t("components.codeblock_errors.docs_intro")}<a
			target="_blank"
			class="external-link"
			href="https://publish.obsidian.md/breadcrumbs-docs/Views/Codeblocks"
		>
			{t("components.codeblock_errors.docs_link")}
		</a>{t("components.codeblock_errors.docs_outro")}
	</p>

	<p>
		{t("components.codeblock_errors.version")} <code
			>{plugin.manifest.version}</code
		>
	</p>
{/if}
