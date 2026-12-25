import type { Profile } from "./types";

// Seu nome, cargo e contatos. Aparecem na recepção e na saída do museu.
export const profile: Profile = {
	name: "Victor Lis Bronzo",
	role: {
		pt: "Desenvolvedor back-end, estudando cloud na AWS",
		en: "Back-end developer, studying cloud on AWS",
	},
	jobTitle: { pt: "Desenvolvedor back-end", en: "Back-end developer" },
	photo: "profile/victor.jpg",
	cv: "/cv.pdf",
	github: "https://github.com/victor-lis-bronzo",
	linkedin: "https://www.linkedin.com/in/victor-lis-bronzo/",
	// Dizem aos buscadores que todos estes perfis são da mesma pessoa.
	elsewhere: ["https://dev.to/victorlisbronzo"],
	// Mude ao trocar qualquer conteúdo: avisa os buscadores para reler o site.
	updatedAt: "2026-12-25",
};
