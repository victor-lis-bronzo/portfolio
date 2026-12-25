import { expect, it } from "vitest";
import { withoutTrailingSlash } from "./site-config";

it("a barra no fim do endereço não gera links com //", () => {
	expect(withoutTrailingSlash("https://example.com/")).toBe(
		"https://example.com",
	);
	expect(withoutTrailingSlash("https://example.com")).toBe(
		"https://example.com",
	);
});
