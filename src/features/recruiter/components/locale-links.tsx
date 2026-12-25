import { HTML_LANG, ROUTES } from "@/shared/i18n/routes";
import { LOCALES, type Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";

/** EN/PT. Cada idioma é uma página, então a troca é um link comum. */
export function LocaleLinks({ locale }: { locale: Locale }) {
	return (
		<nav
			aria-label={UI_STRINGS[locale].localeToggleLabel}
			className="inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5"
		>
			{LOCALES.map((option) => (
				<a
					key={option}
					href={ROUTES.text[option]}
					hrefLang={HTML_LANG[option]}
					aria-current={option === locale ? "page" : undefined}
					className="grid min-h-7 min-w-8 place-items-center rounded-md px-2 text-xs font-semibold text-foreground/70 hover:text-foreground aria-[current]:bg-primary aria-[current]:text-primary-foreground"
				>
					{option.toUpperCase()}
				</a>
			))}
		</nav>
	);
}
