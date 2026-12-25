import type { UiStrings } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";

/** As partes da página, na ordem. `item` é o símbolo que cada uma tem no museu. */
export const SECTIONS = [
	{ id: "story", item: "filled_map", title: "sectionStory" },
	{ id: "skills", item: "iron_pickaxe", title: "sectionSkills" },
	{ id: "projects", item: "diamond_pickaxe", title: "sectionProjects" },
	{ id: "writing", item: "writable_book", title: "sectionWriting" },
	{ id: "events", item: "music_disc_cat", title: "sectionEvents" },
	{ id: "contact", item: "oak_sign", title: "sectionContact" },
] as const satisfies { id: string; item: string; title: keyof UiStrings }[];

export type SectionId = (typeof SECTIONS)[number]["id"];

/** Um item do Minecraft. Decorativo: o texto ao lado já diz o que é. */
export function Item({ name }: { name: string }) {
	return (
		// biome-ignore lint/performance/noImgElement: 16x16, não há o que otimizar
		<img
			src={`/museum/items/${name}.png`}
			alt=""
			width={32}
			height={32}
			className={styles.pixelated}
		/>
	);
}

export function Section({
	id,
	ui,
	children,
}: {
	id: SectionId;
	ui: UiStrings;
	children: React.ReactNode;
}) {
	const { item, title } = SECTIONS.find(
		(section) => section.id === id,
	) as (typeof SECTIONS)[number];
	return (
		<section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
			<h2 id={`${id}-title`}>
				<Item name={item} />
				{ui[title]}
			</h2>
			{children}
		</section>
	);
}
