import { profile as owner } from "@/content/profile";
import type { Localized } from "@/shared/i18n/types";

export interface Profile {
	name: string;
	role: Localized;
	summary: Localized;
	email: string;
	githubHref: string;
	linkedinHref: string;
	cvHref: string;
	photoHref?: string;
	elsewhere: string[];
	location?: Localized;
}

// Name, role and links are edited once, in src/content/profile.ts.
export const profile: Profile = {
	name: owner.name,
	role: owner.role,
	summary: {
		en:
			"Back-end developer working in Node.js and TypeScript (Fastify, Clean " +
			"Architecture, SOLID), currently studying cloud on AWS. I also build front " +
			"ends with React and Next.js. At StarSeg I unify " +
			"system architecture and integrate ESP32 hardware over MQTT and WebSockets. " +
			"On my own time I build and maintain Git Assets, a micro-SaaS, and write about " +
			"SOLID and the engineering practices behind maintainable code.",
		pt:
			"Desenvolvedor back-end com Node.js e TypeScript (Fastify, Clean Architecture, " +
			"SOLID), estudando cloud na AWS. Também faço front-end com React e Next.js. " +
			"Na StarSeg, unifico a " +
			"arquitetura dos sistemas e integro hardware ESP32 via MQTT e WebSockets. " +
			"Por fora, construo e mantenho o Git Assets, um micro-SaaS autoral, e escrevo " +
			"sobre SOLID e as práticas de engenharia por trás de código sustentável.",
	},
	email: "victorlisbronzo1@gmail.com",
	githubHref: owner.github,
	linkedinHref: owner.linkedin,
	cvHref: owner.cv,
	photoHref: owner.photo && `/museum/${owner.photo}`,
	elsewhere: owner.elsewhere ?? [],
	location: { en: "Atibaia, São Paulo — Brazil", pt: "Atibaia, SP" },
};
