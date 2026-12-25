/**
 * Own the lifecycle of a derived WASM object: re-create it when `create`'s
 * reactive inputs change, free the superseded one, and free the last on unmount.
 *
 * Replaces the hand-written
 *   `$effect(() => { const o = value; return () => o.free(); })`
 * that was copy-pasted across the views for `node_stringify_options`, the
 * traversal result, etc. Read the live value via `.current`.
 *
 * Call once at component init:
 *   const tree = useOwned(() => traverse(plugin.graph, { entry, … }));
 *   // template: tree.current
 */
export function useOwned<T extends { free: () => void }>(create: () => T): {
	readonly current: T;
};
export function useOwned<T extends { free: () => void }>(
	create: () => T | undefined,
): { readonly current: T | undefined };
export function useOwned<T extends { free: () => void }>(
	create: () => T | undefined,
): { readonly current: T | undefined } {
	// Every value not freed yet. Usually one, but a value can be replaced before
	// the effect below ever sees it.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity -- Bookkeeping only. Reading it must not make the derived or effects re-run.
	const unfreed = new Set<T>();
	const free_all_except = (keep: T | undefined) => {
		for (const value of unfreed) {
			if (value === keep) continue;
			unfreed.delete(value);
			value.free();
		}
	};

	const value = $derived.by(() => {
		const created = create();
		if (created) unfreed.add(created);
		return created;
	});

	// Free the superseded values once the current one is in use.
	$effect(() => free_all_except(value));
	// Free the last one on unmount.
	$effect(() => () => free_all_except(undefined));

	return {
		get current() {
			return value;
		},
	};
}
