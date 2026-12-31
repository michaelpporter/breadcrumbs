import { MarkdownView } from "obsidian";
import type BreadcrumbsPlugin from "src/main";
import {
	can_reuse_page_view,
	cleanup_page_views,
	redraw_page_views,
} from "src/views/page";
import { mount, unmount } from "svelte";
import { afterEach, describe, expect, test, vi } from "vitest";

// page.ts mounts a Svelte component; the decision under test doesn't need it.
vi.mock("src/components/page_views/index.svelte", () => ({ default: {} }));
vi.mock("svelte", () => ({ mount: vi.fn(() => ({})), unmount: vi.fn() }));

const state = {
	mode: "preview",
	sticky: false,
	file_path: "a.md",
	graph_version: 1,
};

describe("can_reuse_page_view", () => {
	test("reuses the mount when nothing changed (#698 layout-change flood)", (t) => {
		t.expect(can_reuse_page_view(state, { ...state })).toBe(true);
	});

	test("remounts when there is no existing mount", (t) => {
		t.expect(can_reuse_page_view(undefined, state)).toBe(false);
	});

	test.each(["mode", "sticky", "file_path"] as const)(
		"remounts when %s changes",
		(key) => {
			const next = {
				...state,
				[key]: key === "sticky" ? true : "other",
			};
			expect(can_reuse_page_view(state, next)).toBe(false);
		},
	);

	// Regression: page views kept PathLists from the old graph revision after a
	// rebuild, so the trail went stale and its depth controls threw
	// "Revision mismatch".
	test("remounts after a graph update", (t) => {
		t.expect(
			can_reuse_page_view(state, { ...state, graph_version: 2 }),
		).toBe(false);
	});
});

/** Stands in for every DOM element that page.ts touches. */
function fake_element() {
	const el: Record<string, unknown> = {
		isConnected: true,
		classList: { add() {}, remove() {}, toggle() {} },
		style: { removeProperty() {} },
		removeAttribute() {},
		empty() {},
		remove() {},
		insertBefore() {},
	};
	el.parentElement = el;
	el.querySelector = () => el;
	return el;
}

function fake_view(path: string) {
	return Object.assign(new MarkdownView(null as never), {
		containerEl: fake_element(),
		file: { path },
		getMode: () => "preview",
	});
}

function fake_plugin(open: unknown[]) {
	return {
		app: {
			workspace: {
				getLeavesOfType: () => open.map((view) => ({ view })),
			},
		},
		settings: {
			views: {
				page: {
					all: { sticky: false },
					trail: { enabled: true },
					prev_next: { enabled: false },
				},
			},
		},
		graph_version: 1,
	} as unknown as BreadcrumbsPlugin;
}

// Regression: closed notes kept their page view mounted, which threw "Revision
// mismatch" on rebuilds and stopped reopened trails from rendering (#835, #837).
describe("page views of closed notes", () => {
	afterEach(() => {
		cleanup_page_views();
		vi.clearAllMocks();
	});

	test("are unmounted on the next redraw, and open notes are kept", () => {
		const [a, b] = [fake_view("a.md"), fake_view("b.md")];
		redraw_page_views(fake_plugin([a, b]));
		const mounted_a = vi.mocked(mount).mock.results[0].value;

		redraw_page_views(fake_plugin([b]));
		expect(vi.mocked(unmount).mock.calls).toEqual([[mounted_a]]);
		expect(mount).toHaveBeenCalledTimes(2);
	});

	test("are unmounted when the last note closes", () => {
		redraw_page_views(fake_plugin([fake_view("a.md")]));
		redraw_page_views(fake_plugin([]));
		expect(unmount).toHaveBeenCalledTimes(1);
	});

	test("are unmounted by cleanup_page_views, without a redraw first", () => {
		redraw_page_views(fake_plugin([fake_view("a.md")]));
		cleanup_page_views();
		expect(unmount).toHaveBeenCalledTimes(1);
	});
});
