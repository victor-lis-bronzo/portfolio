import type { MuseumContent, Room } from "@/content/types";
import { isEarned } from "./achievements";
import { DEMO_PAUSE } from "./objects";

export interface MuseumState {
	readonly roomId: string;
	/** Na ordem em que foram visitadas. Acende o caminho de redstone. */
	readonly visited: readonly string[];
	/** Parágrafo da história em exibição na sala atual. */
	readonly storyPage: number;
	/** Para onde a câmera olha: o texto na parede ou o que está exposto. */
	readonly focus: "story" | "exhibit";
	/** Acabou de entrar na primeira sala, que abre no exposto. */
	readonly opening: boolean;
	/** O passeio está mostrando o objeto: a câmera chega, e ele funciona. */
	readonly demo: "arriving" | "playing" | null;
	/** Salas cujo exposto a pessoa já viu. Nada se demonstra duas vezes. */
	readonly seen: readonly string[];
	/** Quadro aberto na sala atual. */
	readonly selectedId: string | null;
	/** Posição na parede de quadros: 0 é o começo, 1 é o fim. */
	readonly wallAt: number;
	/** Parte da parede que cabe na tela. 1 = cabe inteira, nada a rolar. */
	readonly wallShare: number;
	/** Quadros já abertos, como "sala/quadro". */
	readonly opened: readonly string[];
	/** Conquistas, na ordem em que saíram. */
	readonly earned: readonly string[];
	/** Quantas vezes o objeto de cada sala foi acionado. */
	readonly actions: Readonly<Record<string, number>>;
}

/** O que o botão principal faz agora. */
export type Step = "story" | "gallery" | "demo" | "next" | "end";

export function nextStep(
	rooms: readonly Room[],
	{ roomId, opening, demo, seen, storyPage }: MuseumState,
	hasScene: boolean,
): Step {
	const index = rooms.findIndex((room) => room.id === roomId);
	const { story, gallery, object } = rooms[index];
	if (demo) return "next";
	if ((opening && hasScene) || storyPage < story.length - 1) return "story";
	if (index === rooms.length - 1) return "end";
	if (!hasScene || seen.includes(roomId)) return "next";
	if (gallery?.length) return "gallery";
	return object && DEMO_PAUSE[object.kind] !== null ? "demo" : "next";
}

/** De frente para uma parede de quadros maior que a tela. */
export const canScroll = ({ focus, selectedId, wallShare }: MuseumState) =>
	focus === "exhibit" && selectedId === null && wallShare < 1;

export interface MuseumSession {
	getState(): MuseumState;
	/** Avisa a cada mudança e devolve a função que cancela a assinatura. */
	subscribe(listener: () => void): () => void;
	goTo(roomId: string): void;
	next(): void;
	previous(): void;
	readOn(): void;
	/**
	 * O botão principal: segue a história, mostra o que está exposto e vai à
	 * próxima sala. Sem cena 3D não há o que mostrar, e ele vai direto.
	 */
	advance(hasScene: boolean): void;
	/** A cena avisa que a câmera chegou: o objeto funciona. */
	play(): void;
	/** A pessoa mexeu em algo: cancela a saída automática. */
	stay(): void;
	select(itemId: string | null): void;
	/** Olha o que está exposto e, se for um objeto, aciona. */
	act(): void;
	/** A cena informa quanto da parede cabe na tela. */
	fitWall(share: number): void;
	/** Leva a parede a uma posição, de 0 a 1. */
	scrollTo(at: number): void;
	/** Anda pela parede. A medida é a largura da tela: 0.5 é meia tela. */
	scrollBy(screens: number): void;
}

