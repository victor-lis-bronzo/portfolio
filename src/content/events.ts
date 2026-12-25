import type { TechEvent } from "./types";

// O livro da sala Eventos. Mostra os eventos nesta ordem, dois por vez.
//
// - Acrescentar: copie um bloco { ... }, cole na posição desejada e edite.
// - Foto: ponha o arquivo em public/museum/events/ e escreva o caminho.
// - year, photo e link são opcionais.
//
// Depois rode: pnpm check:content
export const events: TechEvent[] = [
	{
		id: "tcc-nota-maxima",
		name: { pt: "Eco-Play, nota máxima", en: "Eco-Play, top grade" },
		photo: "events/tcc-nota-maxima.jpg",
		link: "https://lnkd.in/p/dbXhgxfu",
	},
	{
		id: "aws-community-day",
		name: "AWS Community Day",
		photo: "events/aws-community-day.jpg",
		link: "https://lnkd.in/p/dJuAsDbt",
	},
	{
		id: "code-with-pijamas",
		name: "Code & Pijamas",
		photo: "events/code-with-pijamas.jpg",
		link: "https://lnkd.in/p/dNwRtWiX",
	},
	{
		id: "gdg-sp",
		name: "GDG SP",
		photo: "events/gdg-sp.jpg",
		link: "https://lnkd.in/p/dyHk-zvH",
	},
	{
		id: "gdg-americana",
		name: "GDG Americana",
		year: 2026,
		photo: "events/gdg-americana.jpg",
		link: "https://lnkd.in/p/dXUW9_Mi",
	},
	{
		id: "sql-saturday",
		name: "SQL Saturday",
		year: 2026,
		photo: "events/sql-saturday.jpg",
		link: "https://lnkd.in/p/d4QzXK8h",
	},
	{
		id: "dev-na-gringa",
		name: "Dev na Gringa",
		year: 2025,
		photo: "events/dev-na-gringa.jpg",
		link: "https://lnkd.in/p/dUGCgSdx",
	},
	{
		id: "aws-summit",
		name: "AWS Summit",
		year: 2025,
		photo: "events/aws-summit.jpg",
		link: "https://lnkd.in/p/dfesv4JN",
	},
	{
		id: "interif-s",
		name: "InterIF's",
		photo: "events/interif-s.jpg",
		link: "https://lnkd.in/p/dP3v6vdF",
	},
	{
		id: "startup-day",
		name: "Startup Day",
		photo: "events/startup-day.jpg",
		link: "https://lnkd.in/p/dRHXhhSQ",
	},
	{
		id: "sql-tuesday",
		name: "SQL Tuesday",
		photo: "events/sql-tuesday.jpg",
		link: "https://lnkd.in/p/drWrYbKS",
	},
	{
		id: "dev-fest-sjc",
		name: "DevFest SJC",
		photo: "events/dev-fest-sjc.jpg",
	},
	{
		id: "dev-fest-sp",
		name: "DevFest SP",
		photo: "events/dev-fest-sp.jpg",
	},
	{
		id: "aws-linux-tips",
		name: "AWS + Linux Tips",
		photo: "events/aws-linux-tips.jpg",
	},
];
