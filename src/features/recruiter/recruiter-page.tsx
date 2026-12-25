import { profile } from "@/core/data/profile";
import { skills } from "@/core/data/skills";
import { JsonLd } from "@/features/site/json-ld";
import type { Locale } from "@/shared/i18n/types";
import { EventsSection } from "./components/events-section";
import { HeroSection } from "./components/hero-section";
import { ProjectsSection } from "./components/projects-section";
import { QuickActions } from "./components/quick-actions";
import { RecruiterHeader } from "./components/recruiter-header";
import { SkillBadgeList } from "./components/skill-badge-list";
import { StorySection } from "./components/story-section";
import { WritingSection } from "./components/writing-section";

/**
 * O museu em texto. É daqui que os buscadores leem quase tudo sobre a pessoa:
 * o que entra em src/content aparece aqui sem mexer nesta página.
 */
export function RecruiterPage({ locale }: { locale: Locale }) {
	return (
		<div className="flex min-h-dvh w-full flex-col">
			<JsonLd page="text" locale={locale} />
			<RecruiterHeader locale={locale} />
			<main className="w-full flex-1">
				<HeroSection profile={profile} locale={locale} />
				<StorySection locale={locale} />
				<SkillBadgeList skills={skills} locale={locale} />
				<ProjectsSection locale={locale} />
				<WritingSection locale={locale} />
				<EventsSection locale={locale} />
				<QuickActions profile={profile} locale={locale} />
			</main>
		</div>
	);
}
