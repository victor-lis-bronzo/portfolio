"use client";

import {
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { museum } from "@/content";
import { HTML_LANG, ROUTES } from "@/shared/i18n/routes";
import { LOCALES, type Locale, type Localized } from "@/shared/i18n/types";
import type { MuseumHandle } from "../engine";
import { describeRoom } from "../rules/room-view";
import { canScroll, createSession } from "../rules/session";
import { minecraft } from "../theme/minecraft";
import { AchievementToast } from "./achievement-toast";
import styles from "./museum.module.css";
import { openLabel, strings } from "./strings";
import { useMuseumLocale } from "./use-museum-locale";
import { WallScroll } from "./wall-scroll";

const DOUBLE_CLICK_MS = 400;

const publicUrl = (path: string) => `/museum/${path}`;

export interface MuseumProps {
	/** O idioma do endereço aberto. */
	initialLocale?: Locale;
	/** Título da aba em cada idioma. */
	titles?: Localized;
	/** Transforma "items/redstone.png" no endereço da imagem. */
	assetUrl?: (path: string) => string;
}

export function Museum({
	initialLocale = "en",
	titles,
	assetUrl = publicUrl,
}: MuseumProps) {
	const stage = useRef<HTMLDivElement>(null);
	const handle = useRef<MuseumHandle | null>(null);
	const [view3d, setView3d] = useState<"loading" | "ready" | "off">("loading");
	const [locale, setLocale] = useMuseumLocale(initialLocale, titles);
	const localeRef = useRef(locale);
	// useMemo, e não useState: ao editar o conteúdo com o site aberto, recomeça.
	const session = useMemo(() => createSession(museum), []);
	const list = useRef<HTMLUListElement>(null);
	const state = useSyncExternalStore(
		session.subscribe,
		session.getState,
		session.getState,
	);
	const hasScene = view3d === "ready";
	const room = describeRoom(museum, state, locale, hasScene);
	const { profile, rooms } = museum;

	useEffect(() => {
		localeRef.current = locale;
		handle.current?.setLocale(locale);
	}, [locale]);

	useEffect(() => {
		let cancelled = false;
		// Import dinâmico: o Three.js só baixa nesta rota e só no navegador.
		import("../engine")
			.then(({ mountMuseum }) => {
				if (cancelled || !stage.current) return;
				const css = getComputedStyle(stage.current);
				handle.current = mountMuseum(stage.current, {
					content: museum,
					session,
					theme: minecraft,
					locale: localeRef.current,
					fonts: {
						text: css.getPropertyValue("--font-museum") || "sans-serif",
						pixel: css.getPropertyValue("--font-museum-pixel") || "monospace",
					},
					assetUrl,
					onVisibleChange: (visible) =>
						setView3d(visible ? "ready" : "loading"),
				});
				setView3d(handle.current ? "ready" : "off");
			})
			.catch(() => !cancelled && setView3d("off"));
		return () => {
			cancelled = true;
			handle.current?.destroy();
			handle.current = null;
		};
	}, [session, assetUrl]);

	const closeCard = () => {
		const id = state.selectedId;
		session.select(null);
		// O foco volta ao nome do quadro, e não ao topo da página.
		for (const button of list.current?.querySelectorAll("button") ?? [])
			if (button.dataset.item === id) button.focus();
	};
	// Um clique duplo, ou um clique dado quando a sala trocou sozinha, não pode
	// pular o primeiro parágrafo.
	const lockedUntil = useRef(0);
	const place = `${state.roomId} ${state.focus}`;
	const lastPlace = useRef(place);
	useEffect(() => {
		if (lastPlace.current === place) return;
		lastPlace.current = place;
		lockedUntil.current = Date.now() + DOUBLE_CLICK_MS;
	}, [place]);
	const advance = () => {
		if (Date.now() >= lockedUntil.current) session.advance(hasScene);
	};

	// No fim, o botão vira o link do currículo: o foco do teclado vai junto.
	const isEnd = room.step === "end";
	const cvLink = useRef<HTMLAnchorElement>(null);
	useEffect(() => {
		if (isEnd && document.activeElement === document.body)
			cvLink.current?.focus({ preventScroll: true });
	}, [isEnd]);

	const primary = {
		story: strings.readOn[locale],
		gallery: strings.frames[locale],
		demo: `${strings.next[locale]} ${room.nextRoom}`,
		next: `${strings.next[locale]} ${room.nextRoom}`,
		end: strings.openCv[locale],
	}[room.step];
	const earned = state.earned.flatMap(
		(id) => museum.achievements?.find((one) => one.id === id) ?? [],
	);

	return (
		<div className={styles.museum} lang={locale}>
			<header className={styles.top}>
				<div className={styles.who}>
					<h1>{profile.name}</h1>
					<p>{profile.role[locale]}</p>
				</div>
				{/* Quem recruta não precisa fazer o passeio para achar isto. */}
				<nav aria-label={strings.contacts[locale]} className={styles.contacts}>
					<a href={profile.cv} target="_blank" rel="noreferrer">
						{strings.cv[locale]}
					</a>
					<a href={profile.linkedin} target="_blank" rel="noreferrer">
						LinkedIn
					</a>
					<a href={profile.github} target="_blank" rel="noreferrer">
						GitHub
					</a>
				</nav>
				<fieldset aria-label={strings.language[locale]}>
					{LOCALES.map((option) => (
						// Link de verdade, para os buscadores acharem o outro idioma.
						// O clique troca na hora, sem perder a sala.
						<a
							key={option}
							href={ROUTES.home[option]}
							hrefLang={HTML_LANG[option]}
							aria-current={option === locale ? "true" : undefined}
							onClick={(event) => {
								if (event.ctrlKey || event.metaKey || event.shiftKey) return;
								event.preventDefault();
								setLocale(option);
							}}
						>
							{option.toUpperCase()}
						</a>
					))}
				</fieldset>
			</header>

			<div className={styles.view}>
				<div ref={stage} className={styles.stage} aria-hidden="true" />
				{/* Com o 3D pronto, o texto está na parede; aqui fica para leitor de tela. */}
				<section className={hasScene ? styles.hidden : styles.story}>
					<h2>{room.title}</h2>
					<p aria-live="polite">{room.paragraph}</p>
					<p aria-live="polite">{room.action?.status}</p>
					{view3d === "off" && <p>{strings.noWebgl[locale]}</p>}
				</section>
				<div aria-live="polite">
					{room.selected && (
						<section className={styles.card}>
							<h2>{room.selected.name}</h2>
							<p>{room.selected.text}</p>
							<div>
								{room.selected.link && (
									<a href={room.selected.link} target="_blank" rel="noreferrer">
										{openLabel(room.selected.link)[locale]}
									</a>
								)}
								<button type="button" onClick={closeCard}>
									{strings.close[locale]}
								</button>
							</div>
						</section>
					)}
				</div>
				<AchievementToast earned={earned} locale={locale} assetUrl={assetUrl} />
				{hasScene && canScroll(state) ? (
					<WallScroll
						session={session}
						at={state.wallAt}
						share={state.wallShare}
						locale={locale}
					/>
				) : (
					!room.selected && (
						<p className={styles.place} aria-hidden="true">
							{room.title}
						</p>
					)
				)}
			</div>

			<footer className={styles.controls}>
				<nav aria-label={strings.rooms[locale]} className={styles.hotbar}>
					{rooms.map(({ id, name, item }) => (
						<button
							key={id}
							type="button"
							title={name[locale]}
							aria-label={name[locale]}
							aria-current={id === state.roomId ? "true" : undefined}
							data-visited={state.visited.includes(id) || undefined}
							onClick={() => session.goTo(id)}
						>
							{/* biome-ignore lint/performance/noImgElement: ícone de 16 px, otimizar borraria os pixels. */}
							<img src={assetUrl(`items/${item}.png`)} alt="" />
						</button>
					))}
				</nav>
				<div className={styles.actions}>
					<button
						type="button"
						onClick={session.previous}
						disabled={room.isFirst}
					>
						{strings.back[locale]}
					</button>
					{/* Quando o botão principal já leva aos quadros, este seria igual. */}
					{room.action && room.step !== "gallery" && (
						<button type="button" onClick={session.act}>
							{room.action.label}
						</button>
					)}
					{isEnd ? (
						<a
							ref={cvLink}
							className={styles.primary}
							href={profile.cv}
							target="_blank"
							rel="noreferrer"
						>
							{primary}
						</a>
					) : (
						<button type="button" className={styles.primary} onClick={advance}>
							{primary}
						</button>
					)}
				</div>
				{/* Sempre presente, para a altura da cena não mudar entre salas. */}
				<ul ref={list} className={styles.links}>
					{room.links.map(({ label, href }) => (
						<li key={href}>
							<a
								href={href === ROUTES.text.en ? ROUTES.text[locale] : href}
								target="_blank"
								rel="noreferrer"
							>
								{label}
							</a>
						</li>
					))}
					{room.gallery.map(({ id, name }) => (
						<li key={id}>
							<button
								type="button"
								data-item={id}
								aria-pressed={id === state.selectedId}
								onClick={() => session.select(id)}
							>
								{name}
							</button>
						</li>
					))}
					{isEnd && (
						<li>
							<button type="button" onClick={() => session.goTo(rooms[0].id)}>
								{strings.restart[locale]}
							</button>
						</li>
					)}
				</ul>
			</footer>
		</div>
	);
}
