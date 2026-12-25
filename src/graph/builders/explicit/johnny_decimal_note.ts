import { normalizePath } from "obsidian";
import type {
	EdgeBuilderResults,
	ExplicitEdgeBuilder,
} from "src/interfaces/graph";
import type BreadcrumbsPlugin from "src/main";
import { implied_pair_close_field } from "src/utils/implied_pair_close_field";
import { Paths } from "src/utils/paths";
import { succ } from "src/utils/result";
import { ensure_not_ends_with } from "src/utils/strings";
import { GCEdgeData, GCNodeData } from "wasm/pkg/breadcrumbs_graph_wasm";
import { read_edge_field } from "./read_edge_field";

/**
 * Decimals of the parent note, or `null` if this note has no parent.
 *
 * - Items/sub-items split on the delimiter: `"11.01"` → `"11"`.
 * - Categories floor to their area: `"11"` → `"10"`, `"21"` → `"20"`.
 * - Areas (`"10"`, `"20"`, …) have no parent → `null`.
 */
const johnny_decimal_parent = (
	decimals: string,
	delimiter: string,
): string | null => {
	if (decimals.includes(delimiter)) {
		const parent = decimals.split(delimiter).slice(0, -1).join(delimiter);
		return parent === "" ? null : parent;
	}

	const num = parseInt(decimals, 10);
	if (isNaN(num)) return null;

	const parent_num = Math.floor(num / 10) * 10;
	if (parent_num === num) return null; // already an area (10, 20, …)

	return String(parent_num).padStart(decimals.length, "0");
};

const get_johnny_decimal_note_info = (
	plugin: BreadcrumbsPlugin,
	metadata: Record<string, unknown> | undefined,
	path: string,
) => {
	// NOTE: Don't return early on missing metadata. Johnny.Decimal notes can be
	//   valid without any frontmatter — read_edge_field's optional chaining lets
	//   them resolve via the default_field.
	const field_res = read_edge_field(
		plugin,
		"johnny_decimal_note",
		metadata,
		path,
	);
	if (!field_res.ok) return field_res;

	return succ({ field: field_res.data });
};

/** Take in the info of a johnny_decimal note.
 * Get the field info from the note or default settings
 * Add the directed edge to the target
 */
const handle_johnny_decimal_note = (
	plugin: BreadcrumbsPlugin,
	results: EdgeBuilderResults,
	source_note: JohnnyDecimalNote,
	notes_by_decimals: Map<string, JohnnyDecimalNote>,
) => {
	const johnny_decimal_note_info = get_johnny_decimal_note_info(
		plugin,
		source_note.metadata,
		source_note.path,
	);
	if (!johnny_decimal_note_info.ok) {
		if (johnny_decimal_note_info.error) {
			results.errors.push(johnny_decimal_note_info.error);
		}
		return;
	}

	const { delimiter } =
		plugin.settings.explicit_edge_sources.johnny_decimal_note;

	// Go one note up
	const target_decimals = johnny_decimal_parent(
		source_note.decimals,
		delimiter,
	);
	if (!target_decimals) return;

	const target_note = notes_by_decimals.get(target_decimals);
	// I thought a while about building the unresolved path in this case.
	// But I don't know what the _rest_ of the basename would be. It's not just the decimals
	if (!target_note) return;

	// target_path is now a full path, so we can check for it directly, instead of getFirstLinkpathDest
	const target_file = plugin.app.vault.getFileByPath(
		normalizePath(target_note.path),
	);

	// NOTE: I don't think this can ever happen... if target_note, then target_file must exist
	if (!target_file) {
		results.nodes.push(
			new GCNodeData(target_note.path, [], false, false, false),
		);
	}

	const { field } = johnny_decimal_note_info.data;

	results.edges.push(
		new GCEdgeData(
			source_note.path,
			target_note.path,
			field,
			"johnny_decimal_note",
		),
	);

	const return_field = implied_pair_close_field(plugin.settings, field);
	if (return_field) {
		results.edges.push(
			new GCEdgeData(
				target_note.path,
				source_note.path,
				return_field,
				"johnny_decimal_note",
			),
		);
	}
};

interface JohnnyDecimalNote {
	path: string;
	basename: string;
	decimals: string;
	metadata?: Record<string, unknown>;
}

/**
 * **johnny_decimal_note** — numeric prefix hierarchy builder.
 *
 * Treats numeric-prefixed basenames as a Johnny.Decimal hierarchy:
 * `01.02 Title` is a child of the `01` area note. An `up` edge is added from
 * child → parent; if an implied transitive rule defines a close_field
 * (typically `down`), a reverse `down` edge is also added.
 *
 * Per-note override via `BC-johnny-decimal-note-field`; falls back to
 * `settings.explicit_edge_sources.johnny_decimal_note.default_field`.
 */
export const _add_explicit_edges_johnny_decimal_note: ExplicitEdgeBuilder = (
	plugin,
	all_files,
) => {
	const results: EdgeBuilderResults = { nodes: [], edges: [], errors: [] };

	if (!plugin.settings.explicit_edge_sources.johnny_decimal_note.enabled) {
		return results;
	}

	const { delimiter } =
		plugin.settings.explicit_edge_sources.johnny_decimal_note;

	// This regex is actually less strict than the real Johnny.Decimal system
	// Match a delimiter-separated list of chars and nums, followed by a space or the delimiter at the end
	const regex = new RegExp(`^([\\w\\d\\${delimiter}]+)(\\s|\\${delimiter}$)`);

	const johnny_decimal_notes: JohnnyDecimalNote[] = [];

	all_files.obsidian?.forEach(({ file, cache }) => {
		const basename = Paths.basename(file.path);

		const decimals = basename.match(regex)?.[1];
		if (!decimals) return;

		johnny_decimal_notes.push({
			basename,
			path: file.path,
			metadata: cache?.frontmatter,
			decimals: ensure_not_ends_with(decimals, delimiter),
		});
	});

	// First note wins when several share the same decimals
	const notes_by_decimals = new Map<string, JohnnyDecimalNote>();
	for (const note of johnny_decimal_notes) {
		if (!notes_by_decimals.has(note.decimals)) {
			notes_by_decimals.set(note.decimals, note);
		}
	}

	johnny_decimal_notes.forEach((note) => {
		handle_johnny_decimal_note(plugin, results, note, notes_by_decimals);
	});

	const sibling_field =
		plugin.settings.explicit_edge_sources.johnny_decimal_note
			.default_sibling_field;
	if (sibling_field && johnny_decimal_notes.length > 1) {
		// Group notes by parent decimal prefix — notes sharing the same parent are siblings
		const by_parent = new Map<string, JohnnyDecimalNote[]>();
		for (const note of johnny_decimal_notes) {
			const parent_decimals = johnny_decimal_parent(
				note.decimals,
				delimiter,
			);
			if (!parent_decimals) continue;
			const list = by_parent.get(parent_decimals) ?? [];
			list.push(note);
			by_parent.set(parent_decimals, list);
		}

		for (const siblings of by_parent.values()) {
			if (siblings.length < 2) continue;
			for (let i = 0; i < siblings.length; i++) {
				for (let j = i + 1; j < siblings.length; j++) {
					results.edges.push(
						new GCEdgeData(
							siblings[i].path,
							siblings[j].path,
							sibling_field,
							"johnny_decimal_note",
						),
					);
				}
			}
		}
	}

	return results;
};
