import { MarkdownView } from "obsidian";
import PageViewsComponent from "src/components/page_views/index.svelte";
import { log } from "src/logger";
import type BreadcrumbsPlugin from "src/main";
import { mount, unmount } from "svelte";

type MountedPageView = ReturnType<typeof mount>;
interface PageViewMountState {
	view: MountedPageView;
	mode: string;
	sticky: boolean;
	file_path: string;
	/** {@link BreadcrumbsPlugin.graph_version} when this view was mounted. */
	graph_version: number;
}

/**
 * Whether an existing page view can be kept instead of remounted.
 *
 * layout-change fires on every CM6 cursor/scroll update; remounting on each one
 * causes DOM thrash inside .cm-scroller (#698). But the views read the graph
 * non-reactively, so after a graph update they must remount, or they keep
 * results from the old revision (stale trail, "Revision mismatch" errors).
 */
export const can_reuse_page_view = (
	existing: Omit<PageViewMountState, "view"> | undefined,
	next: Omit<PageViewMountState, "view">,
) =>
	existing?.mode === next.mode &&
	existing.sticky === next.sticky &&
	existing.file_path === next.file_path &&
	existing.graph_version === next.graph_version;

// Not a WeakMap: closed notes must be findable, so they can be unmounted.
const mounted_page_views = new Map<MarkdownView, PageViewMountState>();

/** Unmount a note's page view and remove its container. */
function remove_page_view(markdown_view: MarkdownView) {
	const existing = mounted_page_views.get(markdown_view);
	if (!existing) return;

	mounted_page_views.delete(markdown_view);
	void unmount(existing.view);

	const { containerEl } = markdown_view;
	containerEl.querySelector(".BC-page-views")?.remove();
	containerEl
		.querySelector(".cm-scroller")
		?.classList.remove("BC-cm-scroller-inline-page-views");
}

export function cleanup_page_views() {
	for (const markdown_view of mounted_page_views.keys()) {
		remove_page_view(markdown_view);
	}
}

