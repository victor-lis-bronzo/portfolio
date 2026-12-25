import Image from "next/image";
import type { Profile } from "@/core/data/profile";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";

export function HeroSection({
	profile,
	locale,
}: {
	profile: Profile;
	locale: Locale;
}) {
	return (
		<section aria-labelledby="about" className={styles.hero}>
			{profile.photoHref ? (
				<Image
					src={profile.photoHref}
					alt={profile.name}
					width={220}
					height={220}
					priority
					className={styles.frame}
				/>
			) : null}
			<div className={styles.who}>
				<h1 id="about">{profile.name}</h1>
				<p className={styles.role}>{profile.role[locale]}</p>
			</div>
			<div className={styles.about}>
				<p>{profile.summary[locale]}</p>
				{profile.location ? (
					<p className={styles.soft}>{profile.location[locale]}</p>
				) : null}
				<div className={styles.actions}>
					<a href={profile.cvHref} download className={styles.primary}>
						{UI_STRINGS[locale].downloadCv}
					</a>
					{/* rel="me": estes perfis e este site são da mesma pessoa. */}
					<a href={profile.linkedinHref} rel="me">
						LinkedIn
					</a>
					<a href={profile.githubHref} rel="me">
						GitHub
					</a>
					<a href="#contact">{UI_STRINGS[locale].sectionContact}</a>
				</div>
			</div>
		</section>
	);
}
