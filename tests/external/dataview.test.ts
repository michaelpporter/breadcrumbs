import { dataview_plugin } from "src/external/dataview";
import type BreadcrumbsPlugin from "src/main";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

/** A plugin with Dataview enabled but not indexed yet. */
function mock_plugin() {
	const listeners: (() => void)[] = [];
	const rebuildGraphDebounced = vi.fn();
	const plugin = {
		app: {
			plugins: { plugins: { dataview: {} } },
			metadataCache: {
				on: (_name: string, cb: () => void) => listeners.push(cb),
			},
		},
		register: vi.fn(),
		registerEvent: vi.fn(),
		rebuildGraphDebounced,
	} as unknown as BreadcrumbsPlugin;

	return {
		plugin,
		rebuildGraphDebounced,
		index_ready: () => listeners.forEach((cb) => cb()),
	};
}

describe("await_if_enabled", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.stubGlobal("window", globalThis);
	});
	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	test("resolves when Dataview's index is ready", async () => {
		const { plugin, rebuildGraphDebounced, index_ready } = mock_plugin();
		const waiting = dataview_plugin.await_if_enabled(plugin);

		index_ready();
		await waiting;
		expect(rebuildGraphDebounced).not.toHaveBeenCalled();
	});

	// Regression: Breadcrumbs never built its graph if Dataview was enabled but
	// never reported ready.
	test("stops waiting after the timeout, and rebuilds once if Dataview is late", async () => {
		const { plugin, rebuildGraphDebounced, index_ready } = mock_plugin();
		const waiting = dataview_plugin.await_if_enabled(plugin);

		await vi.advanceTimersByTimeAsync(30_000);
		await waiting;
		expect(rebuildGraphDebounced).not.toHaveBeenCalled();

		index_ready();
		index_ready();
		expect(rebuildGraphDebounced).toHaveBeenCalledOnce();
	});
});
