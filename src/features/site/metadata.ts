import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { HTML_LANG, type Page, ROUTES } from "@/shared/i18n/routes";
import type { Locale, Localized } from "@/shared/i18n/types";
import { SITE_URL } from "@/shared/lib/site-config";

/**
 * Prova ao Google Search Console que o site é seu. Não é segredo, e tem de
 * continuar aqui: sem ela, o Google retira a verificação.
 */
const GOOGLE_SITE_VERIFICATION = "O6-wVoa3s_FoOMzJjFE9McizepCTS0bzXqReddaGsyE";

export const TITLES: Record<Page, Localized> = {
	home: {
		en: `${profile.name} | ${profile.role.en}`,
		pt: `${profile.name} | ${profile.role.pt}`,
	},
	text: {
		en: `${profile.name}: résumé, projects and writing`,
		pt: `${profile.name}: currículo, projetos e artigos`,
	},
};

const DESCRIPTION: Record<Page, Localized> = {
	home: {
		en: `${profile.name}. ${profile.role.en}. A 3D museum with my career, projects, articles and events.`,
		pt: `${profile.name}. ${profile.role.pt}. Um museu 3D com minha carreira, projetos, artigos e eventos.`,
	},
	text: {
		en: `Who ${profile.name} is: career, projects, articles, posts and tech events. ${profile.role.en}.`,
		pt: `Quem é ${profile.name}: carreira, projetos, artigos, posts e eventos de tecnologia. ${profile.role.pt}.`,
	},
};

export const pageTitle = (page: Page, locale: Locale) => TITLES[page][locale];
export const pageDescription = (page: Page, locale: Locale) =>
	DESCRIPTION[page][locale];

/** O endereço de cada idioma, mais o que vale para os outros. */
export const languagesOf = (page: Page) => ({
	[HTML_LANG.en]: SITE_URL + ROUTES[page].en,
	[HTML_LANG.pt]: SITE_URL + ROUTES[page].pt,
	"x-default": SITE_URL + ROUTES[page].en,
});

export function pageMetadata(page: Page, locale: Locale): Metadata {
	const title = pageTitle(page, locale);
	const description = pageDescription(page, locale);
	const url = SITE_URL + ROUTES[page][locale];
	return {
		title,
		description,
		authors: [{ name: profile.name, url: SITE_URL }],
		creator: profile.name,
		alternates: { canonical: url, languages: languagesOf(page) },
		openGraph: {
			type: "profile",
			firstName: "Victor",
			lastName: "Lis Bronzo",
			siteName: profile.name,
			title,
			description,
			url,
			images: [
				{
					url: `${SITE_URL}/share.png`,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
			locale: locale === "pt" ? "pt_BR" : "en_US",
			alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
		},
		twitter: { card: "summary_large_image" },
		verification: { google: GOOGLE_SITE_VERIFICATION },
	};
}
