import type { Achievement } from "./types";

// Avisos no estilo do jogo. Poucos, para continuarem sendo surpresa.
export const achievements: Achievement[] = [
	{
		id: "every-room",
		name: { pt: "Museu completo", en: "Museum complete" },
		item: "filled_map",
		frame: "challenge",
		when: { kind: "every-room" },
	},
	{
		id: "ten-caps",
		name: { pt: "Aquecendo o braço", en: "Warming up" },
		item: "target",
		when: { kind: "actions", room: "eco-play", count: 10 },
	},
	{
		id: "hundred-caps",
		name: { pt: "100 tampinhas!", en: "100 caps!" },
		item: "target",
		frame: "challenge",
		when: { kind: "actions", room: "eco-play", count: 100 },
	},
	{
		id: "redstone-engineer",
		name: { pt: "Engenharia de redstone", en: "Redstone engineering" },
		item: "redstone",
		when: { kind: "actions", room: "origins", count: 16 },
	},
	{
		id: "every-project",
		name: { pt: "Revisão completa", en: "Full review" },
		item: "diamond_pickaxe",
		frame: "goal",
		when: { kind: "every-frame", room: "projects" },
	},
];