export function createSession({
	rooms,
	achievements = [],
}: MuseumContent): MuseumSession {
	const listeners = new Set<() => void>();
	const opens = (room: Room) =>
		room === rooms[0] && Boolean(room.object || room.gallery?.length);
	let state: MuseumState = {
		roomId: rooms[0].id,
		visited: [rooms[0].id],
		storyPage: 0,
		focus: opens(rooms[0]) ? "exhibit" : "story",
		opening: opens(rooms[0]),
		demo: null,
		seen: opens(rooms[0]) ? [rooms[0].id] : [],
		selectedId: null,
		wallAt: 0,
		wallShare: 1,
		opened: [],
		earned: [],
		actions: {},
	};

	const set = (patch: Partial<MuseumState>) => {
		state = { ...state, ...patch };
		const fresh = achievements.filter(
			(one) => !state.earned.includes(one.id) && isEarned(one, rooms, state),
		);
		if (fresh.length > 0)
			state = {
				...state,
				earned: [...state.earned, ...fresh.map(({ id }) => id)],
			};
		for (const listener of listeners) listener();
	};
	const index = () => rooms.findIndex((room) => room.id === state.roomId);
	const enter = (target: number) => {
		const room = rooms[target];
		if (!room || room.id === state.roomId) return;
		set({
			roomId: room.id,
			visited: state.visited.includes(room.id)
				? state.visited
				: [...state.visited, room.id],
			storyPage: 0,
			focus: opens(room) ? "exhibit" : "story",
			opening: opens(room),
			demo: null,
			selectedId: null,
			wallAt: 0,
		});
	};
	const readOn = () => {
		const isLast = state.storyPage >= rooms[index()].story.length - 1;
		set({
			storyPage:
				isLast || state.opening ? state.storyPage : state.storyPage + 1,
			focus: "story",
			opening: false,
			demo: null,
			selectedId: null,
		});
	};

	const seen = () =>
		state.seen.includes(state.roomId)
			? state.seen
			: [...state.seen, state.roomId];
	const operate = () => ({
		...state.actions,
		[state.roomId]: (state.actions[state.roomId] ?? 0) + 1,
	});
	const lookAtExhibit = (patch: Partial<MuseumState>) =>
		set({
			focus: "exhibit",
			opening: false,
			demo: null,
			seen: seen(),
			selectedId: null,
			...patch,
		});

	const scrollTo = (at: number) => {
		const wallAt = Math.min(1, Math.max(0, at));
		if (canScroll(state) && wallAt !== state.wallAt) set({ wallAt });
	};

	return {
		getState: () => state,
		subscribe(listener) {
			listeners.add(listener);
			return () => listeners.delete(listener);
		},
		goTo: (roomId) => enter(rooms.findIndex((room) => room.id === roomId)),
		next: () => enter(index() + 1),
		previous: () => enter(index() - 1),
		readOn,
		advance(hasScene) {
			const step = nextStep(rooms, state, hasScene);
			if (step === "story") {
				// Sem cena, o primeiro parágrafo já estava à vista na abertura.
				if (!hasScene) state = { ...state, opening: false };
				readOn();
			} else if (step === "gallery") lookAtExhibit({});
			else if (step === "demo") lookAtExhibit({ demo: "arriving" });
			else enter(index() + 1);
		},
		play() {
			if (state.demo === "arriving")
				set({ demo: "playing", actions: operate() });
		},
		stay() {
			if (state.demo) set({ demo: null });
		},
		select(itemId) {
			const known = rooms[index()].gallery?.some((item) => item.id === itemId);
			if (itemId !== null && !known) return;
			const key = `${state.roomId}/${itemId}`;
			lookAtExhibit({
				selectedId: itemId,
				opened:
					itemId === null || state.opened.includes(key)
						? state.opened
						: [...state.opened, key],
			});
		},
		act() {
			const { object, gallery } = rooms[index()];
			if (!object && !gallery?.length) return;
			lookAtExhibit(object ? { actions: operate() } : {});
		},
		fitWall(share) {
			const wallShare = Math.min(1, share);
			if (wallShare === state.wallShare) return;
			set({ wallShare, wallAt: wallShare < 1 ? state.wallAt : 0 });
		},
		scrollTo,
		scrollBy(screens) {
			const { wallAt, wallShare } = state;
			scrollTo(wallAt + (screens * wallShare) / (1 - wallShare));
		},
	};
}
