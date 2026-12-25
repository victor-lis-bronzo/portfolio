import type { Locale } from "./types";

/** Cada idioma tem seu endereço: é assim que os buscadores veem os dois. */
export const ROUTES = {
	home: { en: "/", pt: "/pt" },
	text: { en: "/recruiter", pt: "/pt/recruiter" },
} as const satisfies Record<string, Record<Locale, string>>;

export type Page = keyof typeof ROUTES;

export const HTML_LANG: Record<Locale, string> = { en: "en", pt: "pt-BR" };
