import { expect, it } from "vitest";
import { profile } from "@/content/profile";
import { SITE_URL } from "@/shared/lib/site-config";
import sitemap from "./sitemap";

it("lista cada página nos dois idiomas, uma apontando para a outra", () => {
	const entries = sitemap();
	expect(entries.map(({ url }) => url.replace(SITE_URL, ""))).toEqual([
		"/",
		"/pt",
		"/recruiter",
		"/pt/recruiter",
	]);
	const urls = entries.map(({ url }) => url);
	for (const { url, alternates, lastModified, images } of entries) {
		const languages = Object.values(alternates?.languages ?? {});
		expect(languages).toContain(url);
		for (const other of languages) expect(urls).toContain(other);
		expect(lastModified).toBe(profile.updatedAt);
		// Um "//" no meio do endereço já fez o sitemap apontar para o lugar errado.
		for (const address of [url, ...(images ?? [])])
			expect(address.replace("://", "")).not.toContain("//");
	}
});
