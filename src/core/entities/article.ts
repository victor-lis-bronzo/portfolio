import type { Localized } from "@/shared/i18n/types";

export interface Article {
	id: string;
	title: Localized;
	summary: Localized;
	/** Cada artigo foi publicado nos dois idiomas. */
	href: Localized;
	/** AAAA-MM-DD, ou uma data por idioma. */
	publishedAt: string | Localized;
	tags?: string[];
}
