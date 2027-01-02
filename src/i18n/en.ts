export const en = {
	// ---------------------------------------------------------------- common
	"common.save": "Save",
	"common.cancel": "Cancel",
	"common.none": "None",
	"common.all": "All",
	"common.remove": "Remove",
	"common.submit": "Submit",
	"common.on": "on",
	"common.off": "off",

	// -------------------------------------------------------------- language
	"language.auto": "Follow Obsidian",
	"language.zh": "简体中文",
	"language.en": "English",

	// ------------------------------------------------------- settings: general
	"settings.general.name": "General",
	"settings.general.desc": "Plugin-wide options",
	"settings.general.language.name": "Interface language",
	"settings.general.language.desc":
		"Language of Breadcrumbs settings, menus and messages. Command names and view titles update after reloading the plugin.",
	"settings.general.language.reload":
		"Language changed. Reopen settings, and reload the plugin for command names to update.",

	// ---------------------------------------------------------- settings: tab
	"settings.tab.page.edge_fields.name": "Edge fields",
	"settings.tab.page.edge_fields.desc":
		"Define the named relationships edges can use, like up and down",
	"settings.tab.page.excluded_folders.name": "Excluded folders",
	"settings.tab.page.excluded_folders.desc":
		"Skip notes in chosen folders when generating edges",
	"settings.tab.group.implied": "Implied relations",
	"settings.tab.page.transitive.name": "Transitive",
	"settings.tab.page.transitive.desc":
		"Derive new edges from chains of existing ones (e.g. the up of an up is an up)",
	"settings.tab.group.edge_sources": "Edge sources",
	"settings.tab.page.tag_notes.name": "Tag notes",
	"settings.tab.page.tag_notes.desc":
		"Treat notes that share a tag as children of a parent note",
	"settings.tab.page.list_notes.name": "List notes",
	"settings.tab.page.list_notes.desc":
		"Turn markdown list items in a note into child edges",
	"settings.tab.page.dendron_notes.name": "Dendron notes",
	"settings.tab.page.dendron_notes.desc":
		"Build hierarchy from dot-separated note names (e.g. parent.child)",
	"settings.tab.page.johnny_decimal_notes.name": "Johnny.Decimal notes",
	"settings.tab.page.johnny_decimal_notes.desc":
		"Build hierarchy from numeric name prefixes (e.g. 01.02 title)",
	"settings.tab.page.date_notes.name": "Date notes",
	"settings.tab.page.date_notes.desc":
		"Link sequential daily and periodic notes by date",
	"settings.tab.page.dataview_notes.name": "Dataview notes",
	"settings.tab.page.dataview_notes.desc":
		"Treat the results of a Dataview query as children of a note (requires Dataview)",
	"settings.tab.page.regex_notes.name": "Regex notes",
	"settings.tab.page.regex_notes.desc":
		"Build edges from a regex match on note names",
	"settings.tab.page.traverse_notes.name": "Traverse notes",
	"settings.tab.page.traverse_notes.desc":
		"Build edges by following links outward from a note",
	"settings.tab.group.views": "Views",
	"settings.tab.page.page.name": "Page",
	"settings.tab.page.page.desc":
		"Trail and previous/next bars shown inside the note",
	"settings.tab.heading.general": "General",
	"settings.tab.heading.trail": "Trail",
	"settings.tab.heading.prev_next": "Previous/next",
	"settings.tab.page.matrix.name": "Matrix",
	"settings.tab.page.matrix.desc":
		"Side panel grouping a note's edges by field",
	"settings.tab.page.tree.name": "Tree",
	"settings.tab.page.tree.desc":
		"Side panel showing a recursive tree from the active note",
	"settings.tab.page.codeblocks.name": "Codeblocks",
	"settings.tab.page.codeblocks.desc":
		"Defaults for breadcrumbs codeblocks rendered in notes",
	"settings.tab.group.commands": "Commands",
	"settings.tab.page.rebuild_graph.name": "Rebuild graph",
	"settings.tab.page.rebuild_graph.desc":
		"When and how the graph is rebuilt",
	"settings.tab.page.list_index.name": "List index",
	"settings.tab.page.list_index.desc":
		"Generate a nested list of the hierarchy from a note",
	"settings.tab.page.freeze.name": "Freeze implied edges",
	"settings.tab.page.freeze.desc":
		"Write implied edges into notes as explicit links",
	"settings.tab.page.thread.name": "Thread",
	"settings.tab.page.thread.desc": "Create a new note along an edge field",
	"settings.tab.page.create_canvas.name": "Create canvas",
	"settings.tab.page.create_canvas.desc":
		"Export a note's neighbourhood to a JSON Canvas",
	"settings.tab.page.edge_audit.name": "Edge audit",
	"settings.tab.page.edge_audit.desc":
		"Generate a read-only report of unused, mergeable, and orphaned edges",
	"settings.tab.group.suggestors": "Suggestors",
	"settings.tab.page.edge_field_suggestor.name": "Edge field suggestor",
	"settings.tab.page.edge_field_suggestor.desc":
		"Suggest edge fields as you type in the editor",
	"settings.tab.group.debug": "Debug",
	"settings.tab.debug_level.name": "Debug level",
	"settings.tab.debug_level.desc": "Set the level of debug logging",

	// --------------------------------------------------- settings: edge fields
	"settings.edge_fields.notice.empty": "Field label cannot be empty.",
	"settings.edge_fields.notice.unique": "Field label must be unique.",
	"settings.edge_fields.no_groups": "No groups available",
	"settings.edge_fields.remove_from_group": "Remove from Group",
	"settings.edge_fields.remove_field": "Remove Field",
	"settings.edge_fields.remove_group": "Remove Group",
	"settings.edge_fields.dirty": "Changes not applied to the graph yet",
	"settings.edge_fields.fields": "Fields",
	"settings.edge_fields.filter_fields": "Filter Fields by Name",
	"settings.edge_fields.filter_groups": "Filter Groups by Name",
	"settings.edge_fields.clear_filter": "Clear Filter",
	"settings.edge_fields.jump_to_bottom": "Jump to bottom",
	"settings.edge_fields.field_label": "Field Label",
	"settings.edge_fields.remove_field_title": "Remove field",
	"settings.edge_fields.move_up": "Move up",
	"settings.edge_fields.move_down": "Move down",
	"settings.edge_fields.arrow_title": "Mermaid arrow shape for this field",
	"settings.edge_fields.default_arrow": "Default arrow",
	"settings.edge_fields.hide_title":
		"Hide this field from the Matrix and Tree side views",
	"settings.edge_fields.hide_in_side_views": "Hide in side views",
	"settings.edge_fields.tag_group_title":
		"Jump to group. Right click to remove.",
	"settings.edge_fields.add_to_group": "Add to group",
	"settings.edge_fields.new_edge_field": "New Edge Field",
	"settings.edge_fields.groups": "Groups",
	"settings.edge_fields.group_label": "Group Label",
	"settings.edge_fields.tag_field_title":
		"Jump to field. Right click for more actions.",
	"settings.edge_fields.no_fields": "<none>",
	"settings.edge_fields.add_field": "Add Field",
	"settings.edge_fields.new_group": "New Group",

	// ------------------------------------------------ settings: transitive rules
	"settings.transitive.intro":
		"Transitive implied relations represent chains of your Breadcrumbs fields that collapse into a single field. For example, if you have the fields: \"spouse\", \"sibling\", and \"sibling-in-law\", you can add the transitive chain ",
	"settings.transitive.example_note":
		". In other words, your spouse's sibling is your sibling-in-law.",
	"settings.transitive.notice.closing_empty":
		"Closing field cannot be empty.",
	"settings.transitive.notice.no_rules": "No rules to parse.",
	"settings.transitive.notice.bulk_syntax":
		"Some rules could not be parsed. Ensure you're using the correct syntax of `[field-one, field-two] -> close-field`, with each rule of a new line.",
	"settings.transitive.notice.bulk_logs":
		"Some rules could not be parsed. Check the logs for more information.",
	"settings.transitive.notice.bulk_added": "Bulk added {count} rules ✅",
	"settings.transitive.filter_rules": "Filter Rules by Name",
	"settings.transitive.copy_rule": "Copy Transitive Implied Relation",
	"settings.transitive.copy_name": "{name} (copy)",
	"settings.transitive.delete_rule": "Delete Transitive Implied Relation",
	"settings.transitive.edge_chain": "Edge Chain:",
	"settings.transitive.no_fields": "No fields in the chain.",
	"settings.transitive.closing_field": "Closing Field: ",
	"settings.transitive.close_reversed": "Close Reversed: ",
	"settings.transitive.rounds": "Rounds: ",
	"settings.transitive.name": "Name (optional):",
	"settings.transitive.rule_name": "Rule Name",
	"settings.transitive.reset_name": "Reset Name",
	"settings.transitive.add_rule": "Add New Transitive Implied Relation",
	"settings.transitive.bulk_title": "Bulk Add Rules (Advanced)",
	"settings.transitive.bulk_intro":
		"Quickly add multiple rules using the shorthand syntax: ",
	"settings.transitive.bulk_outro": ". Each rule should be on a new line.",
	"settings.transitive.bulk_add": "Bulk Add",
	"settings.transitive.self_is_sibling": "Self is sibling",
	"settings.transitive.self_is_sibling_desc":
		"Notes with any outgoing edge of these fields get an implied self-loop — they appear in their own sibling list.",
	"settings.transitive.right_click_remove": "Right click to remove",
	"settings.transitive.right_click_actions": "Right click for more actions.",

	// -------------------------------------------- settings: shared item names
	"settings.item.edge_sort.name": "Edge Sort",
	"settings.item.edge_sort.desc":
		"Select the sorting method for the edges in the graph.",
	"settings.item.field_groups.name": "Field Groups",
	"settings.item.field_groups.desc":
		"Select the field groups to use for this traversal.",
	"settings.item.custom_field_order.name": "Custom Field Order",
	"settings.item.custom_field_order.desc":
		"Use defined edge fields, then reorder with arrows or drag-and-drop.",
	"settings.item.custom_field_order.move_up": "Move {label} up",
	"settings.item.custom_field_order.move_down": "Move {label} down",
	"settings.item.show_attributes.name": "Show Attributes",
	"settings.item.show_attributes.desc": "Select the edge attributes to show.",

	// ---------------------------------------------- settings: show node options
	"settings.show_node.name": "Note display options",
	"settings.show_node.desc": "How to display note links",
	"settings.show_node.folder": "Folder",
	"settings.show_node.folder_tooltip": "Folder path",
	"settings.show_node.ext": "Extension",
	"settings.show_node.ext_tooltip": "File extension",
	"settings.show_node.alias": "Alias",
	"settings.show_node.alias_tooltip": "Alias (first alias, if available)",

	// ---------------------------------------------------- settings: tree view
	"settings.tree.collapse.name": "Collapse",
	"settings.tree.collapse.desc": "Collapse the tree by default",
	"settings.tree.find_root.name": "Find root",
	"settings.tree.find_root.desc":
		"Walk up the hierarchy to find the root note, then display the tree from there. When off, the tree starts from the current file.",
	"settings.tree.find_root_groups.name": "Find root field groups",
	"settings.tree.find_root_groups.desc":
		"Which edge-type groups to follow when walking up to the root. Typically 'ups'.",
	"settings.tree.default_depth.name": "Default depth",
	"settings.tree.default_depth.desc": "Default depth of the tree view",
	"settings.tree.field_groups.name": "Field groups",
	"settings.tree.field_groups.desc":
		"Which edge-type groups this view follows. Include downs so the tree can traverse down (parent → child), including Dendron hubs to their children. With only ups, only up (child → parent) edges are used.",
	"settings.tree.merge_fields.name": "Merge fields",
	"settings.tree.merge_fields.desc":
		"Merge fields in the traversal, instead of keeping their paths separate",
	"settings.tree.lock_view.name": "Lock view",
	"settings.tree.lock_view.desc": "Lock the tree view to the current file",
	"settings.tree.lock_path.name": "Lock path",
	"settings.tree.lock_path.desc":
		"Path to lock the tree view to (overrides current file)",

	// -------------------------------------------------- settings: matrix view
	"settings.matrix.collapse.name": "Collapse",
	"settings.matrix.collapse.desc": "Collapse the matrix by default",
	"settings.matrix.custom_sort.name": "Custom field sorting",
	"settings.matrix.custom_sort.desc":
		"Sort matrix edge fields by a custom label order.",
	"settings.matrix.lock_view.name": "Lock view",
	"settings.matrix.lock_view.desc": "Lock the matrix view to the current file",
	"settings.matrix.lock_path.name": "Lock path",
	"settings.matrix.lock_path.desc":
		"Path to lock the matrix view to (overrides current file)",

	// ---------------------------------------------------- settings: page views
	"settings.page.sticky.name": "Sticky",
	"settings.page.sticky.desc":
		"Keep the page views pinned to the top of the note as you scroll",

	// --------------------------------------------------------- settings: trail
	"settings.trail.enable.name": "Enable trail view",
	"settings.trail.enable.desc": "Show the trail view at the top of the page",
	"settings.trail.format.name": "Format",
	"settings.trail.format.desc": "Format of the trail view",
	"settings.trail.format.grid": "Grid",
	"settings.trail.format.path": "Path",
	"settings.trail.selection.name": "Path selection",
	"settings.trail.selection.desc":
		"How to select the path(s) to display in the trail view",
	"settings.trail.selection.all": "All",
	"settings.trail.selection.shortest": "Shortest",
	"settings.trail.selection.longest": "Longest",
	"settings.trail.default_depth.name": "Default depth",
	"settings.trail.default_depth.desc": "Default depth of the trail view",
	"settings.trail.merge_fields.name": "Merge fields",
	"settings.trail.merge_fields.desc":
		"Merge fields in the traversal, instead of keeping their paths separate",
	"settings.trail.show_controls.name": "Show controls",
	"settings.trail.show_controls.desc":
		"Show controls to change the depth/format/path-selection of the trail view",
	"settings.trail.no_path_message.name": "No path message",
	"settings.trail.no_path_message.desc":
		"Message to display when there is no path to display. Leave blank to hide the trail view when there is no path.",

	// --------------------------------------------------- settings: prev / next
	"settings.prev_next.enable.name": "Enable previous/next view",
	"settings.prev_next.enable.desc":
		"Show the previous/next view at the top of the page",
	"settings.prev_next.left.name": "Field groups for left",
	"settings.prev_next.left.desc":
		"Select the field groups to show in the left side of this view",
	"settings.prev_next.right.name": "Field groups for right",
	"settings.prev_next.right.desc":
		"Select the field groups to show in the right side of this view",
	"settings.prev_next.period_rows.heading": "Period rows",
	"settings.prev_next.period_rows.desc":
		"Show a {period} period row in the Previous/Next view",

	"period.week": "Week",
	"period.month": "Month",
	"period.quarter": "Quarter",
	"period.year": "Year",

	// ---------------------------------------------------- settings: rebuild graph
	"settings.rebuild.notify.name": "Notify on refresh",
	"settings.rebuild.notify.desc":
		"Show a notification when the graph is rebuilt",
	"settings.rebuild.cache.name": "Cache inline fields",
	"settings.rebuild.cache.desc":
		"Remember the inline fields (field:: [[link]]) found in each note, so rebuilds only re-read notes that changed. Speeds up startup on large vaults, especially on mobile. Stored in the plugin folder as inline-field-cache.json; if your vault is in git, add that file to .gitignore.",
	"settings.rebuild.triggers.name": "Triggers",
	"settings.rebuild.triggers.desc": "When to rebuild the graph",
	"settings.rebuild.triggers.note_save": "On note save",
	"settings.rebuild.triggers.layout_change": "On layout change",

	// ----------------------------------------------------- settings: list index
	"settings.list_index.link_kind.name": "Link kind",
	"settings.list_index.link_kind.desc": "Format to use for links",
	"settings.list_index.link_kind.none": "None",
	"settings.list_index.link_kind.wiki": "Wiki link",
	"settings.list_index.link_kind.markdown": "Markdown link",
	"settings.list_index.indent.name": "Indent",
	"settings.list_index.indent.desc": "Indentation to use for each level",

	// -------------------------------------------------------- settings: freeze
	"settings.freeze.destination.name": "Destination",
	"settings.freeze.destination.desc": "Where to write the frozen edges to",
	"settings.freeze.included.name": "Included field groups",
	"settings.freeze.included.desc":
		"Field groups to include when freezing edges.",
	"settings.freeze.use_alias.name": "Use alias",
	"settings.freeze.use_alias.desc":
		"Freeze implied edges using the first alias of the target node.",
	"destination.frontmatter": "Frontmatter",
	"destination.dataview_inline": "Dataview inline field",
	"destination.none": "None",

	// -------------------------------------------------------- settings: thread
	"settings.thread.destination.name": "Destination",
	"settings.thread.destination.desc": "Where to write the new edge to",
	"settings.thread.target_path.name": "Target path template",
	"settings.thread.target_path.desc":
		"The template to use for the target path. You don't need to add the .md extension.",

	// ------------------------------------------------- settings: create canvas
	"settings.canvas.depth.name": "Depth",
	"settings.canvas.depth.desc":
		"How many edges to follow out from the active note",
	"settings.canvas.direction.name": "Direction",
	"settings.canvas.direction.desc": "How depth is laid out on the canvas",
	"settings.canvas.direction.lr": "Left → right",
	"settings.canvas.direction.tb": "Top → bottom",
	"settings.canvas.semantic.name": "Semantic edge anchors",
	"settings.canvas.semantic.desc":
		"Anchor edges by field group (ups top, downs bottom, nexts right, prevs/sames left) instead of by direction. Best when you rearrange the cards by hand. Uses the default ups/downs/sames/nexts/prevs groups; other fields keep the direction default.",
	"settings.canvas.target_path.name": "Target path template",
	"settings.canvas.target_path.desc":
		"Where to write the canvas. You don't need to add the .canvas extension.",

	// ---------------------------------------------------- settings: edge audit
	"settings.edge_audit.report_path.name": "Report file path",
	"settings.edge_audit.report_path.desc":
		"Where the edge audit report is written, relative to the vault root. Re-running the command overwrites this file.",
	"settings.edge_audit.ignore_paths.name": "Ignore paths",
	"settings.edge_audit.ignore_paths.desc":
		"Notes inside these paths are left out of the audit report (orphans, dangling edges, and field checks). One folder path per line. A note is ignored if its path equals, or is inside, a listed path. This is report-only — graph edges are unaffected.",

	// ---------------------------------------------------- settings: suggestor
	"settings.suggestor.enabled.name": "Enabled",
	"settings.suggestor.enabled.desc":
		"Whether to enable the edge field suggestor",
	"settings.suggestor.enabled.notice":
		"Please restart Obsidian for the changes to take effect",
	"settings.suggestor.trigger.name": "Trigger string",
	"settings.suggestor.trigger.desc":
		"The string that triggers the suggestor (when entered at the start of a line)",
	"settings.suggestor.trigger.notice": "Trigger string cannot be empty",

	// ------------------------------------------------- settings: edge sources
	"settings.common.enabled.name": "Enabled",
	"settings.common.default_field.name": "Default field",
	"settings.common.default_sibling_field.name": "Default sibling field",
	"settings.common.default_sibling_field.desc":
		"Field to use for sibling edges between notes at the same level in the hierarchy. Leave empty to disable.",
	"settings.common.delimiter_empty": "Delimiter cannot be empty",
	"settings.tag_note.default_field.desc":
		"Field to use if the BC-tag-note-field is not specified",
	"settings.tag_note.default_sibling_field.desc":
		"Field to use for sibling edges between notes sharing the same tag. Leave empty to disable. Can be overridden per note with BC-tag-note-sibling-field.",
	"settings.list_note.default_neighbour_field.name":
		"Default neighbour field",
	"settings.list_note.default_neighbour_field.desc":
		"Field to use to join neighbouring list items.",
	"settings.dendron.enabled.desc":
		"Look for dendron notes to use as edge sources",
	"settings.dendron.delimiter.name": "Delimiter",
	"settings.dendron.delimiter.desc":
		"Character that splits the note basename into a Dendron-style hierarchy (for example - in git-pull vs . in git.pull). It must match what you actually use in filenames; the wrong delimiter means no Dendron edges are built.",
	"settings.dendron.default_field.desc":
		"Field to use if the BC-dendron-note-field is not specified",
	"settings.dendron.display_trimmed.name": "Display trimmed",
	"settings.dendron.display_trimmed.desc":
		"Display Dendron note names as the right-most split of the delimiter. e.g. `a.b.c` -> `c`",
	"settings.johnny_decimal.enabled.desc":
		"Look for Johnny.Decimal notes to use as edge sources",
	"settings.johnny_decimal.delimiter.name": "Delimiter",
	"settings.johnny_decimal.delimiter.desc":
		"Delimiter to use to split the note name",
	"settings.johnny_decimal.default_field.desc":
		"Field to use to point to next note in the Johnny.Decimal system",
	"settings.date.enabled.desc": "Look for date notes to use as edge sources",
	"settings.date.quick_setup.name": "Quick setup",
	"settings.date.quick_setup.desc":
		"Enable date notes with period hierarchy and transitive rules",
	"settings.date.quick_setup.button": "Set up...",
	"settings.date.default_field.desc":
		"Field used to join date notes together. Breadcrumbs takes the current note's date, adds one day, and joins the two notes with this field.",
	"settings.date.date_format.name": "Date format",
	"settings.date.date_format.link": "Luxon date format",
	"settings.date.date_format.link_suffix": " to use",
	"settings.date.date_format.notice": "Date format cannot be empty",
	"settings.date.stretch.name": "Stretch to existing",
	"settings.date.stretch.desc":
		"If there is a gap from one day to another, should the next note be the unresolved one in one day or should it 'stretch' to the next resolved (existing) note?",
	"settings.date.week_start.name": "Week starts on",
	"settings.date.week_start.desc":
		"Monday uses ISO week numbering. Sunday shifts Sundays into the following week to match US-style week files.",
	"settings.date.week_start.monday": "Monday (ISO)",
	"settings.date.week_start.sunday": "Sunday (US)",
	"settings.date.period_notes.heading": "Period notes",
	"settings.date.period.enabled.desc":
		"Look for {period} notes to build period hierarchy edges",
	"settings.date.period.date_format.desc_suffix":
		" matching the note filename. Default: ",
	"settings.date.period.folder.name": "Folder",
	"settings.date.period.folder.desc":
		"Vault folder containing {period} notes. Leave empty to match anywhere.",
	"settings.date.period.next_field.name": "Next field",
	"settings.date.period.next_field.desc":
		"Edge field for sequential next/prev edges between {period} notes",
	"settings.date.period.up_field.name": "Up field",
	"settings.date.period.up_field.desc":
		"Edge field for child-note → {period}-note containment edges",
	"settings.dataview.default_field.desc":
		"Field to use when BC-dataview-note-field is not specified. A note becomes a Dataview note via BC-dataview-note-query (requires the Dataview plugin).",
	"settings.regex.default_field.desc":
		"Field to use if the BC-regex-note-field is not specified",
	"settings.traverse.desc":
		'Add "{meta}: <field>" to a note\'s frontmatter to make it a traversal root. Breadcrumbs walks outward along that note\'s resolved links, adding one edge per hop using the chosen field.',
	"settings.exclude_folders.name": "Excluded folders",
	"settings.exclude_folders.desc":
		"Notes inside these folders are skipped when generating edges. One folder path per line. A note is excluded if its path equals, or is inside, a listed folder.",

	// -------------------------------------------------------------- edge names
	"edge_attribute.field": "field",
	"edge_attribute.explicit": "explicit",
	"edge_attribute.source": "source",
	"edge_attribute.implied_kind": "implied kind",
	"edge_attribute.round": "round",
	"edge_sort.order": "Order: {order}",
	"edge_sort.order.asc": "asc",
	"edge_sort.order.desc": "desc",
	"edge_sort.field": "Field: {field}",
	"edge_sort.basename": "basename",
	"edge_sort.basename_natural": "basename (natural)",
	"edge_sort.path": "path",
	"edge_sort.path_natural": "path (natural)",
	"edge_sort.field_label": "field",
	"edge_sort.explicit_label": "explicit",

	// ------------------------------------------------------------- components
	"components.buttons.expand": "Expand",
	"components.buttons.collapse": "Collapse",
	"components.buttons.copy": "Copy to Clipboard",
	"components.buttons.copied": "Copied!",
	"components.buttons.show_tree_from_root": "Show Tree From Root",
	"components.buttons.show_tree_from_active": "Show Tree From Active Note",
	"components.buttons.locked_view": "Locked View",
	"components.buttons.dynamic_view": "Dynamic View",
	"components.buttons.separate_fields": "Separate Fields",
	"components.buttons.merge_fields": "Merge Fields",
	"components.buttons.rebuild_graph": "Rebuild Graph",
	"components.buttons.hide_search": "Hide search",
	"components.buttons.search": "Search",
	"components.selectors.change_sort": "Change sort field/order",
	"components.selectors.choose_groups": "Choose edge field groups",
	"components.selectors.change_attributes": "Change which edge attributes show",
	"components.selectors.select_field": "Select Field",
	"components.tree_view.decrease_depth": "Decrease max depth",
	"components.tree_view.increase_depth": "Increase max depth",
	"components.tree_view.truncated": "Some nodes have been truncated",
	"components.tree_view.search_placeholder": "Search notes...",
	"components.tree_view.no_paths": "No paths found",
	"components.matrix_view.no_outgoing": "No outgoings edges",
	"components.nested_list.traversal_limit": "Traversal limit reached...",
	"components.trail_view.decrease_depth": "Decrease max depth",
	"components.trail_view.increase_depth": "Increase max depth",
	"components.trail_view.truncated": "Some paths have been truncated",
	"components.trail_view.truncated_suffix": " (truncated)",
	"components.codeblock_errors.title": "Breadcrumbs Codeblock Errors",
	"components.codeblock_errors.desc":
		"The codeblock YAML has errors in the following keys/properties:",
	"components.codeblock_errors.docs_intro": "See the ",
	"components.codeblock_errors.docs_link": "codeblock docs",
	"components.codeblock_errors.docs_outro": " for more info",
	"components.codeblock_errors.version": "Version:",
	"components.mermaid.view_image": "View Image on mermaid.ink",
	"components.mermaid.live_edit": "Live Edit on mermaid.live",
	"components.simple_input.submit": "Submit",
	"components.codeblocks.no_paths": "No paths found",
	"components.codeblocks.no_paths_fields": "No paths found for field(s): {fields}.",

	// ------------------------------------------------------------- codeblocks
	"codeblock.error.yaml":
		"Invalid codeblock YAML. Check the console for more information (press `Ctrl + Shift + I` to open the console).",
	"codeblock.error.invalid_field":
		"The following is not a valid codeblock field: `{field}`. Valid options are: {options}",
	"codeblock.error.note_not_found":
		"Could not find note `{path}` in your vault. Try a different path.",
	"codeblock.error.invalid_query":
		"Input `{query}` is not a valid query. Supported: `#tag`, `\"folder\"`, `[[link]]`, and `AND`/`OR`/`NOT` combinations.",
	"codeblock.schema.not_string":
		"Expected a string (text), but got: `{received}` ({type}). _Try wrapping the value in quotes._\n**Example**: `{field}: \"{received}\"`",
	"codeblock.schema.invalid_enum":
		"Expected one of the following options: {options}, but got: `{received}`.\n**Example**: `{field}: {first}`",
	"codeblock.schema.not_array":
		"This field is now expected to be a YAML list (array), but got: `{received}` ({type}). _Try wrapping it in square brackets._\n**Example**: `{field}: [{first_two}]`, or possibly: `{field}: [{received}]`",
	"codeblock.schema.depth_number":
		"Expected a number, but got: `{depth}` ({type}). _Try using a number (integer)._\n**Example**: `depth: [0]`, or `depth: [0, 3]`",
	"codeblock.schema.depth_min":
		"Minimum depth cannot be less than `0`, but got: `{depth}` _Try using a non-negative number (greater than or equal to zero `0`)._\n**Example**: `depth: [0]`, or possibly: `depth: [{neg_depth}]`",
	"codeblock.schema.depth_array":
		"Expected a YAML list (array) of one or two numbers, but got: `{depth}` ({type}).  _Try wrapping it in square brackets._\n**Example**: `depth: [0]`, or `depth: [0, 3]`, or possibly: `depth: [{depth}]`",
	"codeblock.schema.depth_min_items":
		"At least one item is required, but got: `[{depth}]`. _Try adding a number to the list._\n**Example**: `depth: [0]`, or `depth: [0, 3]`",
	"codeblock.schema.depth_max_items":
		"Maximum of two items allowed, but got: `[{depth}]`. _Try removing one of the numbers._\n**Example**: `depth: [{first}]`, or possibly `depth: [{first}, 3]`",
	"codeblock.schema.depth_order":
		"Minimum depth cannot be greater than maximum depth. _Try swapping the numbers._\n**Example**: `depth: [0, 3]`, or possibly: `depth: [{second}, {first}]`",
	"codeblock.schema.mermaid_conflict":
		"Cannot specify both a mermaid curve and a renderer. _Try removing one of the fields._\n**Example**: `mermaid-curve: {curve}`, or `mermaid-renderer: {renderer}`",

	// ------------------------------------------------------------- commands
	"commands.rebuild_graph.name": "Rebuild graph",
	"commands.open_view.name": "Open {view} view",
	"commands.list_index.name": "Create list index",
	"commands.graph_stats.name": "Show/copy graph stats",
	"commands.edge_audit.name": "Generate edge audit report",
	"commands.freeze_to_note.name": "Freeze implied edges to note",
	"commands.freeze_to_vault.name": "Freeze implied edges to all notes in vault",
	"commands.export_canvas.name": "Export to canvas",
	"commands.jump_picker.name": "Jump to neighbour (picker)",
	"commands.jump_group.name": "Jump to first neighbour by group:{label}",
	"commands.jump_field.name": "Jump to first neighbour by field:{label}",
	"commands.thread_field.name": "Thread by field:{label}",
	"commands.toggle_sticky.name": "Toggle sticky page views",
	"commands.freeze_to_vault.prompt_target": "FREEZE TO VAULT",
	"commands.freeze_to_vault.prompt": "Type '{target}' to confirm",

	"notices.graph_stats_copied": "Graph stats copied to clipboard",
	"notices.freeze_to_note_done": "Implied edges frozen to note",
	"notices.command_cancelled": "Command cancelled",
	"notices.freeze_to_vault_working":
		"Freezing implied edges to all notes in vault...",
	"notices.freeze_to_vault_done":
		"Implied edges frozen to all notes in {ms}ms",
	"notices.sticky_state": "Page views sticky: {state}",
	"notices.no_matches": "No matches found with attributes: {fields}",
	"notices.no_markdown_view": "No active Markdown view",
	"notices.no_active_file": "No active file",
	"notices.thread_create_error":
		"Error creating file \"{path}\". {error}",
	"notices.canvas_active_missing": "The active file does not exist in the graph.",
	"notices.canvas_create_error":
		"Error creating canvas \"{path}\". {error}",
	"notices.freeze_folder_start":
		"Freezing implied edges in the selected folder.",
	"notices.freeze_folder_done":
		"Finished freezing implied edges in folder.",
	"notices.edge_audit_written": "Edge audit written to \"{path}\"",
	"notices.edge_audit_failed":
		"Failed to write edge audit to \"{path}\". {error}",
	"notices.list_index_limit":
		"List index copied to clipboard, but it may be incomplete: it reached the limit of {limit} items. Try building it from a note lower down.",
	"notices.list_index_copied": "List index copied to clipboard",
	"notices.list_index_empty": "No list items to copy",
	"notices.date_configured": "Date notes configured",
	"notices.copied_to_clipboard": "Copied to clipboard.",
	"notices.rebuilding_graph": "Rebuilding graph",
	"notices.rebuilt_graph": "Rebuilt graph in {ms}ms",
	"notices.rebuild_graph_error": "Failed to rebuild graph: {message}",
	"notices.explicit_edge_errors":
		"\nExplicit edge errors (see console for details):",
	"notices.explicit_edge_error_line": "- {source}: {count} errors",
	"notices.depth_number": "Depth must be a number",
	"notices.depth_non_negative": "Depth must be a non-negative number",
	"notices.field_label_empty": "Field label cannot be empty.",
	"notices.field_label_unique": "Field label must be unique.",

	// -------------------------------------------------------------- menus
	"menus.freeze_folder": "Freeze implied edges in folder",

	// -------------------------------------------------------------- modals
	"modal.create_canvas.title": "Export to canvas",
	"modal.create_canvas.confirm": "Create canvas",
	"modal.create_canvas.exists_title": "Canvas already exists",
	"modal.create_canvas.exists_desc":
		"\"{path}\" already exists. Overwrite it, or create a new one?",
	"modal.create_canvas.overwrite": "Overwrite",
	"modal.create_canvas.create_new": "Create new",
	"modal.list_index.title": "Create list index",
	"modal.list_index.submit": "Build & copy to clipboard",
	"modal.date_setup.warning_heading": "Warning: ",
	"modal.date_setup.warning":
		"Date notes are already configured. This may overwrite your current settings.",
	"modal.date_setup.title": "Set up date notes",
	"modal.date_setup.desc":
		"Configure date note edge sources and transitive hierarchy rules.",
	"modal.date_setup.daily_notes": "Daily notes",
	"modal.date_setup.daily_enabled.desc":
		"Link daily notes sequentially and to their parent period notes",
	"modal.date_setup.field_names": "Field names",
	"modal.date_setup.period_specific.name": "Period-specific fields",
	"modal.date_setup.period_specific.desc":
		"Use next_week/prev_week, next_month/prev_month and so on instead of generic next/prev. Fields are created automatically.",
	"modal.date_setup.week": "Week",
	"modal.date_setup.week_start.desc":
		"Monday uses ISO week numbering. Sunday shifts Sundays into the following week so they match US-style week files.",
	"modal.date_setup.submit": "Set up",
	"modal.field_fuzzy.placeholder": "Choose a field...",
	"modal.fuzzy.navigate": "Navigate",
	"modal.field_fuzzy.choose": "Choose",
	"modal.field_fuzzy.choose_and_close": "Choose and close",
	"modal.neighbour_fuzzy.placeholder": "Jump to a neighbour...",
	"modal.neighbour_fuzzy.jump": "Jump",

	// -------------------------------------------------------------- views
	"views.tree.display": "Tree view",
	"views.tree.short": "Tree",
	"views.matrix.display": "Matrix view",
	"views.matrix.short": "Matrix",

	// ----------------------------------------------------------- edge audit
	"audit.heading": "# Breadcrumbs edge audit",
	"audit.generated":
		"> [!info] Generated {stamp}. This is a read-only report — nothing in your vault was changed. Re-run **Breadcrumbs: Generate edge audit report** to refresh.",
	"audit.table.check": "Check",
	"audit.table.count": "Count",
	"audit.check.unused": "Unused fields",
	"audit.check.implied_only": "Implied-only fields",
	"audit.check.mergeable": "Mergeable field groups",
	"audit.check.orphans": "Orphan notes",
	"audit.check.dangling": "Dangling edges",
	"audit.section.unused.blurb":
		"Edge fields defined in settings that produce no edges in the graph.",
	"audit.section.unused.empty": "None — every defined field is in use.",
	"audit.section.implied_only.blurb":
		"Fields that only ever appear as implied edges — never produced explicitly.",
	"audit.section.implied_only.empty": "None.",
	"audit.section.mergeable.blurb":
		"Fields whose explicit edges are identical (same source → target). Consider merging them — applied manually.",
	"audit.section.mergeable.item":
		"{fields} — {count} identical edge{s}",
	"audit.section.mergeable.empty":
		"None — no two fields share an identical edge set.",
	"audit.section.orphans.blurb": "Notes with no breadcrumb edges in or out.",
	"audit.section.orphans.empty":
		"None — every note is in the breadcrumb structure.",
	"audit.section.dangling.blurb":
		"Edges pointing at notes that don't exist in the vault.",
	"audit.section.dangling.empty": "None — every edge target exists.",
} as const;

export type MessageKey = keyof typeof en;
