import type { Locale } from "./types";

/**
 * Labels of the recruiter page. What describes Victor's work lives in
 * `core/data`; the museum has its own strings in `features/museum/react`.
 */
export interface UiStrings {
	openMuseum: string;
	localeToggleLabel: string;
	localeEnglish: string;
	localePortuguese: string;
	sectionSkills: string;
	sectionProjects: string;
	sectionArticles: string;
	sectionContact: string;
	downloadCv: string;
	copyEmail: string;
	emailCopied: string;
	viewProject: string;
	viewSource: string;
	readArticle: string;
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
		localeEnglish: "EN",
		localePortuguese: "PT",
		sectionSkills: "Skills",
		sectionProjects: "Projects",
		sectionArticles: "Writing",
		sectionContact: "Contact",
		downloadCv: "Download résumé",
		copyEmail: "Copy e-mail",
		emailCopied: "Copied!",
		viewProject: "Open the project",
		viewSource: "View the source",
		readArticle: "Read the article",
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
		localeEnglish: "EN",
		localePortuguese: "PT",
		sectionSkills: "Skills",
		sectionProjects: "Projetos",
		sectionArticles: "Publicações",
		sectionContact: "Contato",
		downloadCv: "Baixar currículo",
		copyEmail: "Copiar e-mail",
		emailCopied: "Copiado!",
		viewProject: "Abrir o projeto",
		viewSource: "Ver o código-fonte",
		readArticle: "Ler o artigo",
		skillCategoryFrontend: "Frontend",
		skillCategoryBackend: "Backend",
		skillCategoryDatabase: "Bancos de dados",
		skillCategoryDevops: "DevOps",
		skillCategoryIot: "IoT",
		skillCategoryLanguage: "Linguagens",
	},
};
