import Image from "next/image";
import { textEvents } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Section } from "./section";

export function EventsSection({ locale }: { locale: Locale }) {
	const { intro, events } = textEvents(locale);
	if (events.length === 0) return null;

	return (
		<Section id="events" ui={UI_STRINGS[locale]}>
			{intro.map((paragraph) => (
				<p key={paragraph}>{paragraph}</p>
			))}
			<ul className={styles.events}>
				{events.map(({ id, name, year, photo, link }) => (
					<li key={id}>
						{photo ? (
							<Image
								src={photo}
								alt=""
								width={320}
								height={240}
								className={styles.frame}
							/>
						) : null}
						{link ? (
							<a href={link} className={styles.link}>
								{name}
							</a>
						) : (
							name
						)}
						{year ? <span className={styles.soft}> {year}</span> : null}
					</li>
				))}
			</ul>
		</Section>
	);
}
