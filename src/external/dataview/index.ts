import type { App } from "obsidian";
import { log } from "src/logger";
import type BreadcrumbsPlugin from "src/main";

interface DataviewApi {
	index: { initialized: boolean };
	page: (path: string) => unknown;
	pages: (query?: string, path?: string) => unknown;
}

/** Shape of Obsidian's (untyped) community-plugin registry on `app`. */
interface PluginRegistry {
	plugins?: {
		plugins?: Record<string, { api?: DataviewApi } | undefined>;
	};
}

function get_api(app: App): DataviewApi | undefined {
	return (app as unknown as PluginRegistry).plugins?.plugins?.dataview?.api;
}

function is_enabled(app: App): boolean {
	return Boolean(
		(app as unknown as PluginRegistry).plugins?.plugins?.dataview,
	);
}

/** `FullIndex.initialized` is set when the vault walk finishes (0.5.x). */
function dataview_index_already_ready(api: DataviewApi | undefined): boolean {
	return Boolean(api?.index?.initialized);
}

/** How long to wait for Dataview before building the graph without it. */
const INDEX_TIMEOUT_MS = 30_000;

function await_if_enabled(plugin: BreadcrumbsPlugin) {
	return new Promise<void>((resolve) => {
		if (is_enabled(plugin.app)) {
			if (dataview_index_already_ready(get_api(plugin.app))) {
				resolve();
				return;
			}

			let timed_out = false;
			const timeout = window.setTimeout(() => {
				timed_out = true;
				log.error(
					"Dataview is enabled but not ready. Building the graph without it.",
				);
				resolve();
			}, INDEX_TIMEOUT_MS);
			plugin.register(() => window.clearTimeout(timeout));

			plugin.registerEvent(
				plugin.app.metadataCache.on(
					//@ts-ignore: It's there if dataview is enabled
					"dataview:index-ready",
					() => {
						window.clearTimeout(timeout);
						if (timed_out) {
							timed_out = false;
							plugin.rebuildGraphDebounced();
						}
						resolve();
					},
				),
			);
		} else {
			resolve();
		}
	});
}

export type { DataviewApi };

export const dataview_plugin = {
	get_api,
	is_enabled,
	await_if_enabled,
};
