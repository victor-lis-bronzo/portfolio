import { textEvents } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { linkStyle, Section } from "./section";

export function EventsSection({ locale }: { locale: Locale }) {
	const { intro, events } = textEvents(locale);
	if (events.length === 0) return null;

	return (
		<Section id="events" title={UI_STRINGS[locale].sectionEvents}>
			{intro.map((paragraph) => (
				<p key={paragraph} className="leading-relaxed">
					{paragraph}
				</p>
			))}
			<ul className="grid gap-2 sm:grid-cols-2">
				{events.map(({ id, name, year, link }) => (
					<li key={id}>
						{link ? (
							<a href={link} className={linkStyle}>
								{name}
							</a>
						) : (
							name
						)}
						{year ? (
							<span className="text-muted-foreground"> {year}</span>
						) : null}
					</li>
				))}
			</ul>
		</Section>
	);
}
