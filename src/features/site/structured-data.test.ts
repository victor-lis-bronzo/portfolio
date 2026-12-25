import { expect, it } from "vitest";
import { profile } from "@/content/profile";
import { type Page, ROUTES } from "@/shared/i18n/routes";
import { LOCALES } from "@/shared/i18n/types";
import { structuredData } from "./structured-data";

const pages = Object.keys(ROUTES) as Page[];

it("todas as páginas falam da mesma pessoa, sem dados pessoais", () => {
	const ids = new Set<string>();
	for (const page of pages)
		for (const locale of LOCALES) {
			const data = structuredData(page, locale);
			const text = JSON.stringify(data);
			expect(text).not.toMatch(/undefined|@gmail|birthDate/);
			const nodes: Record<string, unknown>[] = data["@graph"];
			const person = nodes.find((node) => node["@type"] === "Person");
			expect(person).toMatchObject({ name: profile.name });
			ids.add(String(person?.["@id"]));
			expect(nodes[0]).toMatchObject({
				"@type": "ProfilePage",
				mainEntity: { "@id": person?.["@id"] },
			});
		}
	expect(ids.size).toBe(1);
});

it("artigos e projetos são de autoria da pessoa", () => {
	const works = structuredData("text", "pt")["@graph"].slice(3);
	expect(works.length).toBeGreaterThan(0);
	for (const work of works) expect(work).toHaveProperty("author");
});
