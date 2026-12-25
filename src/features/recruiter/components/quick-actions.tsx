import type { Profile } from "@/core/data/profile";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { CopyEmailButton } from "./copy-email-button";
import { linkStyle, Section } from "./section";

export function QuickActions({
	profile,
	locale,
}: {
	profile: Profile;
	locale: Locale;
}) {
	const ui = UI_STRINGS[locale];
	const links = [
		{ href: `mailto:${profile.email}`, label: profile.email },
		{ href: profile.githubHref, label: "GitHub" },
		{ href: profile.linkedinHref, label: "LinkedIn" },
		...profile.elsewhere.map((href) => ({
			href,
			label: new URL(href).hostname.replace(/^www\./, ""),
		})),
	];

	return (
		<Section id="contact" title={ui.sectionContact}>
			<div className="flex flex-wrap items-center gap-4 text-sm">
				<a href={profile.cvHref} download className={linkStyle}>
					{ui.downloadCv}
				</a>
				{links.map(({ href, label }) => (
					// rel="me": este perfil e este site são da mesma pessoa.
					<a key={href} href={href} rel="me" className={linkStyle}>
						{label}
					</a>
				))}
				<CopyEmailButton email={profile.email} locale={locale} />
			</div>
		</Section>
	);
}
