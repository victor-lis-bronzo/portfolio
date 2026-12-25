import type { GalleryItem } from "./types";

// Os quadros da sala Posts. Para trocar um post, edite só este arquivo.
//
// - Acrescentar: copie um bloco { ... }, e mude o id. A parede se ajusta.
// - Remover: apague o bloco. De 4 a 6 posts é o que se lê com calma.
// - name é o título no quadro: curto, até umas 40 letras.
// - note é a linha pequena: de onde é e o ano.
// - Com foto: ponha o arquivo em public/museum/posts/ e acrescente a linha
//   photo: "posts/nome-do-arquivo.jpg". Sem foto, o quadro mostra o título.
//
// Depois rode: pnpm check:content
export const posts: GalleryItem[] = [
	{
		id: "release-engineering",
		name: { pt: "De merge é deploy a release", en: "From merge to release" },
		note: { pt: "Artigo, 2026", en: "Article, 2026" },
		text: {
			pt: "Por que trocar o deploy automático no merge por um pipeline de release no GitHub Actions, com versões e testes.",
			en: "Why replace deploy-on-merge with a release pipeline on GitHub Actions, with versions and tests.",
		},
		item: "redstone",
		link: "https://dev.to/victorlisbronzo/de-merge-e-deploy-para-release-engineering-com-github-actions-1a8h",
	},
	{
		id: "dependency-inversion",
		name: { pt: "Inversão de dependência", en: "Dependency inversion" },
		note: { pt: "Artigo, 2026", en: "Article, 2026" },
		text: {
			pt: "Como trocar uma ferramenta externa sem tocar na lógica central do sistema.",
			en: "How to swap an external tool without touching the core logic of the system.",
		},
		item: "enchanted_book",
		link: "https://dev.to/victorlisbronzo/principio-da-inversao-de-dependencia-1n86",
	},
	{
		id: "solid",
		name: { pt: "SOLID com exemplos", en: "SOLID with examples" },
		note: { pt: "Artigo, 2026", en: "Article, 2026" },
		text: {
			pt: "Os cinco princípios na prática, em TypeScript: o erro comum e a correção de cada um.",
			en: "The five principles in practice, in TypeScript: the common mistake and the fix for each.",
		},
		item: "book",
		link: "https://dev.to/victorlisbronzo/solid-3b5c",
	},
	{
		id: "first-real-app",
		name: {
			pt: "Minha primeira aplicação real",
			en: "My first system in real use",
		},
		note: { pt: "LinkedIn, 2024", en: "LinkedIn, 2024" },
		text: {
			pt: "O sistema de gestão do Festival de Primavera da Etec, feito em um fim de semana com Next.js e Supabase.",
			en: "The management system for Etec's Spring Festival, built in one weekend with Next.js and Supabase.",
		},
		item: "iron_pickaxe",
		link: "https://www.linkedin.com/posts/victor-lis-bronzo_minha-primeira-aplica%C3%A7%C3%A3o-real-bom-dia-tudo-activity-7245416917513981954-ZLM1",
	},
	{
		id: "how-eco-play-works",
		name: { pt: "Como o Eco-Play funciona", en: "How Eco-Play works" },
		note: { pt: "LinkedIn, 2024", en: "LinkedIn, 2024" },
		text: {
			pt: "Reciclar tampinhas com o placar de um jogo de basquete: a ideia do meu TCC.",
			en: "Recycling bottle caps with the score of a basketball game: the idea behind my capstone.",
		},
		item: "target",
		link: "https://www.linkedin.com/posts/victor-lis-bronzo_eco-play-activity-7266495833804558336-cO3f-",
	},
	{
		id: "feteps",
		name: { pt: "O que a FETEPS me ensinou", en: "What FETEPS taught me" },
		note: { pt: "LinkedIn, 2024", en: "LinkedIn, 2024" },
		text: {
			pt: "Aprendizado e crescimento nas seleções da FETEPS com o Eco-Play.",
			en: "Learning and growth through the FETEPS selection rounds with Eco-Play.",
		},
		item: "compass",
		link: "https://www.linkedin.com/posts/victor-lis-bronzo_feteps-uma-jornada-de-aprendizado-e-crescimento-activity-7207668250569039872-m_bY",
	},
];
