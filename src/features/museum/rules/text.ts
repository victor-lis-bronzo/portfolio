import type { Text } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";

/** Um nome pode ser igual nos dois idiomas ("LangClips") ou ter tradução. */
export const inLocale = (text: Text, locale: Locale): string =>
	typeof text === "string" ? text : text[locale];
