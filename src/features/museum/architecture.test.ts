// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";

// Quem pode importar quem. "content/types" são só os tipos do conteúdo.
const MAY_IMPORT: Record<string, string[]> = {
	content: ["content/types"],
	rules: ["content/types"],
	theme: [],
	kit: ["theme", "three"],
	objects: ["kit", "rules", "content/types", "three"],
	engine: ["objects", "kit", "theme", "rules", "content/types", "three"],
	react: [
		"engine",
		"theme",
		"rules",
		"content",
		"content/types",
		"react",
		"app",
	],
};
const MUSEUM = "src/features/museum/";
const folderOf = (layer: string) =>
	layer === "content" ? "src/content" : MUSEUM + layer;

function layerOf(target: string): string {
	if (target === "src/content/types") return "content/types";
	if (target.startsWith("src/content")) return "content";
	if (target.startsWith(MUSEUM))
		return target.slice(MUSEUM.length).split("/")[0];
	if (target === "src/shared/i18n/types") return "i18n";
	return target.startsWith("src/") ? "app" : target.split("/")[0];
}

function importsOf(file: string): string[] {
	const code = readFileSync(file, "utf8");
	const found = code.matchAll(
		/(?:\bfrom\s+|\bimport\s+|\bimport\(\s*)["']([^"']+)["']/g,
	);
	return [...found].map(([, name]) => {
		if (name.startsWith("@/")) return name.replace("@/", "src/");
		if (name.startsWith("."))
			return path.posix.join(path.posix.dirname(file), name);
		return name;
	});
}

it("cada camada só importa o que pode", () => {
	const violations = Object.entries(MAY_IMPORT).flatMap(([layer, allowed]) =>
		readdirSync(folderOf(layer), { recursive: true, encoding: "utf8" })
			.map((name) =>
				path.posix.join(folderOf(layer), name.replaceAll("\\", "/")),
			)
			.filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
			.flatMap((file) =>
				importsOf(file)
					.filter((target) => {
						const to = layerOf(target);
						return to !== layer && to !== "i18n" && !allowed.includes(to);
					})
					.map((target) => `${file} (${layer}) não pode importar ${target}`),
			),
	);
	expect(violations, `\n\n${violations.join("\n")}\n`).toEqual([]);
});
