import { projects } from "../projects";
import type { Room } from "../types";

export const projectsRoom: Room = {
	id: "projects",
	name: { pt: "Projetos", en: "Projects" },
	item: "diamond_pickaxe",
	story: [
		{
			pt: "Gosto de problema difícil. Faltava um leitor facial para testar? Fiz um emulador. Queria treinar inglês? Transformei vídeos em aulas.",
			en: "I like hard problems. No facial reader to test on? I built an emulator. Want to practice English? I turned videos into lessons.",
		},
		{
			pt: "Estes são os projetos fixados no meu GitHub. Clique num quadro para saber mais.",
			en: "These are the projects pinned on my GitHub. Click a frame to learn more.",
		},
	],
	gallery: projects,
};
