// @vitest-environment node
import { readdirSync } from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import { contentProblems } from "@/features/museum/rules/content-problems";
import { museum } from ".";

const filesIn = (folder: string) =>
	new Set(
		readdirSync(folder, { recursive: true, withFileTypes: true })
			.filter((entry) => entry.isFile())
			.map((entry) =>
				path
					.relative(folder, path.join(entry.parentPath, entry.name))
					.replaceAll("\\", "/"),
			),
	);

it("o conteúdo do museu está completo e os arquivos existem", () => {
	const problems = contentProblems(
		museum,
		filesIn("public/museum"),
		// Além dos arquivos, a página do recrutador também pode ser um link.
		filesIn("public").add("recruiter"),
	);
	expect(problems, `\n\n${problems.join("\n")}\n`).toEqual([]);
});
