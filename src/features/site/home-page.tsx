import { Museum } from "@/features/museum/react/museum";
import type { Locale } from "@/shared/i18n/types";
import { JsonLd } from "./json-ld";
import { TITLES } from "./metadata";

export function HomePage({ locale }: { locale: Locale }) {
	return (
		<main>
			<JsonLd page="home" locale={locale} />
			<Museum initialLocale={locale} titles={TITLES.home} />
		</main>
	);
}
