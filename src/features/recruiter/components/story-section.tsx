import { career } from "@/content/career";
import { textStory } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { linkStyle, Section } from "./section";

export function StorySection({ locale }: { locale: Locale }) {
	return (
		<Section id="story" title={UI_STRINGS[locale].sectionStory}>
			<ul className="space-y-1">
				{career.map(({ place, role, date }) => (
					<li key={place}>
						<strong className="font-semibold">{place}</strong>, {role[locale]},{" "}
						<span className="text-muted-foreground">{date[locale]}</span>
					</li>
				))}
			</ul>
			{textStory(locale).map(({ id, title, paragraphs, links }) => (
				<article key={id} className="pt-4">
					<h3 className="text-lg font-semibold">{title}</h3>
					{paragraphs.map((paragraph) => (
						<p key={paragraph} className="mt-2 leading-relaxed">
							{paragraph}
						</p>
					))}
					{links.map(({ label, href }) => (
						<p key={href} className="mt-2 text-sm">
							<a href={href} className={linkStyle}>
								{label}
							</a>
						</p>
					))}
				</article>
			))}
		</Section>
	);
}
