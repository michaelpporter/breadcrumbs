import * as obsidian from "obsidian";
import type { MessageKey } from "./en";
import { en } from "./en";
import { zh } from "./zh";

export type Locale = "en" | "zh";
export type LanguageSetting = "auto" | Locale;
export type MessageParams = Record<string, unknown>;

let language_setting: LanguageSetting = "auto";

/** Set the language chosen in plugin settings. "auto" follows Obsidian. */
export function set_language_setting(language: LanguageSetting | undefined) {
	language_setting =
		language === "zh" || language === "en" ? language : "auto";
}

function detect_obsidian_language(): string {
	const any_obsidian = obsidian as unknown as {
		getLanguage?: () => string;
	};

	if (typeof any_obsidian.getLanguage === "function") {
		try {
			return any_obsidian.getLanguage();
		} catch {
			// Fall through to the storage / English fallback.
		}
	}

	// Obsidian keeps its language in localStorage. Non-Obsidian environments
	// (unit tests) don't have it, so they fall back to English.
	try {
		const storage =
			typeof window !== "undefined" ? window.localStorage : undefined;
		return storage?.getItem("language") ?? "en";
	} catch {
		return "en";
	}
}

/** Resolve the active locale from the setting and Obsidian's own language. */
export function get_locale(): Locale {
	if (language_setting !== "auto") return language_setting;

	return detect_obsidian_language().toLowerCase().startsWith("zh")
		? "zh"
		: "en";
}

export function interpolate(template: string, params?: MessageParams): string {
	if (!params) return template;

	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		key in params ? String(params[key]) : match,
	);
}

/** Translate a message key, falling back to English when a translation is missing. */
export function t(key: MessageKey, params?: MessageParams): string {
	const template = get_locale() === "zh" ? (zh[key] ?? en[key]) : en[key];
	return interpolate(template ?? key, params);
}
