import type { Localized } from "@/shared/i18n/types";

/** Um texto só, ou um por idioma. */
export type Text = string | Localized;

/** Caminho da foto a partir de `public/museum/`. Ex.: "projects/langclips.jpg". */
export type PhotoPath = string;

/**
 * Item do Minecraft que serve de símbolo, pelo nome do arquivo em
 * `public/museum/items/`, sem o .png. Ex.: "redstone".
 */
export type ItemName = string;

export interface Profile {
	name: string;
	role: Localized;
	/** Só o cargo, para os buscadores. */
	jobTitle: Localized;
	photo?: PhotoPath;
	cv: string;
	github: string;
	linkedin: string;
	/** Outros perfis públicos seus, como o dev.to. */
	elsewhere?: string[];
	/** Quando o conteúdo mudou pela última vez, em AAAA-MM-DD. */
	updatedAt: string;
}

/** O que pode ser pendurado numa parede. Um projeto é um destes. */
export interface GalleryItem {
	id: string;
	name: Text;
	text: Localized;
	/** Linha pequena no quadro. Ex.: "LinkedIn, 2024". */
	note?: Text;
	/** Uma captura de tela real. Sem ela, o quadro mostra o `item`. */
	photo?: PhotoPath;
	/** Símbolo do quadro quando não há foto. */
	item?: ItemName;
	/** Endereço completo, começando com https:// */
	link?: string;
}

export type Project = GalleryItem;

export interface TechEvent {
	id: string;
	name: Text;
	year?: number;
	photo?: PhotoPath;
	link?: string;
}

/** Os dois estados de um objeto que liga e desliga: [antes, depois de acionar]. */
type TwoStates = [Localized, Localized];

export interface BrokerScreen {
	title: Localized;
	headline: Localized;
	detail: Localized;
}

export interface ChatExchange {
	question: Localized;
	answer: Localized;
	button: Localized;
}

/** Um passo da carreira, no mural da recepção. */
export interface CareerStep {
	place: string;
	role: Localized;
	date: Localized;
	item: ItemName;
	/** Só para escola: já concluída ou em andamento. */
	school?: "done" | "attending";
	/** Moldura: "goal" é o emprego atual, "challenge" é especial. */
	frame?: EmblemFrame;
}

/** Uma ferramenta do inventário. `icon` é um arquivo de public/museum/skills/. */
export interface Skill {
	name: string;
	icon: string;
}

export type EmblemFrame = "task" | "goal" | "challenge";

/** Objetos 3D que existem hoje. Objeto novo = uma linha nova aqui. */
export type ObjectContent =
	| { kind: "piston"; action: Localized; states: TwoStates }
	| { kind: "cap-toss"; action: Localized }
	| { kind: "broker"; action: Localized; screens: [BrokerScreen, BrokerScreen] }
	| { kind: "lockers"; action: Localized; states: TwoStates }
	| {
			kind: "chat";
			action: Localized;
			title: Localized;
			exchanges: ChatExchange[];
	  }
	| {
			kind: "career-wall";
			action: Localized;
			profile: Profile;
			steps: CareerStep[];
			skills: Skill[];
	  }
	| {
			kind: "contact-signs";
			action: Localized;
			profile: Profile;
			signs: RoomLink[];
	  }
	| { kind: "event-book"; action: Localized; events: TechEvent[] };

export type ObjectKind = ObjectContent["kind"];
export type ObjectOf<K extends ObjectKind> = Extract<
	ObjectContent,
	{ kind: K }
>;

export interface RoomLink {
	label: Localized;
	/** https://..., mailto:... ou um arquivo do site, como /cv.pdf */
	href: string;
}

/** Uma sala: história, links e, se quiser, quadros OU um objeto 3D. */
export interface Room {
	id: string;
	name: Localized;
	/** Símbolo da sala, na placa da entrada. */
	item: ItemName;
	/** Moldura do símbolo. Sem esta linha, usa a comum ("task"). */
	frame?: EmblemFrame;
	/** Um item por parágrafo. A parede mostra um de cada vez. */
	story: Localized[];
	links?: RoomLink[];
	gallery?: GalleryItem[];
	object?: ObjectContent;
}

/** O que a pessoa precisa fazer para ganhar a conquista. */
export type AchievementRule =
	| { kind: "every-room" }
	/** Acionar o objeto de uma sala tantas vezes. */
	| { kind: "actions"; room: string; count: number }
	/** Abrir todos os quadros de uma sala. */
	| { kind: "every-frame"; room: string };

export interface Achievement {
	id: string;
	name: Localized;
	item: ItemName;
	/** "goal" e "challenge" são as mais difíceis, como no jogo. */
	frame?: EmblemFrame;
	when: AchievementRule;
}

export interface MuseumContent {
	profile: Profile;
	/** A ordem da lista é a ordem do passeio. */
	rooms: Room[];
	achievements?: Achievement[];
}
