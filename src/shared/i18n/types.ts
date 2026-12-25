/**
 * The two languages the whole site is authored in. Each one has
 * its own addresses, listed in `routes.ts`.
 */
export type Locale = "en" | "pt";

export const LOCALES: readonly Locale[] = ["en", "pt"] as const;

/**
 * A content value that exists in both languages.
 *
 * Applied only to fields that carry meaning for the reader — titles, prose,
 * labels. Never to `id`s, `href`s, or technical enums, which stay language
 * agnostic so links and lookups keep working across a locale switch.
 */
export type Localized<T = string> = { en: T; pt: T };
