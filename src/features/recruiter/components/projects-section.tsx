import Image from "next/image";
import { profile } from "@/core/data/profile";
import { textProjects } from "@/features/site/text-content";
import { Badge } from "@/shared/components/ui/badge";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { linkStyle, Section } from "./section";

export function ProjectsSection({ locale }: { locale: Locale }) {
	const ui = UI_STRINGS[locale];

	return (
		<Section id="projects" title={ui.sectionProjects}>
			{textProjects(locale).map((project) => (
				<article
					key={project.id}
					className="rounded-lg border border-border p-4"
				>
					<h3 className="text-lg font-semibold">{project.title}</h3>
					{project.role ? (
						<p className="text-sm text-muted-foreground">{project.role}</p>
					) : null}
					{project.photo ? (
						<Image
							src={project.photo}
							alt={`${project.title}, ${ui.projectBy} ${profile.name}`}
							width={640}
							height={391}
							className="mt-3 aspect-[18/11] w-full rounded-md object-cover object-top"
						/>
					) : null}
					<p className="mt-2 leading-relaxed">{project.summary}</p>
					{project.impact ? (
						<p className="mt-2 text-sm font-medium">{project.impact}</p>
					) : null}
					{project.stack.length > 0 ? (
						<ul className="mt-3 flex flex-wrap gap-2">
							{project.stack.map((tech) => (
								<li key={tech}>
									<Badge variant="outline">{tech}</Badge>
								</li>
							))}
						</ul>
					) : null}
					<div className="mt-4 flex flex-wrap gap-4 text-sm">
						{project.href ? (
							<a href={project.href} className={linkStyle}>
								{ui.viewProject}
							</a>
						) : null}
						{project.repoHref ? (
							<a href={project.repoHref} className={linkStyle}>
								{ui.viewSource}
							</a>
						) : null}
					</div>
				</article>
			))}
		</Section>
	);
}
