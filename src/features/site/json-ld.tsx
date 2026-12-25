import type { Page } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import { structuredData } from "./structured-data";

export function JsonLd({ page, locale }: { page: Page; locale: Locale }) {
	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD de dados estáticos, com `<` escapado
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(structuredData(page, locale)).replace(
					/</g,
					"\\u003c",
				),
			}}
		/>
	);
}
