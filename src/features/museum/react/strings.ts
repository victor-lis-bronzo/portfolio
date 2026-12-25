import type { Localized } from "@/shared/i18n/types";

/** Textos dos botões. A história de cada sala fica em src/content. */
export const strings = {
	cv: { pt: "Currículo", en: "CV" },
	contacts: { pt: "Currículo e contatos", en: "CV and contacts" },
	language: { pt: "Idioma", en: "Language" },
	rooms: { pt: "Salas do museu", en: "Museum rooms" },
	back: { pt: "Voltar", en: "Back" },
	readOn: { pt: "Continuar", en: "Continue" },
	next: { pt: "Ir para", en: "Go to" },
	frames: { pt: "Ver os quadros", en: "See the frames" },
	openCv: { pt: "Abrir o currículo", en: "Open my CV" },
	restart: { pt: "Recomeçar o passeio", en: "Restart the tour" },
	close: { pt: "Fechar", en: "Close" },
	complete: {
		pt: "Museu completo! Você passou por todas as salas.",
		en: "Museum complete! You have been to every room.",
	},
	noWebgl: {
		pt: "Seu navegador não abriu o 3D. A história completa está aqui.",
		en: "Your browser could not open the 3D view. The full story is here.",
	},
} satisfies Record<string, Localized>;

/** O link diz aonde leva: ninguém precisa mudar a interface ao trocar um. */
export function openLabel(link: string): Localized {
	const { hostname } = new URL(link);
	if (hostname === "github.com")
		return { pt: "Ver no GitHub", en: "See on GitHub" };
	if (hostname.endsWith("linkedin.com"))
		return { pt: "Ler no LinkedIn", en: "Read on LinkedIn" };
	if (hostname === "dev.to")
		return { pt: "Ler o artigo", en: "Read the article" };
	return { pt: "Abrir o link", en: "Open the link" };
}
