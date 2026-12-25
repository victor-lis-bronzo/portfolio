import { skills as mainSkills } from "@/content/career";
import { skills } from "@/core/data/skills";
import type { SkillCategory } from "@/core/entities";
import { localName } from "@/features/site/text-content";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS, type UiStrings } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Section } from "./section";

const CATEGORIES = {
	language: "skillCategoryLanguage",
	backend: "skillCategoryBackend",
	database: "skillCategoryDatabase",
	devops: "skillCategoryDevops",
	iot: "skillCategoryIot",
	frontend: "skillCategoryFrontend",
} as const satisfies Record<SkillCategory, keyof UiStrings>;

export function SkillsSection({ locale }: { locale: Locale }) {
	const ui = UI_STRINGS[locale];
	return (
		<Section id="skills" ui={ui}>
			<ul className={styles.inventory}>
				{mainSkills.map(({ name, icon }) => (
					<li key={name}>
						<span className={styles.slot}>
							{/* biome-ignore lint/performance/noImgElement: ícone de poucos bytes */}
							<img
								src={`/museum/skills/${icon}.png`}
								alt=""
								width={32}
								height={32}
								className={styles.pixelated}
							/>
						</span>
						{name}
					</li>
				))}
			</ul>
			<h3>{ui.allSkills}</h3>
			<dl className={styles.skills}>
				{Object.entries(CATEGORIES).map(([category, label]) => (
					<div key={category}>
						<dt>{ui[label]}</dt>
						<dd>
							{skills
								.filter((skill) => skill.category === category)
								.map(({ name }) => localName(name, locale))
								.join(", ")}
						</dd>
					</div>
				))}
			</dl>
		</Section>
	);
}
