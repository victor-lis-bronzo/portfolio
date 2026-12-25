import type { Room } from "../types";

export const origins: Room = {
	id: "origins",
	name: { pt: "Origens", en: "Origins" },
	item: "book",
	story: [
		{
			pt: "Comecei no Minecraft, montando circuitos de redstone. Farms automáticas, portas com senha, separadores de itens.",
			en: "I started in Minecraft, building redstone circuits. Automated farms, password-locked doors, item sorters.",
		},
		{
			pt: "Parecia brinquedo, mas cada um era um sistema para projetar e depurar.",
			en: "They looked like toys, but each one was a system to design and debug.",
		},
		{
			pt: "Aos 14 anos, no fim de 2021, comecei a estudar programação por conta própria. Em 2022 entrei no técnico da Etec.",
			en: "At 14, in late 2021, I started teaching myself to code. In 2022 I joined the technical course at Etec.",
		},
	],
	object: {
		kind: "piston",
		action: { pt: "Acionar o pistão", en: "Fire the piston" },
		states: [
			{
				pt: "Pistão recolhido, lâmpada apagada.",
				en: "Piston retracted, lamp off.",
			},
			{
				pt: "Pistão estendido, lâmpada acesa.",
				en: "Piston extended, lamp on.",
			},
		],
	},
};
