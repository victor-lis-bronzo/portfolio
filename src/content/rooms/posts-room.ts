import { posts } from "../posts";
import type { Room } from "../types";

export const postsRoom: Room = {
	id: "posts",
	name: { pt: "Posts", en: "Posts" },
	item: "writable_book",
	story: [
		{
			pt: "Escrevo sobre o que construo e aprendo: do meu primeiro sistema em uso real a um pipeline de release.",
			en: "I write about what I build and learn: from my first system in real use to a release pipeline.",
		},
		{
			pt: "Aqui estão alguns posts do LinkedIn e artigos. Clique num quadro para ver o resumo e abrir o original.",
			en: "Here are some LinkedIn posts and articles. Click a frame to see the summary and open the original.",
		},
	],
	gallery: posts,
};
