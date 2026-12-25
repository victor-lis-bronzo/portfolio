import { profile } from "@/core/data/profile";
import { JsonLd } from "@/features/site/json-ld";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { ContactSection } from "./components/contact-section";
import { EventsSection } from "./components/events-section";
import { HeroSection } from "./components/hero-section";
import { ProjectsSection } from "./components/projects-section";
import { RecruiterHeader } from "./components/recruiter-header";
import { SectionNav } from "./components/section-nav";
import { SkillsSection } from "./components/skills-section";
import { StorySection } from "./components/story-section";
import { WritingSection } from "./components/writing-section";
import styles from "./recruiter.module.css";

/**
 * O museu em texto. É daqui que os buscadores leem quase tudo sobre a pessoa:
 * o que entra em src/content aparece aqui sem mexer nesta página.
 */
export function RecruiterPage({ locale }: { locale: Locale }) {
	return (
		<div className={styles.page}>
			<JsonLd page="text" locale={locale} />
			<RecruiterHeader locale={locale} />
			<main>
				<div className={styles.wall}>
					<HeroSection profile={profile} locale={locale} />
					<SectionNav ui={UI_STRINGS[locale]} />
					<StorySection locale={locale} />
					<SkillsSection locale={locale} />
					<ProjectsSection locale={locale} />
					<WritingSection locale={locale} />
					<EventsSection locale={locale} />
				</div>
				<ContactSection profile={profile} locale={locale} />
			</main>
		</div>
	);
}
