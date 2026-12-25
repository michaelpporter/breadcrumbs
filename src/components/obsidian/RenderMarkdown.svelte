<script lang="ts">
	import { Component, MarkdownRenderer } from "obsidian";
	import { log } from "src/logger";
	import type BreadcrumbsPlugin from "src/main";
	import { active_file_store } from "src/stores/active_file";
	import { onDestroy } from "svelte";
	import { CoalescedRunner } from "src/utils/coalesced_runner";
	import { effect_counter } from "src/utils/perf";

	interface Props {
		cls?: string;
		markdown: string;
		plugin: BreadcrumbsPlugin;
		source_path?: string | undefined;
		parent_component?: Component | undefined;
	}

	let {
		cls = "",
		markdown,
		plugin,
		source_path = undefined,
		parent_component = undefined,
	}: Props = $props();

	let el: HTMLElement | undefined = $state();
	let component: Component | undefined;

	let active_file = $derived($active_file_store);

	// we need to pass both the mermaid string and the target element, so that it re-renders when the mermaid string changes
	// and for the initial render the target element is undefined, so we need to check for that
	async function render(): Promise<void> {
		if (!el) return;

		el.empty();

		if (component && !parent_component) {
			component.unload();
			component = undefined;
		}
		component = parent_component ?? new Component();
		if (!parent_component) component.load();

		return MarkdownRenderer.render(
			plugin.app,
			next.markdown,
			el,
			next.source_path,
			component,
		);
	}

	let next = { markdown: "", source_path: "" };
	// Rendering is async: overlapping renders would both append to `el`.
	const runner = new CoalescedRunner(render);

	const tick_render_md = effect_counter("RenderMarkdown");
	$effect(() => {
		tick_render_md();
		if (!el) return;
		next = {
			markdown,
			source_path: source_path ?? active_file?.path ?? "",
		};
		void runner.request();
	});

	onDestroy(() => {
		if (component && !parent_component) {
			component.unload();
			component = undefined;
		}
	});
</script>

<div class="markdown-rendered {cls}" bind:this={el}></div>
