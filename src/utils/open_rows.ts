/** Whether each collapsible row is open, by its `data-bc-row` key. */
export type OpenRows = Map<string, boolean>;

/** Record which rows are open, so a view can restore them after a refresh. */
export const read_open_rows = (root: HTMLElement): OpenRows =>
	new Map(
		Array.from(
			root.querySelectorAll<HTMLDetailsElement>("details[data-bc-row]"),
			(el) => [el.dataset.bcRow!, el.open] as const,
		),
	);
