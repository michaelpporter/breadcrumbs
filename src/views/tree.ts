import type { WorkspaceLeaf } from "obsidian";
import { debounce, ItemView } from "obsidian";
import TreeViewComponent from "src/components/side_views/TreeView.svelte";
import { VIEW_IDS } from "src/const/views";
import { t } from "src/i18n";
import type BreadcrumbsPlugin from "src/main";
import { BCEvent } from "src/main";
import { mount, unmount } from "svelte";

export class TreeView extends ItemView {
	plugin: BreadcrumbsPlugin;
	component: ReturnType<typeof TreeViewComponent> | undefined;

	constructor(leaf: WorkspaceLeaf, plugin: BreadcrumbsPlugin) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType() {
		return VIEW_IDS.tree;
	}

	getDisplayText() {
		return t("views.tree.display");
	}

	icon = "tree-pine";

	onload(): void {
		const redraw = debounce(() => {
			// The view may have closed since the redraw was requested.
			if (!this.component) return;

			// Refresh locked views in place: a remount would lose their
			// expand/collapse state (#768).
			if (this.plugin.settings.views.side.tree.lock_view) {
				// eslint-disable-next-line @typescript-eslint/no-unsafe-call -- `refresh` is exported by the component, but the mount return type does not express it.
				this.component.refresh();
				return;
			}
			void this.onOpen();
		}, 100);
		this.registerEvent(
			this.plugin.events.on(BCEvent.REDRAW_SIDE_VIEWS, redraw),
		);
	}

	async onOpen() {
		// Not awaited, so `onClose` can't run between the unmount and mount.
		if (this.component) void unmount(this.component);

		const container = this.containerEl.children[1];
		container.empty();

		this.component = mount(TreeViewComponent, {
			target: this.contentEl,
			props: { plugin: this.plugin },
		});
	}

	async onClose() {
		if (this.component) {
			const old = this.component;
			this.component = undefined;
			await unmount(old);
		}
	}
}
