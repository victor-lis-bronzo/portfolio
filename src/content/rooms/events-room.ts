import { events } from "../events";
import type { Room } from "../types";

export const eventsRoom: Room = {
	id: "events",
	name: { pt: "Eventos", en: "Events" },
	item: "music_disc_cat",
	story: [
		{
			pt: "Aprendo muito com gente. Este livro guarda os encontros que me marcaram, de comunidade local a AWS Summit.",
			en: "I learn a lot from people. This book keeps the meetups that marked me, from local communities to AWS Summit.",
		},
		{
			pt: "Foi nesses eventos que a cloud me pegou. Hoje estudo AWS para levar meu back-end até lá.",
			en: "It was at these events that cloud won me over. Today I study AWS to take my back end there.",
		},
	],
	object: {
		kind: "event-book",
		action: { pt: "Virar a página", en: "Turn the page" },
		events,
	},
};
