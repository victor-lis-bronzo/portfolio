import Image from "next/image";
import { profile } from "@/core/data/profile";
import { type TextProject, textProjects } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Section } from "./section";

export function ProjectsSection({ locale }: { locale: Locale }) {
	const ui = UI_STRINGS[locale];
	const projects = textProjects(locale);

	const card = (project: TextProject) => (
		<li key={project.id} className={styles.panel}>
			{project.photo ? (
				<Image
					src={project.photo}
					alt={`${project.title}, ${ui.projectBy} ${profile.name}`}
					width={720}
					height={440}
				/>
			) : null}
			<h3>{project.title}</h3>
			{project.role ? <p className={styles.soft}>{project.role}</p> : null}
			<p>{project.summary}</p>
			{project.impact ? (
				<p>
					<strong>{project.impact}</strong>
				</p>
			) : null}
			{project.stack.length > 0 ? (
				<p className={styles.soft}>{project.stack.join(", ")}</p>
			) : null}
			<p className={styles.links}>
				{project.href ? (
					<a href={project.href} className={styles.link}>
						{ui.viewProject}
					</a>
				) : null}
				{project.repoHref ? (
					<a href={project.repoHref} className={styles.link}>
						{ui.viewSource}
					</a>
				) : null}
			</p>
		</li>
	);

	return (
		<Section id="projects" ui={ui}>
			<ul className={styles.projects}>
				{projects.filter(({ photo }) => photo).map(card)}
			</ul>
			<ul className={`${styles.projects} ${styles.small}`}>
				{projects.filter(({ photo }) => !photo).map(card)}
			</ul>
		</Section>
	);
}
