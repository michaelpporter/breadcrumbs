import { build_list_index, LIST_INDEX_MAX_COUNT } from "src/commands/list_index";
import { describe, expect, test, beforeEach, vi } from "vitest";
import init, {
	create_graph,
	GCEdgeData,
	GCNodeData,
} from "wasm/pkg/breadcrumbs_graph_wasm";
import fs from "node:fs/promises";

function getEdges() {
	return [
		new GCEdgeData("index.md", "1.md", "down", ""),
		new GCEdgeData("1.md", "1.1.md", "down", ""),
		new GCEdgeData("1.1.md", "1.1.1.md", "down", ""),
		new GCEdgeData("1.1.md", "1.1.2.md", "down", ""),
		new GCEdgeData("1.md", "1.2.md", "down", ""),
		new GCEdgeData("1.2.md", "1.2.1.md", "down", ""),
		new GCEdgeData("1.2.md", "1.2.2.md", "down", ""),
		new GCEdgeData("index.md", "2.md", "down", ""),
		new GCEdgeData("2.md", "2.1.md", "down", ""),
		new GCEdgeData("2.1.md", "2.1.1.md", "down", ""),
		new GCEdgeData("2.1.md", "2.1.2.md", "down", ""),
		new GCEdgeData("2.md", "2.2.md", "down", ""),
		new GCEdgeData("2.2.md", "2.2.1.md", "down", ""),
		new GCEdgeData("2.2.md", "2.2.2.md", "down", ""),
	];
}

function getNodes() {
	return [
		new GCNodeData("index.md", [], true, false, false),
		new GCNodeData("1.md", [], true, false, false),
		new GCNodeData("1.1.md", [], true, false, false),
		new GCNodeData("1.1.1.md", [], true, false, false),
		new GCNodeData("1.1.2.md", [], true, false, false),
		new GCNodeData("1.2.md", [], true, false, false),
		new GCNodeData("1.2.1.md", [], true, false, false),
		new GCNodeData("1.2.2.md", [], true, false, false),
		new GCNodeData("2.md", [], true, false, false),
		new GCNodeData("2.1.md", [], true, false, false),
		new GCNodeData("2.1.1.md", [], true, false, false),
		new GCNodeData("2.1.2.md", [], true, false, false),
		new GCNodeData("2.2.md", [], true, false, false),
		new GCNodeData("2.2.1.md", [], true, false, false),
		new GCNodeData("2.2.2.md", [], true, false, false),
	];
}

beforeEach(async () => {
	const wasmSource = await fs.readFile(
		"wasm/pkg/breadcrumbs_graph_wasm_bg.wasm",
	);
	// @ts-ignore TS2345
	const wasmModule = await WebAssembly.compile(wasmSource);
	await init(wasmModule);
});

