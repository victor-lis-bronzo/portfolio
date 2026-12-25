import { Geist } from "next/font/google";
import { HTML_LANG } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import "@/app/globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });

/** O <html> de cada idioma. Cada um tem o seu para o `lang` ser o certo. */
export function RootDocument({
	locale,
	children,
}: {
	locale: Locale;
	children: React.ReactNode;
}) {
	return (
		<html lang={HTML_LANG[locale]} className={sans.variable}>
			<body>{children}</body>
		</html>
	);
}
