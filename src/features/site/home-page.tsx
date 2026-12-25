import { Archivo, Jersey_10 } from "next/font/google";
import { Museum } from "@/features/museum/react/museum";
import type { Locale } from "@/shared/i18n/types";
import { JsonLd } from "./json-ld";
import { TITLES } from "./metadata";

const text = Archivo({ variable: "--font-museum", subsets: ["latin"] });
const pixel = Jersey_10({
	weight: "400",
	variable: "--font-museum-pixel",
	subsets: ["latin"],
});

export function HomePage({ locale }: { locale: Locale }) {
	return (
		<main className={`${text.variable} ${pixel.variable}`}>
			<JsonLd page="home" locale={locale} />
			<Museum initialLocale={locale} titles={TITLES.home} />
		</main>
	);
}
