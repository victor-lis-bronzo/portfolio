import { render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { axe } from "vitest-axe";
import { museum } from "@/content";
import { articles } from "@/core/data/articles";
import { inLocale } from "@/features/museum/rules/text";
import { textProjects, textWriting } from "@/features/site/text-content";
import { LOCALES } from "@/shared/i18n/types";
import { RecruiterPage } from "./recruiter-page";

it.each(LOCALES)("em %s, tudo que está no museu está no texto", (locale) => {
	const { container } = render(<RecruiterPage locale={locale} />);
	const main = within(screen.getByRole("main"));
	const links = main.getAllByRole("link").map((a) => a.getAttribute("href"));
	// Um artigo aparece com o endereço do idioma da página.
	const inThisLanguage = (link: string) =>
		articles.find(({ href }) => href.pt === link)?.href[locale] ?? link;
	for (const { gallery, object } of museum.rooms) {
		for (const { link } of gallery ?? [])
			if (link)
				expect(links.map((href) => href?.toLowerCase())).toContain(
					inThisLanguage(link).toLowerCase(),
				);
		if (object?.kind === "event-book")
			for (const { name } of object.events)
				expect(container).toHaveTextContent(inLocale(name, locale));
	}
	for (const list of [
		textProjects(locale).map(({ repoHref }) => repoHref),
		textWriting(locale).map(({ href }) => href),
	])
		expect(new Set(list).size).toBe(list.length);
	expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
});

it("não tem problema de acessibilidade", async () => {
	const { container } = render(<RecruiterPage locale="pt" />);
	expect((await axe(container)).violations).toEqual([]);
});
