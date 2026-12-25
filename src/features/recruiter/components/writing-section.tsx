import { textWriting } from "@/features/site/text-content";
import { Badge } from "@/shared/components/ui/badge";
import { HTML_LANG } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { linkStyle, Section } from "./section";

/** Em UTC: "2026-08-25" não pode virar dia 24 no fuso do Brasil. */
const formatDate = (isoDate: string, locale: Locale) =>
	new Intl.DateTimeFormat(HTML_LANG[locale], {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(new Date(isoDate));

export function WritingSection({ locale }: { locale: Locale }) {
	const ui = UI_STRINGS[locale];

	return (
		<Section id="writing" title={ui.sectionWriting}>
			{textWriting(locale).map((item) => (
				<article key={item.id} className="rounded-lg border border-border p-4">
					<h3 className="text-lg font-semibold">{item.title}</h3>
					<p className="text-sm text-muted-foreground">
						{item.publishedAt ? (
							<time dateTime={item.publishedAt}>
								{formatDate(item.publishedAt, locale)}
							</time>
						) : (
							item.note
						)}
					</p>
					<p className="mt-2 leading-relaxed">{item.summary}</p>
					{item.tags.length > 0 ? (
						<ul className="mt-3 flex flex-wrap gap-2">
							{item.tags.map((tag) => (
								<li key={tag}>
									<Badge variant="outline">{tag}</Badge>
								</li>
							))}
						</ul>
					) : null}
					<p className="mt-4 text-sm">
						<a href={item.href} className={linkStyle}>
							{item.publishedAt ? ui.readArticle : ui.readPost}
						</a>
					</p>
				</article>
			))}
		</Section>
	);
}
