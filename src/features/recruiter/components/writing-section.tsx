import { textWriting } from "@/features/site/text-content";
import { HTML_LANG } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Section } from "./section";

/** Em UTC: "2026-08-25" não pode virar dia 24 no fuso do Brasil. */
const formatDate = (isoDate: string, locale: Locale) =>
	new Intl.DateTimeFormat(HTML_LANG[locale], {
		dateStyle: "medium",
		timeZone: "UTC",
	}).format(new Date(isoDate));

export function WritingSection({ locale }: { locale: Locale }) {
	return (
		<Section id="writing" ui={UI_STRINGS[locale]}>
			<ul className={`${styles.panel} ${styles.writing}`}>
				{textWriting(locale).map((item) => (
					<li key={item.id}>
						<p className={styles.soft}>
							{item.publishedAt ? (
								<time dateTime={item.publishedAt}>
									{formatDate(item.publishedAt, locale)}
								</time>
							) : (
								item.note
							)}
						</p>
						<div>
							<h3>
								<a href={item.href} className={styles.link}>
									{item.title}
								</a>
							</h3>
							<p>{item.summary}</p>
							{item.tags.length > 0 ? (
								<p className={styles.soft}>{item.tags.join(", ")}</p>
							) : null}
						</div>
					</li>
				))}
			</ul>
		</Section>
	);
}
