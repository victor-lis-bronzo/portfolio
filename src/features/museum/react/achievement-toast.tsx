import { useEffect, useState } from "react";
import type { Achievement } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import styles from "./museum.module.css";
import { strings } from "./strings";

/** O mesmo tempo da animação no CSS. */
const VISIBLE_MS = 5600;

/** O aviso de conquista do jogo. Se vierem duas juntas, uma espera a outra. */
export function AchievementToast({
	earned,
	locale,
	assetUrl,
}: {
	/** Na ordem em que foram conquistadas. */
	earned: readonly Achievement[];
	locale: Locale;
	assetUrl: (path: string) => string;
}) {
	const [shown, setShown] = useState(0);
	const current = earned[shown];
	const id = current?.id;
	useEffect(() => {
		if (!id) return;
		const timer = setTimeout(() => setShown((n) => n + 1), VISIBLE_MS);
		return () => clearTimeout(timer);
	}, [id]);

	const frame = current?.frame ?? "task";
	return (
		<div role="status">
			{current && (
				<div key={id} className={styles.toast} data-frame={frame}>
					<span className={styles.emblem}>
						{/* biome-ignore lint/performance/noImgElement: pixel art pequena, otimizar borraria os pixels. */}
						<img src={assetUrl(`textures/frame_${frame}.png`)} alt="" />
						{/* biome-ignore lint/performance/noImgElement: idem. */}
						<img src={assetUrl(`items/${current.item}.png`)} alt="" />
					</span>
					<p>
						<span>{strings.earned[frame][locale]}</span>
						<strong>{current.name[locale]}</strong>
					</p>
				</div>
			)}
		</div>
	);
}
