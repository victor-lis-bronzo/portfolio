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
	wall: { pt: "Percorrer a parede", en: "Move along the wall" },
	wallBack: { pt: "Quadros anteriores", en: "Previous frames" },
	wallOn: { pt: "Próximos quadros", en: "More frames" },
	openCv: { pt: "Abrir o currículo", en: "Open my CV" },
	restart: { pt: "Recomeçar o passeio", en: "Restart the tour" },
	close: { pt: "Fechar", en: "Close" },
	noWebgl: {
		pt: "Seu navegador não abriu o 3D. A história completa está aqui.",
		en: "Your browser could not open the 3D view. The full story is here.",
	},
	// As três frases do jogo, uma por moldura.
	earned: {
		task: { pt: "Conquista obtida!", en: "Advancement Made!" },
		goal: { pt: "Objetivo alcançado!", en: "Goal Reached!" },
		challenge: { pt: "Desafio concluído!", en: "Challenge Complete!" },
	},
} satisfies Record<string, Localized | Record<string, Localized>>;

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
