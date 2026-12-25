import { type CSSProperties, useEffect } from "react";
import type { Locale } from "@/shared/i18n/types";
import type { MuseumSession } from "../rules/session";
import styles from "./museum.module.css";
import { strings } from "./strings";

/** Em larguras de tela. As setas deixam um quadro de referência à vista. */
const BUTTON_STEP = 0.7;
const KEY_STEP = 0.25;

/** A barra de rolagem do inventário, deitada: só existe se a parede não cabe. */
export function WallScroll({
	session,
	at,
	share,
	locale,
}: {
	session: MuseumSession;
	at: number;
	share: number;
	locale: Locale;
}) {
	// As setas do teclado valem na página toda: ninguém precisa achar a barra.
	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			const { key, altKey, ctrlKey, metaKey, shiftKey } = event;
			if (altKey || ctrlKey || metaKey || shiftKey) return;
			if (key !== "ArrowLeft" && key !== "ArrowRight") return;
			event.preventDefault();
			session.scrollBy(key === "ArrowRight" ? KEY_STEP : -KEY_STEP);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [session]);

	const arrow = (direction: 1 | -1) => (
		<button
			type="button"
			aria-label={strings[direction < 0 ? "wallBack" : "wallOn"][locale]}
			// aria-disabled, e não disabled: o foco não se perde na ponta.
			aria-disabled={at === (direction < 0 ? 0 : 1)}
			onClick={() => session.scrollBy(direction * BUTTON_STEP)}
		>
			<svg viewBox="0 0 5 7" aria-hidden="true">
				<path
					d={
						direction < 0
							? "M4 0v7H3V6H2V5H1V4H0V3h1V2h1V1h1V0z"
							: "M1 0v7h1V6h1V5h1V4h1V3H4V2H3V1H2V0z"
					}
				/>
			</svg>
		</button>
	);

	return (
		<div
			className={styles.wallScroll}
			style={{ "--share": share } as CSSProperties}
		>
			{arrow(-1)}
			<input
				type="range"
				min={0}
				max={1}
				step="any"
				value={at}
				aria-label={strings.wall[locale]}
				aria-valuetext={`${Math.round(at * 100)}%`}
				onChange={(event) => session.scrollTo(event.target.valueAsNumber)}
			/>
			{arrow(1)}
		</div>
	);
}
