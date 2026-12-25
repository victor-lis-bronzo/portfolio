import type { Profile } from "@/core/data/profile";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { CopyEmailButton } from "./copy-email-button";
import { Section } from "./section";

/** O fim da página é o chão da sala: o contato fica numa placa sobre ele. */
export function ContactSection({
	profile,
	locale,
}: {
	profile: Profile;
	locale: Locale;
}) {
	const ui = UI_STRINGS[locale];
	const links = [
		{ href: profile.linkedinHref, label: "LinkedIn" },
		{ href: profile.githubHref, label: "GitHub" },
		...profile.elsewhere.map((href) => ({
			href,
			label: new URL(href).hostname.replace(/^www\./, ""),
		})),
	];

	return (
		<div className={styles.floor}>
			<Section id="contact" ui={ui}>
				<p className={styles.email}>
					<a href={`mailto:${profile.email}`} className={styles.link}>
						{profile.email}
					</a>
				</p>
				<div className={styles.actions}>
					<a href={profile.cvHref} download className={styles.primary}>
						{ui.downloadCv}
					</a>
					<CopyEmailButton email={profile.email} locale={locale} />
					{links.map(({ href, label }) => (
						<a key={href} href={href} rel="me">
							{label}
						</a>
					))}
				</div>
			</Section>
		</div>
	);
}
