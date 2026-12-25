import type { UiStrings } from "@/shared/i18n/ui-strings";
import styles from "../recruiter.module.css";
import { Item, SECTIONS } from "./section";

export function SectionNav({ ui }: { ui: UiStrings }) {
	return (
		<nav aria-label={ui.sectionsLabel} className={styles.sections}>
			{SECTIONS.map(({ id, item, title }) => (
				<a key={id} href={`#${id}`}>
					<span className={styles.slot}>
						<Item name={item} />
					</span>
					{ui[title]}
				</a>
			))}
		</nav>
	);
}
