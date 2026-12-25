import type { ObjectContent, ObjectKind, TechEvent } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { inLocale } from "./text";

// O estado de um objeto é um número: quantas vezes foi acionado.
// Ligado, placar, página e conversa atual saem dele.

/**
 * Quanto o passeio espera depois de mostrar cada objeto funcionando, em
 * milissegundos. Tela com texto pede mais tempo. null = não se demonstra.
 */
export const DEMO_PAUSE: Record<ObjectKind, number | null> = {
	piston: 1000,
	"cap-toss": 1000,
	lockers: 1000,
	broker: 2000,
	chat: 2000,
	"event-book": 2000,
	"career-wall": null,
	"contact-signs": null,
};

export const isOn = (actions: number) => actions % 2 === 1;

export const cycle = <T>(items: readonly T[], actions: number): T =>
	items[actions % items.length];

export interface Spread {
	left: TechEvent;
	right?: TechEvent;
	number: number;
	total: number;
}

export function bookSpread(events: TechEvent[], actions: number): Spread {
	const total = Math.ceil(events.length / 2);
	const page = actions % total;
	return {
		left: events[page * 2],
		right: events[page * 2 + 1],
		number: page + 1,
		total,
	};
}

/** O que o objeto mostra agora, em texto: leitor de tela e modo sem 3D. */
export function objectStatus(
	object: ObjectContent,
	actions: number,
	locale: Locale,
): string {
	switch (object.kind) {
		case "piston":
		case "lockers":
			return cycle(object.states, actions)[locale];
		case "cap-toss":
			return `${locale === "pt" ? "Placar" : "Score"}: ${actions}`;
		case "broker": {
			const screen = cycle(object.screens, actions);
			return `${screen.title[locale]}: ${screen.headline[locale]} ${screen.detail[locale]}`;
		}
		case "chat": {
			const { question, answer } = cycle(object.exchanges, actions);
			return `${question[locale]} ${answer[locale]}`;
		}
		case "career-wall":
			return object.steps
				.map(
					({ place, role, date }) =>
						`${place}, ${role[locale]}, ${date[locale]}`,
				)
				.join(". ");
		case "contact-signs":
			return object.profile.name;
		case "event-book": {
			const { left, right, number, total } = bookSpread(object.events, actions);
			const names = [left, right].flatMap((event) =>
				event ? inLocale(event.name, locale) : [],
			);
			return `${names.join(", ")} (${number}/${total})`;
		}
	}
}
