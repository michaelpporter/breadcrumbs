import { afterEach, describe, expect, test } from "vitest";
import { en } from "src/i18n/en";
import { get_locale, interpolate, set_language_setting, t } from "src/i18n";
import { zh } from "src/i18n/zh";

afterEach(() => {
	set_language_setting("auto");
});

describe("i18n", () => {
	test("en / zh dictionaries have the same keys and no empty values", () => {
		expect(Object.keys(zh).sort()).toStrictEqual(Object.keys(en).sort());
		for (const [key, value] of Object.entries({ ...en, ...zh })) {
			expect(value, key).not.toBe("");
		}
	});

	test("falls back to English when the locale is en", () => {
		set_language_setting("en");
		expect(get_locale()).toBe("en");
		expect(t("common.save")).toBe("Save");
	});

	test("returns Chinese when the locale is zh", () => {
		set_language_setting("zh");
		expect(get_locale()).toBe("zh");
		expect(t("common.save")).toBe("保存");
		expect(t("settings.tab.page.edge_fields.name")).toBe("边字段");
	});

	test("interpolates named parameters", () => {
		set_language_setting("en");
		expect(
			t("commands.jump_field.name", { label: "up" }),
		).toBe("Jump to first neighbour by field:up");

		set_language_setting("zh");
		expect(t("commands.jump_field.name", { label: "up" })).toBe(
			"按字段跳转到第一个相邻笔记：up",
		);
	});

	test("interpolate keeps unknown placeholders untouched", () => {
		expect(interpolate("a {known} {unknown}", { known: 1 })).toBe(
			"a 1 {unknown}",
		);
	});
});
