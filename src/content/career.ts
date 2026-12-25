import type { CareerStep, Skill } from "./types";

// O mural da recepção: sua trajetória e suas ferramentas.
//
// - Novo passo na carreira: copie um bloco e edite. `item` é um símbolo de
//   public/museum/items/. `frame: "goal"` marca o emprego atual, e `school`
//   marca uma escola: "done" (concluída) ou "attending" (em andamento).
// - Nova ferramenta: ponha o ícone em public/museum/skills/ e some uma linha.
//
// Depois rode: pnpm check:content
export const career: CareerStep[] = [
	{
		place: "Etec",
		role: { pt: "Curso técnico", en: "Tech diploma" },
		date: { pt: "2022 a 2024", en: "2022 to 2024" },
		item: "book",
		school: "done",
	},
	{
		place: "Freelancer",
		role: { pt: "Desenvolvedor", en: "Developer" },
		date: { pt: "2023 a 2025", en: "2023 to 2025" },
		item: "iron_pickaxe",
	},
	{
		place: "IFSP",
		role: { pt: "Graduação em ADS", en: "IT degree" },
		date: { pt: "até 2027", en: "due in 2027" },
		item: "enchanted_book",
		school: "attending",
	},
	{
		place: "StarSeg",
		role: { pt: "Dev júnior", en: "Junior dev" },
		date: { pt: "desde 2025", en: "since 2025" },
		item: "redstone",
		frame: "goal",
	},
	{
		place: "Waywize",
		role: { pt: "Contrato", en: "Contract" },
		date: { pt: "out a dez 2026", en: "Oct to Dec 2026" },
		item: "compass",
		frame: "challenge",
	},
];

export const skills: Skill[] = [
	{ name: "TypeScript", icon: "typescript" },
	{ name: "Node.js", icon: "nodedotjs" },
	{ name: "NestJS", icon: "nestjs" },
	{ name: "Fastify", icon: "fastify" },
	{ name: "PostgreSQL", icon: "postgresql" },
	{ name: "Prisma", icon: "prisma" },
	{ name: "Redis", icon: "redis" },
	{ name: "Docker", icon: "docker" },
	{ name: "ESP32", icon: "espressif" },
	{ name: "MQTT", icon: "mqtt" },
	{ name: "Python", icon: "python" },
	{ name: "React", icon: "react" },
];
