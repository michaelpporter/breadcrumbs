import { Menu } from "obsidian";
import type { EdgeSortId } from "src/const/graph";
import { SIMPLE_EDGE_SORT_FIELDS } from "src/const/graph";
import { t } from "src/i18n";

const ORDERS = [1, -1] as const;

const SORT_FIELD_KEYS = {
	basename: "edge_sort.basename",
	basename_natural: "edge_sort.basename_natural",
	path: "edge_sort.path",
	path_natural: "edge_sort.path_natural",
	field: "edge_sort.field_label",
	explicit: "edge_sort.explicit_label",
} as const;

export const EdgeSortIdMenu = ({
	cb,
	value,
	exclude_fields,
}: {
	value: EdgeSortId;
	cb: (_: EdgeSortId) => void;
	exclude_fields?: EdgeSortId["field"][];
}) => {
	const menu = new Menu();

	ORDERS.forEach((order) => {
		menu.addItem((item) =>
			item
				.setTitle(
					t("edge_sort.order", {
						order:
							order === 1
								? t("edge_sort.order.asc")
								: t("edge_sort.order.desc"),
					}),
				)
				.setChecked(value.order === order)
				.onClick(() => {
					value.order = order;
					cb(value);
				}),
		);
	});

	menu.addSeparator();

	SIMPLE_EDGE_SORT_FIELDS.filter((f) => !exclude_fields?.includes(f)).forEach(
		(field) => {
			menu.addItem((item) =>
				item
					.setTitle(
						t("edge_sort.field", {
							field: t(SORT_FIELD_KEYS[field]),
						}),
					)
					.setChecked(value.field === field)
					.onClick(() => {
						value.field = field;
						cb(value);
					}),
			);
		},
	);

	return menu;
};