describe("build", () => {
	test("binary-tree > defaults", () => {
		const graph = create_graph();
		graph.build_graph(getNodes(), getEdges(), []);

		const list_index = build_list_index(graph, "index.md", undefined, {
			indent: " ",
			fields: ["down"],
			show_attributes: [],
			field_group_labels: [],
			link_kind: "none",
			edge_sort_id: {
				order: 1,
				field: "basename",
			},
			show_node_options: {
				ext: false,
				alias: false,
				folder: false,
			},
		});

		expect(list_index).toBe(
			[
				"- 1",
				" - 1.1",
				"  - 1.1.1",
				"  - 1.1.2",
				" - 1.2",
				"  - 1.2.1",
				"  - 1.2.2",
				"- 2",
				" - 2.1",
				"  - 2.1.1",
				"  - 2.1.2",
				" - 2.2",
				"  - 2.2.1",
				"  - 2.2.2",
				"",
			].join("\n"),
		);
	});

	test("binary-tree > indent + show-attributes + link_kind + edge_sort_id", () => {
		const graph = create_graph();
		graph.build_graph(getNodes(), getEdges(), []);

		const list_index = build_list_index(graph, "index.md", undefined, {
			indent: ".",
			fields: ["down"],
			link_kind: "wiki",
			field_group_labels: [],
			show_attributes: ["field", "explicit"],
			edge_sort_id: {
				order: -1,
				field: "basename",
			},
			show_node_options: {
				ext: true,
				alias: false,
				folder: false,
			},
		});

		expect(list_index).toBe(
			[
				"- [[2]] (field=down explicit=true)",
				".- [[2.2]] (field=down explicit=true)",
				"..- [[2.2.2]] (field=down explicit=true)",
				"..- [[2.2.1]] (field=down explicit=true)",
				".- [[2.1]] (field=down explicit=true)",
				"..- [[2.1.2]] (field=down explicit=true)",
				"..- [[2.1.1]] (field=down explicit=true)",
				"- [[1]] (field=down explicit=true)",
				".- [[1.2]] (field=down explicit=true)",
				"..- [[1.2.2]] (field=down explicit=true)",
				"..- [[1.2.1]] (field=down explicit=true)",
				".- [[1.1]] (field=down explicit=true)",
				"..- [[1.1.2]] (field=down explicit=true)",
				"..- [[1.1.1]] (field=down explicit=true)",
				"",
			].join("\n"),
		);
	});

	test("self-loop edges are left out (#785)", () => {
		const graph = create_graph();
		graph.build_graph(
			["Hub.md", "Sibling.md", "Twin.md"].map(
				(p) => new GCNodeData(p, [], true, false, false),
			),
			[
				new GCEdgeData("Hub.md", "Sibling.md", "same", ""),
				new GCEdgeData("Hub.md", "Twin.md", "same", ""),
				new GCEdgeData("Hub.md", "Hub.md", "same", "implied"),
			],
			[],
		);

		const list_index = build_list_index(graph, "Hub.md", undefined, {
			indent: " ",
			fields: ["same"],
			show_attributes: [],
			field_group_labels: [],
			link_kind: "none",
			edge_sort_id: { order: 1, field: "basename" },
			show_node_options: { ext: false, alias: false, folder: false },
		});

		expect(list_index).toBe(["- Sibling", "- Twin", ""].join("\n"));
	});

	describe("large trees (#829)", () => {
		/** index → `parents` notes → `per_parent` notes each */
		function build_wide(parents: number, per_parent: number) {
			const nodes = [new GCNodeData("index.md", [], true, false, false)];
			const edges: GCEdgeData[] = [];
			for (let p = 0; p < parents; p++) {
				nodes.push(new GCNodeData(`${p}.md`, [], true, false, false));
				edges.push(new GCEdgeData("index.md", `${p}.md`, "down", ""));
				for (let c = 0; c < per_parent; c++) {
					const child = `${p}.${c}.md`;
					nodes.push(new GCNodeData(child, [], true, false, false));
					edges.push(new GCEdgeData(`${p}.md`, child, "down", ""));
				}
			}
			const graph = create_graph();
			graph.build_graph(nodes, edges, []);

			const on_limit = vi.fn();
			const list_index = build_list_index(
				graph,
				"index.md",
				undefined,
				{
					indent: " ",
					fields: ["down"],
					show_attributes: [],
					field_group_labels: [],
					link_kind: "none",
					edge_sort_id: { order: 1, field: "basename" },
					show_node_options: { ext: false, alias: false, folder: false },
				},
				undefined,
				on_limit,
			);
			return { on_limit, items: list_index.trimEnd().split("\n").length };
		}

		test("lists more than 1,000 notes in full", () => {
			const { items, on_limit } = build_wide(40, 100);

			expect(items).toBe(4040);
			expect(on_limit).not.toHaveBeenCalled();
		});

		test("past the limit, cuts the list short and reports it", () => {
			const { items, on_limit } = build_wide(3, 4000);

			expect(items).toBe(LIST_INDEX_MAX_COUNT);
			expect(on_limit).toHaveBeenCalledOnce();
		});
	});
});

describe("chain first", () => {
	const settings = {
		edge_field_groups: [
			{ label: "downs", fields: ["down"] },
			{ label: "nexts", fields: ["next"] },
			{ label: "prevs", fields: ["prev"] },
		],
		views: {
			page: {
				prev_next: {
					field_group_labels: { prev: ["prevs"], next: ["nexts"] },
				},
			},
		},
		explicit_edge_sources: {},
	} as unknown as Parameters<typeof build_list_index>[2];

	function make_graph() {
		const graph = create_graph();
		graph.build_graph(
			[
				new GCNodeData("index.md", [], true, false, false),
				new GCNodeData("a.md", [], true, false, false),
				new GCNodeData("b.md", [], true, false, false),
				new GCNodeData("c.md", [], true, false, false),
				new GCNodeData("d.md", [], true, false, false),
			],
			[
				new GCEdgeData("index.md", "a.md", "down", ""),
				new GCEdgeData("index.md", "b.md", "down", ""),
				new GCEdgeData("index.md", "c.md", "down", ""),
				new GCEdgeData("index.md", "d.md", "down", ""),
				// chain: c -> b -> a (d is not on a chain)
				new GCEdgeData("c.md", "b.md", "next", ""),
				new GCEdgeData("b.md", "a.md", "next", ""),
			],
			[],
		);
		return graph;
	}

	const base_options = {
		indent: " ",
		fields: ["down"],
		show_attributes: [],
		field_group_labels: ["downs"],
		link_kind: "none" as const,
		edge_sort_id: { order: 1 as const, field: "basename" as const },
		show_node_options: { ext: false, alias: false, folder: false },
	};

	test("chain notes come first, unranked notes keep field order", () => {
		const graph = make_graph();

		const list = build_list_index(graph, "index.md", settings, {
			...base_options,
			chain_first: true,
		});

		expect(list.trimEnd().split("\n")).toEqual([
			"- c",
			"- b",
			"- a",
			"- d",
		]);
	});

	test("without chain_first the field sort is unchanged", () => {
		const graph = make_graph();

		const list = build_list_index(graph, "index.md", settings, {
			...base_options,
		});

		expect(list.trimEnd().split("\n")).toEqual([
			"- a",
			"- b",
			"- c",
			"- d",
		]);
	});

	test("descending order reverses the chain part", () => {
		const graph = make_graph();

		const list = build_list_index(graph, "index.md", settings, {
			...base_options,
			chain_first: true,
			edge_sort_id: { order: -1, field: "basename" },
		});

		// Without chain_first this would be d, c, b, a; chain part reverses to a, b, c
		expect(list.trimEnd().split("\n")).toEqual([
			"- a",
			"- b",
			"- c",
			"- d",
		]);
	});
});
