/**
 * Chain ordering for the tree view.
 *
 * A "chain" is formed by the `next`/`prev` edge fields (the same field groups
 * the Prev/Next view uses): following `next` from an earlier note to a later
 * one. Every note that takes part in a chain gets a global rank — its position
 * when walking the chain from its head. Trees use that rank to order siblings
 * that belong to the same chain; notes without a rank fall back to the regular
 * field sort.
 *
 * Everything here is pure (no WASM / Obsidian) so it is cheap to unit test.
 */

/** A directed chain link: `from` comes right before `to`. */
export type ChainLink = readonly [from: string, to: string];

const compare_paths = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

const smallest = (
	existing: string | undefined,
	next: string,
): string => (existing === undefined || next < existing ? next : existing);

/**
 * Build a `path -> rank` map for every note that takes part in a chain.
 *
 * - `next_links`: edges of the `next` field group (`[a, b]` = a's next is b).
 * - `prev_links`: edges of the `prev` field group (`[a, b]` = a's prev is b,
 *   so b comes before a).
 *
 * Rules:
 * - Chains are started from their heads (notes with no predecessor), sorted by
 *   path, so the result is deterministic. A note keeps the lowest-ranked
 *   predecessor/successor when there is a fork.
 * - Cycles and branches that no head reaches are picked up afterwards in path
 *   order, so every chain participant still gets a rank and nothing loops.
 * - Notes that are not part of any chain are absent from the map.
 */
export function build_chain_ranks(
	nodes: Iterable<string>,
	next_links: Iterable<ChainLink>,
	prev_links: Iterable<ChainLink>,
): Map<string, number> {
	const all = new Set<string>(nodes);
	const succ = new Map<string, string>();
	const pred = new Map<string, string>();

	for (const [a, b] of next_links) {
		all.add(a);
		all.add(b);
		succ.set(a, smallest(succ.get(a), b));
		pred.set(b, smallest(pred.get(b), a));
	}

	// `a`'s prev is `b` => `b`'s next is `a`.
	for (const [a, b] of prev_links) {
		all.add(a);
		all.add(b);
		succ.set(b, smallest(succ.get(b), a));
		pred.set(a, smallest(pred.get(a), b));
	}

	const ranks = new Map<string, number>();
	let next_rank = 0;

	const assign_from = (start: string) => {
		let current: string | undefined = start;
		while (current !== undefined && !ranks.has(current)) {
			ranks.set(current, next_rank++);
			current = succ.get(current);
		}
	};

	const heads = [...all]
		.filter((path) => !pred.has(path) && succ.has(path))
		.sort(compare_paths);
	for (const head of heads) assign_from(head);

	// Cycles / orphan branches not reachable from any head.
	for (const path of [...all].sort(compare_paths)) {
		if (ranks.has(path)) continue;
		if (!succ.has(path) && !pred.has(path)) continue;
		assign_from(path);
	}

	return ranks;
}

/**
 * Reorder a parent's children: chain-ranked items first (by rank, reversed
 * when `reverse` is set), unranked items after them in their original order.
 * The original order is expected to already be the field sort, so it is kept
 * as the fallback for notes that are not on a chain.
 */
export function order_by_chain<T>(
	items: readonly T[],
	rank_of: (item: T) => number | undefined,
	reverse = false,
): T[] {
	const ranked: { item: T; rank: number }[] = [];
	const unranked: T[] = [];

	for (const item of items) {
		const rank = rank_of(item);
		if (rank === undefined) unranked.push(item);
		else ranked.push({ item, rank });
	}

	if (!ranked.length) return [...items];

	ranked.sort((a, b) => (reverse ? b.rank - a.rank : a.rank - b.rank));

	return [...ranked.map(({ item }) => item), ...unranked];
}
