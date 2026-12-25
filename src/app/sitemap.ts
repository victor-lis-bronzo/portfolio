import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { languagesOf } from "@/features/site/metadata";
import { textProjects } from "@/features/site/text-content";
import { type Page, ROUTES } from "@/shared/i18n/routes";
import { LOCALES } from "@/shared/i18n/types";
import { SITE_URL } from "@/shared/lib/site-config";

/** Só as imagens que estão no HTML da página, e não as desenhadas em 3D. */
const photosOf = (page: Page) =>
	page === "home"
		? []
		: [
				profile.photo && `/museum/${profile.photo}`,
				...textProjects("en").map(({ photo }) => photo),
			].flatMap((path) => (path ? [SITE_URL + path] : []));

export default function sitemap(): MetadataRoute.Sitemap {
	return (Object.keys(ROUTES) as Page[]).flatMap((page) =>
		LOCALES.map((locale) => ({
			url: SITE_URL + ROUTES[page][locale],
			// A data do conteúdo, e não a do deploy: data falsa faz o Google ignorá-la.
			lastModified: profile.updatedAt,
			alternates: { languages: languagesOf(page) },
			images: photosOf(page),
		})),
	);
}
