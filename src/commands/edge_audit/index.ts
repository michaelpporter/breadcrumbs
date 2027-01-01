import { Notice, normalizePath } from "obsidian";
import { t } from "src/i18n";
import { log } from "src/logger";
import type BreadcrumbsPlugin from "src/main";
import type {
	EdgeStruct,
	NodeData,
	NoteGraph,
} from "wasm/pkg/breadcrumbs_graph_wasm";
import type {EdgeAuditReport, EdgeFact, GraphFacts, NodeFact} from "./analyze";
import {
	build_edge_audit
	
	
	
	
} from "./analyze";

/**
 * Walk the live WASM graph and snapshot it to plain {@link GraphFacts}. Done
 * synchronously and up front so we never hold an {@link EdgeStruct} (which is
 * tied to the graph revision) across the later async file write.
 */
export const collect_graph_facts = (graph: NoteGraph): GraphFacts => {
	const nodes: NodeFact[] = [];
	const node_paths: string[] = [];

	graph.iterate_nodes((node: NodeData) => {
		nodes.push({ path: node.path, resolved: node.resolved });
		node_paths.push(node.path);
	});

	const edges: EdgeFact[] = [];

	for (const path of node_paths) {
		graph
			.get_outgoing_edges(path)
			.get_edges()
			.forEach((edge: EdgeStruct) => {
				// self_is_sibling self-loops would show up as dangling edges on
				// unresolved notes and block mergeable-field matches (#785).
				if (edge.is_self_loop()) return;
				edges.push({
					field: edge.edge_type,
					source: edge.source_path(graph),
					target: edge.target_path(graph),
					explicit: edge.explicit(graph),
					target_resolved: edge.target_resolved(graph),
				});
			});
	}

	return { nodes, edges };
};

/** `[[path]]`, dropping the `.md` extension for a clean wikilink. */
const link = (path: string) => `[[${path.replace(/\.md$/, "")}]]`;

const section = (heading: string, blurb: string, body: string[]) =>
	[`## ${heading}`, "", `*${blurb}*`, "", ...body].join("\n");

export const render_edge_audit_report = (
	report: EdgeAuditReport,
	generated_at: Date,
): string => {
	const {
		unused_fields,
		implied_only_fields,
		mergeable_groups,
		orphan_notes,
		dangling_edges,
	} = report;

	const p = (n: number) => String(n).padStart(2, "0");
	const stamp = `${generated_at.getFullYear()}-${p(generated_at.getMonth() + 1)}-${p(generated_at.getDate())} ${p(generated_at.getHours())}:${p(generated_at.getMinutes())}`;

	const lines: string[] = [
		t("audit.heading"),
		"",
		t("audit.generated", { stamp }),
		"",
		`| ${t("audit.table.check")} | ${t("audit.table.count")} |`,
		"| --- | --- |",
		`| ${t("audit.check.unused")} | ${unused_fields.length} |`,
		`| ${t("audit.check.implied_only")} | ${implied_only_fields.length} |`,
		`| ${t("audit.check.mergeable")} | ${mergeable_groups.length} |`,
		`| ${t("audit.check.orphans")} | ${orphan_notes.length} |`,
		`| ${t("audit.check.dangling")} | ${dangling_edges.length} |`,
		"",
		section(
			t("audit.check.unused"),
			t("audit.section.unused.blurb"),
			unused_fields.length
				? unused_fields.map((f) => `- \`${f}\``)
				: [t("audit.section.unused.empty")],
		),
		"",
		section(
			t("audit.check.implied_only"),
			t("audit.section.implied_only.blurb"),
			implied_only_fields.length
				? implied_only_fields.map((f) => `- \`${f}\``)
				: [t("audit.section.implied_only.empty")],
		),
		"",
		section(
			t("audit.check.mergeable"),
			t("audit.section.mergeable.blurb"),
			mergeable_groups.length
				? mergeable_groups.map((g) =>
						t("audit.section.mergeable.item", {
							fields: g.fields
								.map((f) => `\`${f}\``)
								.join(", "),
							count: g.edge_count,
							s: g.edge_count === 1 ? "" : "s",
						}),
					)
				: [t("audit.section.mergeable.empty")],
		),
		"",
		section(
			t("audit.check.orphans"),
			t("audit.section.orphans.blurb"),
			orphan_notes.length
				? orphan_notes.map((p) => `- ${link(p)}`)
				: [t("audit.section.orphans.empty")],
		),
		"",
		section(
			t("audit.check.dangling"),
			t("audit.section.dangling.blurb"),
			dangling_edges.length
				? dangling_edges.map(
						(e) =>
							`- ${link(e.source)} —\`${e.field}\`→ ${link(e.target)}`,
					)
				: [t("audit.section.dangling.empty")],
		),
		"",
	];

	return lines.join("\n");
};

export const generate_edge_audit_report = async (plugin: BreadcrumbsPlugin) => {
	const report_path = normalizePath(
		plugin.settings.commands.edge_audit.report_path ||
			"Breadcrumbs Edge Audit.md",
	);

	const facts = collect_graph_facts(plugin.graph);

	const report = build_edge_audit(facts, {
		field_labels: plugin.settings.edge_fields.map((f) => f.label),
		// User-configured ignores, plus the report note itself.
		ignore_paths: [
			...plugin.settings.commands.edge_audit.ignore_paths,
			report_path,
		],
	});

	const content = render_edge_audit_report(report, new Date());

	try {
		const existing = plugin.app.vault.getFileByPath(report_path);
		const file = existing
			? (await plugin.app.vault.modify(existing, content), existing)
			: await plugin.app.vault.create(report_path, content);

		await plugin.app.workspace.getLeaf(false).openFile(file);

		new Notice(t("notices.edge_audit_written", { path: report_path }));
	} catch (error) {
		log.error("generate-edge-audit-report >", error);
		new Notice(
			t("notices.edge_audit_failed", {
				path: report_path,
				error: error instanceof Error ? error.message : error,
			}),
		);
	}
};
