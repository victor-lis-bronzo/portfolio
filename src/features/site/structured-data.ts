import { career } from "@/content/career";
import { profile } from "@/content/profile";
import { profile as details } from "@/core/data/profile";
import { skills } from "@/core/data/skills";
import { HTML_LANG, type Page, ROUTES } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import { SITE_URL } from "@/shared/lib/site-config";
import { pageDescription, pageTitle } from "./metadata";
import { localName, textProjects, textWriting } from "./text-content";

/** O mesmo @id em todas as páginas diz que é sempre a mesma pessoa. */
const PERSON = `${SITE_URL}/#person`;
const WEBSITE = `${SITE_URL}/#website`;

const places = (type: string, steps: typeof career) =>
	steps.map(({ place }) => ({ "@type": type, name: place }));

/** Quem é a pessoa, em schema.org. Só com o que já está visível no site. */
export function structuredData(page: Page, locale: Locale) {
	const url = SITE_URL + ROUTES[page][locale];
	const person = {
		"@type": "Person",
		"@id": PERSON,
		name: profile.name,
		alternateName: ["victorlisbronzo", "victor-lis-bronzo"],
		jobTitle: profile.jobTitle[locale],
		description: details.summary[locale],
		// No mural da carreira, a moldura "goal" marca o emprego atual.
		worksFor: places(
			"Organization",
			career.filter(({ frame }) => frame === "goal"),
		),
		alumniOf: places(
			"EducationalOrganization",
			career.filter(({ school }) => school === "done"),
		),
		affiliation: places(
			"EducationalOrganization",
			career.filter(({ school }) => school === "attending"),
		),
		url: SITE_URL,
		...(profile.photo && { image: `${SITE_URL}/museum/${profile.photo}` }),
		sameAs: [profile.github, profile.linkedin, ...(profile.elsewhere ?? [])],
		knowsAbout: skills.map(({ name }) => localName(name, locale)),
	};
	const profilePage = {
		"@type": "ProfilePage",
		"@id": `${url}#page`,
		url,
		name: pageTitle(page, locale),
		description: pageDescription(page, locale),
		inLanguage: HTML_LANG[locale],
		dateModified: profile.updatedAt,
		isPartOf: { "@id": WEBSITE },
		mainEntity: { "@id": PERSON },
	};
	const website = {
		"@type": "WebSite",
		"@id": WEBSITE,
		url: SITE_URL,
		name: profile.name,
		inLanguage: Object.values(HTML_LANG),
		publisher: { "@id": PERSON },
	};
	// Projetos e artigos só entram na página que os mostra.
	const works =
		page === "home"
			? []
			: [
					...textWriting(locale).map((item) => ({
						"@type": item.publishedAt ? "Article" : "CreativeWork",
						...(item.publishedAt
							? { headline: item.title, datePublished: item.publishedAt }
							: { name: item.title }),
						description: item.summary,
						url: item.href,
						// Os artigos têm versão em cada idioma; os posts, só em português.
						inLanguage: HTML_LANG[item.publishedAt ? locale : "pt"],
						author: { "@id": PERSON },
					})),
					...textProjects(locale).map(
						({ title, summary, repoHref, photo }) => ({
							"@type": "SoftwareSourceCode",
							name: title,
							description: summary,
							...(repoHref && { codeRepository: repoHref }),
							...(photo && { image: SITE_URL + photo }),
							author: { "@id": PERSON },
						}),
					),
				];
	return {
		"@context": "https://schema.org",
		"@graph": [profilePage, person, website, ...works],
	};
}
