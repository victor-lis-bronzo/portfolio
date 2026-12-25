import { career } from "@/content/career";
import { textStory } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Item, Section } from "./section";

function Emblem({ item, frame }: { item: string; frame: string }) {
	return (
		<span
			className={styles.emblem}
			style={{
				backgroundImage: `url(/museum/textures/frame_${frame}.png)`,
			}}
		>
			<Item name={item} />
		</span>
	);
}

export function StorySection({ locale }: { locale: Locale }) {
	return (
		<Section id="story" ui={UI_STRINGS[locale]}>
			<ol className={styles.career}>
				{career.map(({ place, role, date, item, frame = "task" }) => (
					<li key={place}>
						<Emblem item={item} frame={frame} />
						<div>
							<strong>{place}</strong>
							<p>{role[locale]}</p>
							<p className={styles.soft}>{date[locale]}</p>
						</div>
					</li>
				))}
			</ol>
			{/* O trabalho mais recente primeiro: é o que o recrutador procura. */}
			<div className={styles.story}>
				{textStory(locale)
					.reverse()
					.map(({ id, title, paragraphs, links }) => (
						<article key={id}>
							<h3>{title}</h3>
							{paragraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
							{links.map(({ label, href }) => (
								<a key={href} href={href} className={styles.link}>
									{label}
								</a>
							))}
						</article>
					))}
			</div>
		</Section>
	);
}
