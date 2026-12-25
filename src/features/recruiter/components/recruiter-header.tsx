import { profile } from "@/core/data/profile";
import { HTML_LANG, ROUTES } from "@/shared/i18n/routes";
import { LOCALES, type Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";

export function RecruiterHeader({ locale }: { locale: Locale }) {
	const ui = UI_STRINGS[locale];
	return (
		<header className={styles.top}>
			<strong>{profile.name}</strong>
			{/* <a>, e não Link: o museu muda o endereço e o idioma da página por
			    conta própria, e o "voltar" do navegador precisa recarregá-la. */}
			<a href={ROUTES.home[locale]} className={styles.link}>
				{ui.openMuseum}
			</a>
			{/* Cada idioma é uma página, então a troca é um link comum. */}
			<nav aria-label={ui.localeToggleLabel}>
				{LOCALES.map((option) => (
					<a
						key={option}
						href={ROUTES.text[option]}
						hrefLang={HTML_LANG[option]}
						aria-current={option === locale ? "page" : undefined}
					>
						{option.toUpperCase()}
					</a>
				))}
			</nav>
		</header>
	);
}
