import type { Localized } from "@/shared/i18n/types";

export type SkillCategory =
	| "frontend"
	| "backend"
	| "database"
	| "devops"
	| "iot"
	| "language";

export interface Skill {
	id: string;
	name: string | Localized;
	category: SkillCategory;
}
