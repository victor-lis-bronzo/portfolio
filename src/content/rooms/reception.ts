import { career, skills } from "../career";
import { profile } from "../profile";
import type { Room } from "../types";

export const reception: Room = {
	id: "reception",
	name: { pt: "Recepção", en: "Reception" },
	item: "filled_map",
	story: [
		{
			pt: "Meu código abre portas. Você olha para a câmera e a porta destrava: eu trabalho no back-end por trás disso.",
			en: "My code opens doors. You look at the camera and the door unlocks: I work on the back end behind that.",
		},
		{
			pt: "Este museu conta como cheguei aqui. Siga o fio de redstone, ou vá direto ao currículo.",
			en: "This museum tells how I got here. Follow the redstone wire, or go straight to my CV.",
		},
	],
	object: {
		kind: "career-wall",
		action: { pt: "Ver a trajetória", en: "See my path" },
		profile,
		steps: career,
		skills,
	},
	links: [
		{ label: { pt: "Currículo", en: "CV" }, href: profile.cv },
		{ label: { pt: "LinkedIn", en: "LinkedIn" }, href: profile.linkedin },
		{
			label: { pt: "Versão em texto", en: "Text version" },
			href: "/recruiter",
		},
	],
};
