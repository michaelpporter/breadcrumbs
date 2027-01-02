import { describe, test } from "vitest";
import { build_chain_ranks, order_by_chain } from "src/graph/chain_order";
import { resolve_chain_fields } from "src/graph/chain_rank";

const ranks_of = (
	nodes: string[],
	next_links: [string, string][],
	prev_links: [string, string][] = [],
) => Object.fromEntries(build_chain_ranks(nodes, next_links, prev_links));

describe("build_chain_ranks", () => {
	test("follows next links from the head (3 -> 2 -> 1)", (t) => {
		t.expect(
			ranks_of(
				["1", "2", "3"],
				[
					["3", "2"],
					["2", "1"],
				],
			),
		).toEqual({ 3: 0, 2: 1, 1: 2 });
	});

	test("treats prev links as reversed next links", (t) => {
		t.expect(
			ranks_of(
				["1", "2", "3"],
				[],
				[
					["2", "3"],
					["1", "2"],
				],
			),
		).toEqual({ 3: 0, 2: 1, 1: 2 });
	});

	test("keeps ranks global across different parents", (t) => {
		// 3 -> 2 -> 1, where 2 is under a different parent than 3
		t.expect(
			ranks_of(
				["1", "2", "3", "other"],
				[
					["3", "2"],
					["2", "1"],
				],
			),
		).toEqual({ 3: 0, 2: 1, 1: 2 });
	});

	test("orders multiple chains by their head path", (t) => {
		t.expect(
			ranks_of(
				["a", "a2", "b", "b2"],
				[
					["b", "b2"],
					["a", "a2"],
				],
			),
		).toEqual({ a: 0, a2: 1, b: 2, b2: 3 });
	});

	test("breaks cycles instead of looping forever", (t) => {
		const ranks = ranks_of(
			["a", "b", "c"],
			[
				["a", "b"],
				["b", "c"],
				["c", "a"],
			],
		);
		t.expect(Object.keys(ranks).sort()).toEqual(["a", "b", "c"]);
		t.expect(new Set(Object.values(ranks)).size).toBe(3);
	});

	test("ranks both sides of a fork", (t) => {
		const ranks = ranks_of(
			["a", "b", "c"],
			[
				["a", "b"],
				["a", "c"],
			],
		);
		t.expect(ranks.a).toBe(0);
		t.expect(ranks.b).toBe(1);
		t.expect(ranks.c).toBe(2);
	});

	test("leaves notes without prev/next unranked", (t) => {
		t.expect(
			ranks_of(
				["a", "b", "alone"],
				[["a", "b"]],
			),
		).toEqual({ a: 0, b: 1 });
	});
});

describe("order_by_chain", () => {
	const ranks = new Map([
		["3", 0],
		["2", 1],
		["1", 2],
	]);

	test("puts ranked items first in chain order, unranked keep their order", (t) => {
		const items = ["1", "x", "2", "y", "3"];
		t.expect(
			order_by_chain(items, (item) => ranks.get(item)),
		).toEqual(["3", "2", "1", "x", "y"]);
	});

	test("reverses only the ranked part", (t) => {
		const items = ["1", "x", "2", "y", "3"];
		t.expect(
			order_by_chain(items, (item) => ranks.get(item), true),
		).toEqual(["1", "2", "3", "x", "y"]);
	});

	test("returns a copy in original order when nothing is ranked", (t) => {
		const items = ["c", "a", "b"];
		t.expect(
			order_by_chain(items, () => undefined),
		).toEqual(["c", "a", "b"]);
	});
});

describe("resolve_chain_fields", () => {
	test("scans every field inside the prevs/nexts groups", (t) => {
		const groups = [
			{ label: "ups", fields: ["up"] },
			{ label: "nexts", fields: ["next", "following"] },
			{ label: "prevs", fields: ["prev", "previous"] },
		];

		t.expect(
			resolve_chain_fields(groups, { prev: ["prevs"], next: ["nexts"] }),
		).toEqual({
			prev: ["prev", "previous"],
			next: ["next", "following"],
		});
	});
});
