import type { MessageKey } from "./en";

export const zh: Record<MessageKey, string> = {
	// ---------------------------------------------------------------- common
	"common.save": "保存",
	"common.cancel": "取消",
	"common.none": "无",
	"common.all": "全部",
	"common.remove": "移除",
	"common.submit": "提交",
	"common.on": "开",
	"common.off": "关",

	// -------------------------------------------------------------- language
	"language.auto": "跟随 Obsidian",
	"language.zh": "简体中文",
	"language.en": "English",

	// ------------------------------------------------------- settings: general
	"settings.general.name": "通用",
	"settings.general.desc": "插件全局选项",
	"settings.general.language.name": "界面语言",
	"settings.general.language.desc":
		"Breadcrumbs 设置、菜单和提示的显示语言。命令名称和视图标题会在重载插件后更新。",
	"settings.general.language.reload":
		"语言已切换。请重新打开设置，并重载插件以更新命令名称。",

	// ---------------------------------------------------------- settings: tab
	"settings.tab.page.edge_fields.name": "边字段",
	"settings.tab.page.edge_fields.desc":
		"定义边可以使用的具名关系，例如 up 和 down",
	"settings.tab.page.excluded_folders.name": "排除的文件夹",
	"settings.tab.page.excluded_folders.desc":
		"生成边时跳过所选文件夹中的笔记",
	"settings.tab.group.implied": "隐含关系",
	"settings.tab.page.transitive.name": "传递规则",
	"settings.tab.page.transitive.desc":
		"从已有的边链推导新边（例如 up 的 up 仍是 up）",
	"settings.tab.group.edge_sources": "边来源",
	"settings.tab.page.tag_notes.name": "标签笔记",
	"settings.tab.page.tag_notes.desc":
		"将共享同一标签的笔记视为父笔记的子笔记",
	"settings.tab.page.list_notes.name": "列表笔记",
	"settings.tab.page.list_notes.desc":
		"将笔记中的 Markdown 列表项转换为子级边",
	"settings.tab.page.dendron_notes.name": "Dendron 笔记",
	"settings.tab.page.dendron_notes.desc":
		"根据用点分隔的笔记名构建层级（例如 parent.child）",
	"settings.tab.page.johnny_decimal_notes.name": "Johnny.Decimal 笔记",
	"settings.tab.page.johnny_decimal_notes.desc":
		"根据数字名称前缀构建层级（例如 01.02 title）",
	"settings.tab.page.date_notes.name": "日期笔记",
	"settings.tab.page.date_notes.desc":
		"按日期串联每日笔记和周期笔记",
	"settings.tab.page.dataview_notes.name": "Dataview 笔记",
	"settings.tab.page.dataview_notes.desc":
		"将 Dataview 查询结果视为笔记的子笔记（需要 Dataview 插件）",
	"settings.tab.page.regex_notes.name": "正则笔记",
	"settings.tab.page.regex_notes.desc":
		"根据对笔记名的正则匹配构建边",
	"settings.tab.page.traverse_notes.name": "遍历笔记",
	"settings.tab.page.traverse_notes.desc":
		"从笔记出发沿链接向外遍历构建边",
	"settings.tab.group.views": "视图",
	"settings.tab.page.page.name": "页面",
	"settings.tab.page.page.desc":
		"显示在笔记内部的路径栏和上一条/下一条栏",
	"settings.tab.heading.general": "通用",
	"settings.tab.heading.trail": "路径",
	"settings.tab.heading.prev_next": "上一条/下一条",
	"settings.tab.page.matrix.name": "矩阵",
	"settings.tab.page.matrix.desc":
		"按字段分组显示笔记各条边的侧边面板",
	"settings.tab.page.tree.name": "树",
	"settings.tab.page.tree.desc":
		"从当前笔记出发显示递归树的侧边面板",
	"settings.tab.page.codeblocks.name": "代码块",
	"settings.tab.page.codeblocks.desc":
		"笔记中渲染的 breadcrumbs 代码块的默认设置",
	"settings.tab.group.commands": "命令",
	"settings.tab.page.rebuild_graph.name": "重建图谱",
	"settings.tab.page.rebuild_graph.desc": "何时以及如何重建图谱",
	"settings.tab.page.list_index.name": "列表索引",
	"settings.tab.page.list_index.desc": "从笔记生成层级的嵌套列表",
	"settings.tab.page.freeze.name": "固化隐含边",
	"settings.tab.page.freeze.desc": "将隐含边作为显式链接写入笔记",
	"settings.tab.page.thread.name": "线索",
	"settings.tab.page.thread.desc": "沿某个边字段创建新笔记",
	"settings.tab.page.create_canvas.name": "创建白板",
	"settings.tab.page.create_canvas.desc":
		"将笔记的邻域导出为 JSON Canvas（白板）",
	"settings.tab.page.edge_audit.name": "边审计",
	"settings.tab.page.edge_audit.desc":
		"生成只读报告：未使用的边字段、可合并的字段和孤立笔记",
	"settings.tab.group.suggestors": "输入建议",
	"settings.tab.page.edge_field_suggestor.name": "边字段补全建议",
	"settings.tab.page.edge_field_suggestor.desc":
		"在编辑器中输入时提示边字段",
	"settings.tab.group.debug": "调试",
	"settings.tab.debug_level.name": "调试级别",
	"settings.tab.debug_level.desc": "设置调试日志级别",

	// --------------------------------------------------- settings: edge fields
	"settings.edge_fields.notice.empty": "字段标签不能为空。",
	"settings.edge_fields.notice.unique": "字段标签必须唯一。",
	"settings.edge_fields.no_groups": "没有可用的分组",
	"settings.edge_fields.remove_from_group": "从分组中移除",
	"settings.edge_fields.remove_field": "移除字段",
	"settings.edge_fields.remove_group": "移除分组",
	"settings.edge_fields.dirty": "更改尚未应用到图谱",
	"settings.edge_fields.fields": "字段",
	"settings.edge_fields.filter_fields": "按名称筛选字段",
	"settings.edge_fields.filter_groups": "按名称筛选分组",
	"settings.edge_fields.clear_filter": "清除筛选",
	"settings.edge_fields.jump_to_bottom": "跳到底部",
	"settings.edge_fields.field_label": "字段标签",
	"settings.edge_fields.remove_field_title": "移除字段",
	"settings.edge_fields.move_up": "上移",
	"settings.edge_fields.move_down": "下移",
	"settings.edge_fields.arrow_title": "此字段的 Mermaid 箭头形状",
	"settings.edge_fields.default_arrow": "默认箭头",
	"settings.edge_fields.hide_title": "在矩阵和树侧边视图中隐藏此字段",
	"settings.edge_fields.hide_in_side_views": "在侧边视图中隐藏",
	"settings.edge_fields.tag_group_title": "跳转到分组。右键可移除。",
	"settings.edge_fields.add_to_group": "添加到分组",
	"settings.edge_fields.new_edge_field": "新建边字段",
	"settings.edge_fields.groups": "分组",
	"settings.edge_fields.group_label": "分组标签",
	"settings.edge_fields.tag_field_title": "跳转到字段。右键查看更多操作。",
	"settings.edge_fields.no_fields": "<无>",
	"settings.edge_fields.add_field": "添加字段",
	"settings.edge_fields.new_group": "新建分组",

	// ------------------------------------------------ settings: transitive rules
	"settings.transitive.intro":
		"传递隐含关系表示由多个 Breadcrumbs 字段组成的链可以合并为单个字段。例如，如果你有 \"spouse\"（配偶）、\"sibling\"（兄弟姐妹）和 \"sibling-in-law\"（姻亲兄弟姐妹）这几个字段，就可以添加如下传递链 ",
	"settings.transitive.example_note":
		"。换句话说，你配偶的兄弟姐妹就是你的 sibling-in-law。",
	"settings.transitive.notice.closing_empty": "闭合字段不能为空。",
	"settings.transitive.notice.no_rules": "没有可解析的规则。",
	"settings.transitive.notice.bulk_syntax":
		"部分规则无法解析。请确保使用正确的语法 `[field-one, field-two] -> close-field`，且每条规则占一行。",
	"settings.transitive.notice.bulk_logs":
		"部分规则无法解析。请查看日志了解详情。",
	"settings.transitive.notice.bulk_added": "已批量添加 {count} 条规则 ✅",
	"settings.transitive.filter_rules": "按名称筛选规则",
	"settings.transitive.copy_rule": "复制传递隐含关系",
	"settings.transitive.copy_name": "{name}（副本）",
	"settings.transitive.delete_rule": "删除传递隐含关系",
	"settings.transitive.edge_chain": "边链：",
	"settings.transitive.no_fields": "链中没有字段。",
	"settings.transitive.closing_field": "闭合字段：",
	"settings.transitive.close_reversed": "反向闭合：",
	"settings.transitive.rounds": "轮数：",
	"settings.transitive.name": "名称（可选）：",
	"settings.transitive.rule_name": "规则名称",
	"settings.transitive.reset_name": "重置名称",
	"settings.transitive.add_rule": "添加新的传递隐含关系",
	"settings.transitive.bulk_title": "批量添加规则（高级）",
	"settings.transitive.bulk_intro": "使用简写语法快速添加多条规则：",
	"settings.transitive.bulk_outro": "。每条规则占一行。",
	"settings.transitive.bulk_add": "批量添加",
	"settings.transitive.self_is_sibling": "自身即兄弟",
	"settings.transitive.self_is_sibling_desc":
		"拥有这些字段的任一出边的笔记会获得一条隐含自环——即出现在自己的同级列表中。",
	"settings.transitive.right_click_remove": "右键可移除",
	"settings.transitive.right_click_actions": "右键查看更多操作。",

	// -------------------------------------------- settings: shared item names
	"settings.item.edge_sort.name": "边排序",
	"settings.item.edge_sort.desc": "选择图谱中边的排序方式。",
	"settings.item.field_groups.name": "字段组",
	"settings.item.field_groups.desc": "选择此次遍历使用的字段组。",
	"settings.item.custom_field_order.name": "自定义字段顺序",
	"settings.item.custom_field_order.desc":
		"使用已定义的边字段，然后通过箭头或拖拽调整顺序。",
	"settings.item.custom_field_order.move_up": "上移 {label}",
	"settings.item.custom_field_order.move_down": "下移 {label}",
	"settings.item.show_attributes.name": "显示属性",
	"settings.item.show_attributes.desc": "选择要显示的边属性。",

	// ---------------------------------------------- settings: show node options
	"settings.show_node.name": "笔记显示选项",
	"settings.show_node.desc": "如何显示笔记链接",
	"settings.show_node.folder": "文件夹",
	"settings.show_node.folder_tooltip": "文件夹路径",
	"settings.show_node.ext": "扩展名",
	"settings.show_node.ext_tooltip": "文件扩展名",
	"settings.show_node.alias": "别名",
	"settings.show_node.alias_tooltip": "别名（如有，使用第一个别名）",

	// ---------------------------------------------------- settings: tree view
	"settings.tree.collapse.name": "折叠",
	"settings.tree.collapse.desc": "默认折叠树",
	"settings.tree.find_root.name": "查找根节点",
	"settings.tree.find_root.desc":
		"沿层级向上查找根笔记，并从根笔记开始显示树。关闭时从当前文件开始。",
	"settings.tree.find_root_groups.name": "查找根节点所用字段组",
	"settings.tree.find_root_groups.desc":
		"向上查找根节点时跟随哪些边类型分组，通常是 'ups'。",
	"settings.tree.default_depth.name": "默认深度",
	"settings.tree.default_depth.desc": "树视图的默认深度",
	"settings.tree.field_groups.name": "字段组",
	"settings.tree.field_groups.desc":
		"此视图跟随哪些边类型分组。包含 downs 时树可以向下遍历（父 → 子），包括从 Dendron 枢纽到其子笔记。只选 ups 时仅使用 up（子 → 父）边。",
	"settings.tree.merge_fields.name": "合并字段",
	"settings.tree.merge_fields.desc":
		"遍历时合并字段，而不是保持各字段路径分离",
	"settings.tree.lock_view.name": "锁定视图",
	"settings.tree.lock_view.desc": "将树视图锁定到当前文件",
	"settings.tree.lock_path.name": "锁定路径",
	"settings.tree.lock_path.desc":
		"要锁定树视图到的路径（覆盖当前文件）",

	// -------------------------------------------------- settings: matrix view
	"settings.matrix.collapse.name": "折叠",
	"settings.matrix.collapse.desc": "默认折叠矩阵",
	"settings.matrix.custom_sort.name": "自定义字段排序",
	"settings.matrix.custom_sort.desc": "按自定义标签顺序排列矩阵的边字段。",
	"settings.matrix.lock_view.name": "锁定视图",
	"settings.matrix.lock_view.desc": "将矩阵视图锁定到当前文件",
	"settings.matrix.lock_path.name": "锁定路径",
	"settings.matrix.lock_path.desc":
		"要锁定矩阵视图到的路径（覆盖当前文件）",

	// ---------------------------------------------------- settings: page views
	"settings.page.sticky.name": "固定吸顶",
	"settings.page.sticky.desc": "滚动时让页面视图固定吸顶在笔记顶部",

	// --------------------------------------------------------- settings: trail
	"settings.trail.enable.name": "启用路径视图",
	"settings.trail.enable.desc": "在页面顶部显示路径视图",
	"settings.trail.format.name": "格式",
	"settings.trail.format.desc": "路径视图的格式",
	"settings.trail.format.grid": "网格",
	"settings.trail.format.path": "路径",
	"settings.trail.selection.name": "路径选择",
	"settings.trail.selection.desc": "如何选择路径视图中显示的路径",
	"settings.trail.selection.all": "全部",
	"settings.trail.selection.shortest": "最短",
	"settings.trail.selection.longest": "最长",
	"settings.trail.default_depth.name": "默认深度",
	"settings.trail.default_depth.desc": "路径视图的默认深度",
	"settings.trail.merge_fields.name": "合并字段",
	"settings.trail.merge_fields.desc":
		"遍历时合并字段，而不是保持各字段路径分离",
	"settings.trail.show_controls.name": "显示控件",
	"settings.trail.show_controls.desc":
		"显示用于调整路径视图深度、格式和路径选择的控件",
	"settings.trail.no_path_message.name": "无路径提示语",
	"settings.trail.no_path_message.desc":
		"没有可显示路径时展示的消息。留空则在无路径时隐藏路径视图。",

	// --------------------------------------------------- settings: prev / next
	"settings.prev_next.enable.name": "启用上一条/下一条视图",
	"settings.prev_next.enable.desc": "在页面顶部显示上一条/下一条视图",
	"settings.prev_next.left.name": "左侧字段组",
	"settings.prev_next.left.desc": "选择在此视图左侧显示的字段组",
	"settings.prev_next.right.name": "右侧字段组",
	"settings.prev_next.right.desc": "选择在此视图右侧显示的字段组",
	"settings.prev_next.period_rows.heading": "周期行",
	"settings.prev_next.period_rows.desc": "在上一条/下一条视图中显示{period}周期行",

	"period.week": "周",
	"period.month": "月",
	"period.quarter": "季度",
	"period.year": "年",

	// ---------------------------------------------------- settings: rebuild graph
	"settings.rebuild.notify.name": "刷新时通知",
	"settings.rebuild.notify.desc": "图谱重建时显示提示",
	"settings.rebuild.cache.name": "缓存行内字段",
	"settings.rebuild.cache.desc":
		"记住每篇笔记中发现的行内字段（field:: [[link]]），这样重建时只重新读取发生变化的笔记。可加快大型库（尤其是移动端）的启动速度。缓存保存在插件文件夹的 inline-field-cache.json；如果你的库使用 git，请把该文件加入 .gitignore。",
	"settings.rebuild.triggers.name": "触发条件",
	"settings.rebuild.triggers.desc": "何时重建图谱",
	"settings.rebuild.triggers.note_save": "笔记保存时",
	"settings.rebuild.triggers.layout_change": "布局变化时",

	// ----------------------------------------------------- settings: list index
	"settings.list_index.link_kind.name": "链接类型",
	"settings.list_index.link_kind.desc": "链接使用的格式",
	"settings.list_index.link_kind.none": "无",
	"settings.list_index.link_kind.wiki": "Wiki 链接",
	"settings.list_index.link_kind.markdown": "Markdown 链接",
	"settings.list_index.indent.name": "缩进",
	"settings.list_index.indent.desc": "每一级使用的缩进",

	// -------------------------------------------------------- settings: freeze
	"settings.freeze.destination.name": "写入位置",
	"settings.freeze.destination.desc": "固化后的边写入到哪里",
	"settings.freeze.included.name": "包含的字段组",
	"settings.freeze.included.desc": "固化边时要包含的字段组。",
	"settings.freeze.use_alias.name": "使用别名",
	"settings.freeze.use_alias.desc": "固化隐含边时使用目标笔记的第一个别名。",
	"destination.frontmatter": "Frontmatter（前置元数据）",
	"destination.dataview_inline": "Dataview 行内字段",
	"destination.none": "不写入",

	// -------------------------------------------------------- settings: thread
	"settings.thread.destination.name": "写入位置",
	"settings.thread.destination.desc": "新边写入到哪里",
	"settings.thread.target_path.name": "目标路径模板",
	"settings.thread.target_path.desc":
		"用于生成目标路径的模板。无需添加 .md 扩展名。",

	// ------------------------------------------------- settings: create canvas
	"settings.canvas.depth.name": "深度",
	"settings.canvas.depth.desc": "从当前笔记向外跟随多少条边",
	"settings.canvas.direction.name": "方向",
	"settings.canvas.direction.desc": "深度在白板上的排布方向",
	"settings.canvas.direction.lr": "从左到右",
	"settings.canvas.direction.tb": "从上到下",
	"settings.canvas.semantic.name": "按语义锚定边",
	"settings.canvas.semantic.desc":
		"按字段组（ups 在上、downs 在下、nexts 在右、prevs/sames 在左）锚定边，而不是按方向。适合你手动拖拽卡片布局时使用。仅使用默认的 ups/downs/sames/nexts/prevs 字段组；其他字段仍按方向默认值处理。",
	"settings.canvas.target_path.name": "目标路径模板",
	"settings.canvas.target_path.desc":
		"白板文件写入的路径。无需添加 .canvas 扩展名。",

	// ---------------------------------------------------- settings: edge audit
	"settings.edge_audit.report_path.name": "报告文件路径",
	"settings.edge_audit.report_path.desc":
		"边审计报告的写入位置（相对于库根目录）。重新运行命令会覆盖此文件。",
	"settings.edge_audit.ignore_paths.name": "忽略路径",
	"settings.edge_audit.ignore_paths.desc":
		"这些路径下的笔记不会出现在审计报告中（孤立笔记、悬空边和字段检查）。每行一个文件夹路径。笔记路径等于所列路径或位于其中时即被忽略。仅影响报告——图谱中的边不受影响。",

	// ---------------------------------------------------- settings: suggestor
	"settings.suggestor.enabled.name": "启用",
	"settings.suggestor.enabled.desc": "是否启用边字段补全建议",
	"settings.suggestor.enabled.notice": "请重启 Obsidian 以使更改生效",
	"settings.suggestor.trigger.name": "触发字符串",
	"settings.suggestor.trigger.desc":
		"触发补全建议的字符串（需输入在行首）",
	"settings.suggestor.trigger.notice": "触发字符串不能为空",

	// ------------------------------------------------- settings: edge sources
	"settings.common.enabled.name": "启用",
	"settings.common.default_field.name": "默认字段",
	"settings.common.default_sibling_field.name": "默认同级字段",
	"settings.common.default_sibling_field.desc":
		"用于在同一层级笔记之间建立同级边的字段。留空则禁用。",
	"settings.common.delimiter_empty": "分隔符不能为空",
	"settings.tag_note.default_field.desc":
		"未指定 BC-tag-note-field 时使用的字段",
	"settings.tag_note.default_sibling_field.desc":
		"用于在共享同一标签的笔记之间建立同级边的字段。留空则禁用。可在单篇笔记中用 BC-tag-note-sibling-field 覆盖。",
	"settings.list_note.default_neighbour_field.name": "默认相邻字段",
	"settings.list_note.default_neighbour_field.desc":
		"用于连接相邻列表项的字段。",
	"settings.dendron.enabled.desc":
		"将 Dendron 笔记作为边来源进行扫描",
	"settings.dendron.delimiter.name": "分隔符",
	"settings.dendron.delimiter.desc":
		"将笔记文件名拆分为 Dendron 风格层级的字符（例如 git-pull 中的 - 或 git.pull 中的 .）。它必须与你在文件名中实际使用的字符一致，填错则不会生成 Dendron 边。",
	"settings.dendron.default_field.desc":
		"未指定 BC-dendron-note-field 时使用的字段",
	"settings.dendron.display_trimmed.name": "显示裁剪后的名称",
	"settings.dendron.display_trimmed.desc":
		"将 Dendron 笔记名显示为按分隔符拆分后的最右侧部分，例如 `a.b.c` -> `c`",
	"settings.johnny_decimal.enabled.desc":
		"将 Johnny.Decimal 笔记作为边来源进行扫描",
	"settings.johnny_decimal.delimiter.name": "分隔符",
	"settings.johnny_decimal.delimiter.desc": "用于拆分笔记名的分隔符",
	"settings.johnny_decimal.default_field.desc":
		"在 Johnny.Decimal 体系中指向下一篇笔记所用的字段",
	"settings.date.enabled.desc": "将日期笔记作为边来源进行扫描",
	"settings.date.quick_setup.name": "快速设置",
	"settings.date.quick_setup.desc":
		"启用日期笔记，并配置周期层级和传递规则",
	"settings.date.quick_setup.button": "开始设置…",
	"settings.date.default_field.desc":
		"用于连接日期笔记的字段。Breadcrumbs 会取当前笔记的日期，加一天，并用此字段连接这两篇笔记。",
	"settings.date.date_format.name": "日期格式",
	"settings.date.date_format.link": "Luxon 日期格式",
	"settings.date.date_format.link_suffix": " 的写法",
	"settings.date.date_format.notice": "日期格式不能为空",
	"settings.date.stretch.name": "顺延到已有笔记",
	"settings.date.stretch.desc":
		"如果相邻两天之间存在空档，下一条笔记应指向一天后那个尚未创建的笔记，还是“顺延”到下一个实际存在（已创建）的笔记？",
	"settings.date.week_start.name": "每周起始日",
	"settings.date.week_start.desc":
		"周一作为起始时使用 ISO 周编号。周日作为起始时会把周日顺延到下一周，以匹配美式周笔记文件。",
	"settings.date.week_start.monday": "周一（ISO）",
	"settings.date.week_start.sunday": "周日（美式）",
	"settings.date.period_notes.heading": "周期笔记",
	"settings.date.period.enabled.desc": "查找{period}笔记以构建周期层级边",
	"settings.date.period.date_format.desc_suffix":
		"（需与笔记文件名匹配）。默认：",
	"settings.date.period.folder.name": "文件夹",
	"settings.date.period.folder.desc":
		"存放{period}笔记的库内文件夹。留空表示任意位置。",
	"settings.date.period.next_field.name": "下一条字段",
	"settings.date.period.next_field.desc":
		"用于在{period}笔记之间建立先后 next/prev 边的边字段",
	"settings.date.period.up_field.name": "向上字段",
	"settings.date.period.up_field.desc":
		"用于建立子笔记 → {period}笔记 归属边的边字段",
	"settings.dataview.default_field.desc":
		"未指定 BC-dataview-note-field 时使用的字段。笔记通过 BC-dataview-note-query 成为 Dataview 笔记（需要 Dataview 插件）。",
	"settings.regex.default_field.desc":
		"未指定 BC-regex-note-field 时使用的字段",
	"settings.traverse.desc":
		'在笔记的 frontmatter 中添加 "{meta}: <field>" 即可将其设为遍历起点。Breadcrumbs 会沿该笔记已解析的链接向外遍历，并用所选字段为每一跳添加一条边。',
	"settings.exclude_folders.name": "排除的文件夹",
	"settings.exclude_folders.desc":
		"生成边时会跳过这些文件夹中的笔记。每行一个文件夹路径。笔记路径等于所列文件夹或位于其中时即被排除。",

	// -------------------------------------------------------------- edge names
	"edge_attribute.field": "字段",
	"edge_attribute.explicit": "显式",
	"edge_attribute.source": "来源",
	"edge_attribute.implied_kind": "隐含类型",
	"edge_attribute.round": "轮次",
	"edge_sort.order": "顺序：{order}",
	"edge_sort.order.asc": "升序",
	"edge_sort.order.desc": "降序",
	"edge_sort.field": "字段：{field}",
	"edge_sort.basename": "文件名",
	"edge_sort.basename_natural": "文件名（自然排序）",
	"edge_sort.path": "路径",
	"edge_sort.path_natural": "路径（自然排序）",
	"edge_sort.field_label": "字段",
	"edge_sort.explicit_label": "显式",

	// ------------------------------------------------------------- components
	"components.buttons.expand": "展开",
	"components.buttons.collapse": "折叠",
	"components.buttons.copy": "复制到剪贴板",
	"components.buttons.copied": "已复制！",
	"components.buttons.show_tree_from_root": "从根节点显示树",
	"components.buttons.show_tree_from_active": "从当前笔记显示树",
	"components.buttons.locked_view": "已锁定视图",
	"components.buttons.dynamic_view": "动态视图",
	"components.buttons.separate_fields": "拆分字段",
	"components.buttons.merge_fields": "合并字段",
	"components.buttons.rebuild_graph": "重建图谱",
	"components.buttons.hide_search": "隐藏搜索",
	"components.buttons.search": "搜索",
	"components.selectors.change_sort": "更改排序字段/顺序",
	"components.selectors.choose_groups": "选择边字段分组",
	"components.selectors.change_attributes": "更改要显示的边属性",
	"components.selectors.select_field": "选择字段",
	"components.tree_view.decrease_depth": "减小最大深度",
	"components.tree_view.increase_depth": "增大最大深度",
	"components.tree_view.truncated": "部分节点已被截断",
	"components.tree_view.search_placeholder": "搜索笔记…",
	"components.tree_view.no_paths": "未找到路径",
	"components.matrix_view.no_outgoing": "没有出边",
	"components.nested_list.traversal_limit": "已达到遍历上限…",
	"components.trail_view.decrease_depth": "减小最大深度",
	"components.trail_view.increase_depth": "增大最大深度",
	"components.trail_view.truncated": "部分路径已被截断",
	"components.trail_view.truncated_suffix": "（已截断）",
	"components.codeblock_errors.title": "Breadcrumbs 代码块错误",
	"components.codeblock_errors.desc": "代码块 YAML 的以下键/属性存在错误：",
	"components.codeblock_errors.docs_intro": "查看",
	"components.codeblock_errors.docs_link": "代码块文档",
	"components.codeblock_errors.docs_outro": "了解更多信息",
	"components.codeblock_errors.version": "版本：",
	"components.mermaid.view_image": "在 mermaid.ink 上查看图片",
	"components.mermaid.live_edit": "在 mermaid.live 上实时编辑",
	"components.simple_input.submit": "提交",
	"components.codeblocks.no_paths": "未找到路径",
	"components.codeblocks.no_paths_fields": "未找到路径（字段：{fields}）。",

	// ------------------------------------------------------------- codeblocks
	"codeblock.error.yaml":
		"代码块 YAML 无效。请查看控制台了解详情（按 `Ctrl + Shift + I` 打开控制台）。",
	"codeblock.error.invalid_field":
		"以下不是有效的代码块字段：`{field}`。可选值：{options}",
	"codeblock.error.note_not_found":
		"在你的库中找不到笔记 `{path}`。请尝试其他路径。",
	"codeblock.error.invalid_query":
		"输入 `{query}` 不是有效的查询。支持：`#tag`、`\"folder\"`、`[[link]]`，以及 `AND`/`OR`/`NOT` 组合。",
	"codeblock.schema.not_string":
		"应为字符串（文本），但实际为：`{received}`（{type}）。_请尝试用引号包裹该值。_\n**示例**：`{field}: \"{received}\"`",
	"codeblock.schema.invalid_enum":
		"应为以下选项之一：{options}，但实际为：`{received}`。\n**示例**：`{field}: {first}`",
	"codeblock.schema.not_array":
		"此字段现在应为 YAML 列表（数组），但实际为：`{received}`（{type}）。_请尝试用方括号包裹。_\n**示例**：`{field}: [{first_two}]`，或 `{field}: [{received}]`",
	"codeblock.schema.depth_number":
		"应为数字，但实际为：`{depth}`（{type}）。_请使用数字（整数）。_\n**示例**：`depth: [0]` 或 `depth: [0, 3]`",
	"codeblock.schema.depth_min":
		"最小深度不能小于 `0`，但实际为：`{depth}` _请使用非负数字（大于或等于 `0`）。_\n**示例**：`depth: [0]`，或 `depth: [{neg_depth}]`",
	"codeblock.schema.depth_array":
		"应为包含一个或两个数字的 YAML 列表（数组），但实际为：`{depth}`（{type}）。_请尝试用方括号包裹。_\n**示例**：`depth: [0]`、`depth: [0, 3]`，或 `depth: [{depth}]`",
	"codeblock.schema.depth_min_items":
		"至少需要一项，但实际为：`[{depth}]`。_请尝试向列表中添加数字。_\n**示例**：`depth: [0]` 或 `depth: [0, 3]`",
	"codeblock.schema.depth_max_items":
		"最多允许两项，但实际为：`[{depth}]`。_请尝试删除其中一个数字。_\n**示例**：`depth: [{first}]`，或 `depth: [{first}, 3]`",
	"codeblock.schema.depth_order":
		"最小深度不能大于最大深度。_请尝试交换两个数字。_\n**示例**：`depth: [0, 3]`，或 `depth: [{second}, {first}]`",
	"codeblock.schema.mermaid_conflict":
		"不能同时指定 mermaid-curve 和 mermaid-renderer。_请尝试移除其中一个字段。_\n**示例**：`mermaid-curve: {curve}` 或 `mermaid-renderer: {renderer}`",

	// ------------------------------------------------------------- commands
	"commands.rebuild_graph.name": "重建图谱",
	"commands.open_view.name": "打开{view}视图",
	"commands.list_index.name": "创建列表索引",
	"commands.graph_stats.name": "显示并复制图谱统计",
	"commands.edge_audit.name": "生成边审计报告",
	"commands.freeze_to_note.name": "将隐含边固化到当前笔记",
	"commands.freeze_to_vault.name": "将隐含边固化到库中所有笔记",
	"commands.export_canvas.name": "导出到白板",
	"commands.jump_picker.name": "跳转到相邻笔记（选择器）",
	"commands.jump_group.name": "按分组跳转到第一个相邻笔记：{label}",
	"commands.jump_field.name": "按字段跳转到第一个相邻笔记：{label}",
	"commands.thread_field.name": "按字段创建线索：{label}",
	"commands.toggle_sticky.name": "切换固定页面视图",
	"commands.freeze_to_vault.prompt_target": "固化到整个库",
	"commands.freeze_to_vault.prompt": "输入「{target}」以确认",

	"notices.graph_stats_copied": "图谱统计已复制到剪贴板",
	"notices.freeze_to_note_done": "已将隐含边固化到当前笔记",
	"notices.command_cancelled": "命令已取消",
	"notices.freeze_to_vault_working": "正在将隐含边固化到库中所有笔记…",
	"notices.freeze_to_vault_done": "已将隐含边固化到库中所有笔记，用时 {ms}ms",
	"notices.sticky_state": "页面视图吸顶：{state}",
	"notices.no_matches": "未找到具有以下属性的匹配项：{fields}",
	"notices.no_markdown_view": "没有活动的 Markdown 视图",
	"notices.no_active_file": "没有活动文件",
	"notices.thread_create_error": "创建文件「{path}」时出错。{error}",
	"notices.canvas_active_missing": "当前文件不在图谱中。",
	"notices.canvas_create_error": "创建白板「{path}」时出错。{error}",
	"notices.freeze_folder_start": "正在固化所选文件夹中的隐含边。",
	"notices.freeze_folder_done": "已完成固化该文件夹中的隐含边。",
	"notices.edge_audit_written": "边审计报告已写入「{path}」",
	"notices.edge_audit_failed": "写入边审计报告到「{path}」失败。{error}",
	"notices.list_index_limit":
		"列表索引已复制到剪贴板，但可能不完整：已达到 {limit} 项的上限。请尝试从更下层的笔记开始构建。",
	"notices.list_index_copied": "列表索引已复制到剪贴板",
	"notices.list_index_empty": "没有可复制的列表项",
	"notices.date_configured": "日期笔记已配置",
	"notices.copied_to_clipboard": "已复制到剪贴板。",
	"notices.rebuilding_graph": "正在重建图谱",
	"notices.rebuilt_graph": "图谱重建完成，用时 {ms}ms",
	"notices.rebuild_graph_error": "图谱重建失败：{message}",
	"notices.explicit_edge_errors": "\n显式边错误（详见控制台）：",
	"notices.explicit_edge_error_line": "- {source}：{count} 个错误",
	"notices.depth_number": "深度必须是数字",
	"notices.depth_non_negative": "深度必须是非负数字",
	"notices.field_label_empty": "字段标签不能为空。",
	"notices.field_label_unique": "字段标签必须唯一。",

	// -------------------------------------------------------------- menus
	"menus.freeze_folder": "固化文件夹中的隐含边",

	// -------------------------------------------------------------- modals
	"modal.create_canvas.title": "导出到白板",
	"modal.create_canvas.confirm": "创建白板",
	"modal.create_canvas.exists_title": "白板已存在",
	"modal.create_canvas.exists_desc":
		"「{path}」已存在。要覆盖它，还是新建一个？",
	"modal.create_canvas.overwrite": "覆盖",
	"modal.create_canvas.create_new": "新建",
	"modal.list_index.title": "创建列表索引",
	"modal.list_index.submit": "生成并复制到剪贴板",
	"modal.date_setup.warning_heading": "警告：",
	"modal.date_setup.warning":
		"日期笔记已经配置过。此操作可能会覆盖你当前的设置。",
	"modal.date_setup.title": "设置日期笔记",
	"modal.date_setup.desc": "配置日期笔记的边来源和传递层级规则。",
	"modal.date_setup.daily_notes": "每日笔记",
	"modal.date_setup.daily_enabled.desc":
		"按顺序连接每日笔记，并将其关联到所属周期笔记",
	"modal.date_setup.field_names": "字段名称",
	"modal.date_setup.period_specific.name": "周期专用字段",
	"modal.date_setup.period_specific.desc":
		"使用 next_week/prev_week、next_month/prev_month 等专用字段，而不是通用的 next/prev。字段会自动创建。",
	"modal.date_setup.week": "周",
	"modal.date_setup.week_start.desc":
		"周一作为起始时使用 ISO 周编号。周日作为起始时会把周日顺延到下一周，以匹配美式周笔记文件。",
	"modal.date_setup.submit": "开始设置",
	"modal.field_fuzzy.placeholder": "选择字段…",
	"modal.fuzzy.navigate": "导航",
	"modal.field_fuzzy.choose": "选择",
	"modal.field_fuzzy.choose_and_close": "选择并关闭",
	"modal.neighbour_fuzzy.placeholder": "跳转到相邻笔记…",
	"modal.neighbour_fuzzy.jump": "跳转",

	// -------------------------------------------------------------- views
	"views.tree.display": "树视图",
	"views.tree.short": "树",
	"views.matrix.display": "矩阵视图",
	"views.matrix.short": "矩阵",

	// ----------------------------------------------------------- edge audit
	"audit.heading": "# Breadcrumbs 边审计",
	"audit.generated":
		"> [!info] 生成时间 {stamp}。这是一份只读报告——你的库中没有任何内容被修改。重新运行 **Breadcrumbs: 生成边审计报告** 可刷新。",
	"audit.table.check": "检查项",
	"audit.table.count": "数量",
	"audit.check.unused": "未使用的字段",
	"audit.check.implied_only": "仅隐含的字段",
	"audit.check.mergeable": "可合并的字段组",
	"audit.check.orphans": "孤立笔记",
	"audit.check.dangling": "悬空边",
	"audit.section.unused.blurb": "在设置中定义、但在图谱中没有产生任何边的边字段。",
	"audit.section.unused.empty": "无——所有已定义字段都在使用中。",
	"audit.section.implied_only.blurb":
		"只以隐含边形式出现的字段——从未被显式产生。",
	"audit.section.implied_only.empty": "无。",
	"audit.section.mergeable.blurb":
		"显式边完全相同的字段（相同的来源 → 目标）。可考虑合并——需手动处理。",
	"audit.section.mergeable.item": "{fields} — {count} 条相同的边",
	"audit.section.mergeable.empty": "无——没有两个字段共享完全相同的边集。",
	"audit.section.orphans.blurb": "没有任何面包屑边（入边或出边）的笔记。",
	"audit.section.orphans.empty": "无——所有笔记都在面包屑结构中。",
	"audit.section.dangling.blurb": "指向库中不存在笔记的边。",
	"audit.section.dangling.empty": "无——所有边的目标笔记都存在。",
};
