import type { Locale } from "./types";

/**
 * Labels of the recruiter page. What describes Victor's work lives in
 * `core/data`; the museum has its own strings in `features/museum/react`.
 */
export interface UiStrings {
	openMuseum: string;
	localeToggleLabel: string;
	sectionsLabel: string;
	allSkills: string;
	sectionSkills: string;
	sectionProjects: string;
	sectionStory: string;
	sectionWriting: string;
	sectionEvents: string;
	sectionContact: string;
	downloadCv: string;
	copyEmail: string;
	emailCopied: string;
	projectBy: string;
	viewProject: string;
	viewSource: string;
	skillCategoryFrontend: string;
	skillCategoryBackend: string;
	skillCategoryDatabase: string;
	skillCategoryDevops: string;
	skillCategoryIot: string;
	skillCategoryLanguage: string;
}

export const UI_STRINGS: Record<Locale, UiStrings> = {
	en: {
		openMuseum: "3D museum",
		localeToggleLabel: "Language",
		sectionsLabel: "On this page",
		allSkills: "Everything I work with",
		sectionSkills: "Skills",
		sectionProjects: "Projects",
		sectionStory: "My path",
		sectionWriting: "Articles and posts",
		sectionEvents: "Events",
		sectionContact: "Contact",
		downloadCv: "Download résumé",
		copyEmail: "Copy e-mail",
		emailCopied: "Copied!",
		projectBy: "project by",
		viewProject: "Open the project",
		viewSource: "View the source",
		skillCategoryFrontend: "Frontend",
		skillCategoryBackend: "Backend",
		skillCategoryDatabase: "Databases",
		skillCategoryDevops: "DevOps",
		skillCategoryIot: "IoT",
		skillCategoryLanguage: "Languages",
	},
	pt: {
		openMuseum: "Museu 3D",
		localeToggleLabel: "Idioma",
		sectionsLabel: "Nesta página",
		allSkills: "Tudo com que trabalho",
		sectionSkills: "Ferramentas",
		sectionProjects: "Projetos",
		sectionStory: "Trajetória",
		sectionWriting: "Artigos e posts",
		sectionEvents: "Eventos",
		sectionContact: "Contato",
		downloadCv: "Baixar currículo",
		copyEmail: "Copiar e-mail",
		emailCopied: "Copiado!",
		projectBy: "projeto de",
		viewProject: "Abrir o projeto",
		viewSource: "Ver o código-fonte",
		skillCategoryFrontend: "Frontend",
		skillCategoryBackend: "Backend",
		skillCategoryDatabase: "Bancos de dados",
		skillCategoryDevops: "DevOps",
		skillCategoryIot: "IoT",
		skillCategoryLanguage: "Linguagens",
	},
};