export function redraw_page_views(plugin: BreadcrumbsPlugin) {
	const markdown_views = plugin.app.workspace.getLeavesOfType("markdown");

	// Unmount the views of closed notes. Left mounted, they leak, and they throw
	// "Revision mismatch" on their old edges, which stops new trails from
	// rendering (#835, #837).
	const open_views = new Set(markdown_views.map((leaf) => leaf.view));
	for (const markdown_view of mounted_page_views.keys()) {
		if (!open_views.has(markdown_view)) remove_page_view(markdown_view);
	}

	if (!markdown_views.length) {
		log.debug("redraw_page_views > No markdown views found");
		return;
	}

	markdown_views.forEach((leaf) => {
		if (!(leaf.view instanceof MarkdownView)) return;

		const markdown_view = leaf.view;
		const mode = markdown_view.getMode();
		const sticky = plugin.settings.views.page.all.sticky;
		const file_path = markdown_view.file?.path ?? "";
		const existing = mounted_page_views.get(markdown_view);

		// When both page views are disabled, remove any existing mount and bail out.
		// This avoids inserting an empty container that can block other plugins' click targets.
		if (
			!plugin.settings.views.page.trail.enabled &&
			!plugin.settings.views.page.prev_next.enabled
		) {
			remove_page_view(markdown_view);
			return;
		}

		const graph_version = plugin.graph_version;

		// Skip remount if nothing changed and the element is still in the DOM.
		// See can_reuse_page_view.
		if (
			can_reuse_page_view(existing, {
				mode,
				sticky,
				file_path,
				graph_version,
			})
		) {
			const page_views_el =
				markdown_view.containerEl.querySelector<HTMLElement>(
					".BC-page-views",
				);
			if (page_views_el?.isConnected) return;
		}

		if (existing) {
			mounted_page_views.delete(markdown_view);
			void unmount(existing.view);
		}

		// Ensure the container exists _on the current page_, leaving other pages' containers alone
		const page_views_el =
			markdown_view.containerEl.querySelector<HTMLElement>(
				".BC-page-views",
			) ??
			markdown_view.containerEl.createDiv({
				cls: "BC-page-views bc:w-full bc:mx-auto",
			});

		// Reset inline styles from any prior render. Width is handled by CSS
		// keyed on .is-readable-line-width (source and preview modes).
		page_views_el.removeAttribute("style");

		// Stickyness
		page_views_el.classList.toggle(
			"BC-page-views-sticky",
			plugin.settings.views.page.all.sticky,
		);

		// Clear out any old content
		page_views_el.empty();

		// Determines what we mount the Svelte component into. For source-unpinned we
		// wrap with an inner div so the outer can stay full-row (otherwise flex wrap
		// mis-computes and BC ends up sharing row 1 with gutters). The inner inherits
		// readable-line-width sizing via CSS keyed on Obsidian's .is-readable-line-width.
		let mount_target: HTMLElement = page_views_el;

		// Move it to the right place
		if (mode === "preview") {
			// NOTE: Embedded notes also match ".markdown-preview-view", so we anchor
			//   on ".markdown-reading-view", which doesn't exist on embedded notes.
			//   Insert *before* .markdown-preview-sizer, never inside it: Obsidian rebuilds
			//   the sizer's children with setChildrenInPlace() on every virtual-display
			//   update, which drops foreign nodes (#791). Readable-line-width centering
			//   comes from CSS keyed on .is-readable-line-width (#679).
			const sizer = markdown_view.containerEl.querySelector(
				".markdown-reading-view > .markdown-preview-view > .markdown-preview-sizer",
			);
			const view_parent = sizer?.parentElement;
			if (!sizer || !view_parent) {
				log.debug("redraw_page_views > No view_parent (mode=preview)");
				return;
			}

			view_parent.insertBefore(page_views_el, sizer);

			// Clear any stale inline margins/padding left over from a prior source-mode render.
			page_views_el.style.removeProperty("margin-left");
			page_views_el.style.removeProperty("margin-right");
			page_views_el.style.removeProperty("padding-left");

			// Source mode may have left these on .cm-scroller in older versions.
			const preview_scroller =
				markdown_view.containerEl.querySelector(".cm-scroller");
			preview_scroller?.classList.remove("bc:flex-col");
			preview_scroller?.classList.remove(
				"BC-cm-scroller-inline-page-views",
			);
		} else {
			const cm_scroller =
				markdown_view.containerEl.querySelector(".cm-scroller");
			if (!cm_scroller) {
				log.debug("redraw_page_views > No cm-scroller (mode=source)");
				return;
			}

			// Never add Tailwind `bc:flex-col` on .cm-scroller — it breaks CM6 drag-selection autoscroll (#660).
			cm_scroller.classList.remove("bc:flex-col");
			cm_scroller.classList.remove("BC-cm-scroller-inline-page-views");

			const pin_page_views = plugin.settings.views.page.all.sticky;

			if (pin_page_views) {
				// Full-width row above `.cm-editor` (not beside gutters inside the editor flex row).
				const source_view =
					markdown_view.containerEl.querySelector(
						".markdown-source-view.mod-cm6",
					) ??
					markdown_view.containerEl.querySelector(
						".markdown-source-view",
					);
				const cm_editor =
					markdown_view.containerEl.querySelector(".cm-editor");

				if (
					source_view &&
					cm_editor &&
					source_view.contains(cm_editor)
				) {
					source_view.insertBefore(page_views_el, cm_editor);
				} else {
					const host = cm_scroller.parentElement;
					if (!host) {
						log.debug(
							"redraw_page_views > No parent of cm-scroller",
						);
						return;
					}
					host.insertBefore(page_views_el, cm_scroller);
				}
			} else {
				// Inside the scroller so the trail scrolls with the note; layout class wraps a full-width row.
				// Insert as the first child so BC-page-views occupies row 1 (flex: 0 0 100%),
				// leaving gutters and content to lay out normally on row 2.
				cm_scroller.classList.add("BC-cm-scroller-inline-page-views");
				cm_scroller.insertBefore(page_views_el, cm_scroller.firstChild);

				// Inner wrapper holds the visible content; outer stays full-row so flex
				// always wraps it. Width follows Obsidian's readable-line-length via CSS.
				const inner = page_views_el.createDiv({
					cls: "BC-page-views-inner",
				});
				mount_target = inner;
			}
		}

		// Render the component into the container
		const mounted = mount(PageViewsComponent, {
			target: mount_target,
			props: { plugin, file_path },
		});
		mounted_page_views.set(markdown_view, {
			view: mounted,
			mode,
			sticky,
			file_path,
			graph_version,
		});
	});
}
