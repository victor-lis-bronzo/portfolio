import { profile } from "../profile";
import type { Room, RoomLink } from "../types";

// Viram placas de madeira no 3D e links embaixo da cena.
const signs: RoomLink[] = [
	{ label: { pt: "LinkedIn", en: "LinkedIn" }, href: profile.linkedin },
	{ label: { pt: "GitHub", en: "GitHub" }, href: profile.github },
	{ label: { pt: "Currículo", en: "CV" }, href: profile.cv },
];

export const contact: Room = {
	id: "contact",
	name: { pt: "Contato", en: "Contact" },
	item: "oak_sign",
	story: [
		{
			pt: "O fio termina aqui, a história não. Se você tem um problema de back-end, integração ou IoT, quero ouvir.",
			en: "The wire ends here, the story doesn't. If you have a back-end, integration or IoT problem, I'd like to hear it.",
		},
	],
	object: {
		kind: "contact-signs",
		action: { pt: "Ver os contatos", en: "See the contacts" },
		profile,
		signs,
	},
	links: [
		...signs,
		{
			label: { pt: "Versão em texto", en: "Text version" },
			href: "/recruiter",
		},
	],
};
