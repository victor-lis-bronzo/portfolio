import type { Room } from "@/content/types";
import type { Vec3 } from "../kit/kit";
import type { SceneShape } from "../objects/contract";

export interface CameraPose {
	from: Vec3;
	at: Vec3;
}

export interface RoomLayout {
	/** z da entrada. O passeio anda para -z. */
	start: number;
	length: number;
	/** Centro do texto. A história fica do lado do que está exposto. */
	storyX: number;
	/** Centro de cada quadro, na ordem de `gallery`, medido da entrada. */
	frames: Vec3[];
}

// 1 bloco = 1 metro. Medidas inteiras: nenhum bloco sai cortado.
export const ROOM = { width: 9, height: 4, length: 8, door: 3 };
/** Painel da história, ao lado da porta de saída. */
export const STORY = { width: 2.6, height: 3.1, x: 3.12, y: 2.1 };
export const FRAME = { width: 1.625, height: 1.125 };
const SPACING = 2;
const MARGIN = 1;

export function layoutRooms(rooms: readonly Room[]): RoomLayout[] {
	let start = 0;
	return rooms.map((room) => {
		const count = room.gallery?.length ?? 0;
		const rows = count > 3 ? 2 : 1;
		const columns = Math.ceil(count / rows);
		const length = Math.max(ROOM.length, 2 * MARGIN + columns * SPACING);
		const first = -length / 2 + ((columns - 1) * SPACING) / 2;
		const frames = Array.from({ length: count }, (_, i): Vec3 => {
			const row = Math.floor(i / columns);
			const y = rows === 1 ? 2.1 : row === 0 ? 2.75 : 1.35;
			return [-ROOM.width / 2, y, first - (i % columns) * SPACING];
		});
		// Quadros ficam na parede esquerda; objetos, à direita.
		const storyX = count > 0 ? -STORY.x : STORY.x;
		const layout = { start, length, storyX, frames };
		start -= length;
		return layout;
	});
}

/** A partir desta proporção, texto e objeto cabem juntos na tela. */
export const WIDE = 1.1;

export const fieldOfView = (aspect: number) => (aspect < WIDE ? 74 : 56);

/** Distância para uma área caber inteira na tela, com uma folga. */
export function distanceToFit(
	width: number,
	height: number,
	aspect: number,
): number {
	const slope = 2 * Math.tan((fieldOfView(aspect) * Math.PI) / 360);
	return 1.08 * Math.max(height / slope, width / (slope * aspect));
}

export function sceneShape(width: number, height: number): SceneShape {
	if (width / height < WIDE || width < 500) return "tall";
	return height < 420 ? "low" : "wide";
}

/** Da entrada, com o texto e o objeto à vista, ou de perto, só com o texto. */
export function storyPose(
	{ length, storyX, frames }: RoomLayout,
	aspect: number,
	upClose: boolean,
): CameraPose {
	const wall = -length + 0.14;
	if (upClose) {
		const distance = distanceToFit(STORY.width, STORY.height, aspect);
		return {
			from: [storyX, STORY.y, wall + Math.min(distance, length - 0.5)],
			at: [storyX, STORY.y, wall],
		};
	}
	if (frames.length > 0)
		return { from: [0.3, 1.85, wall + 6.3], at: [-2.2, 1.85, wall] };
	return { from: [-0.7, 1.85, wall + 6], at: [2, 1.85, wall] };
}

/** Altura vista quando a parede rola: as duas linhas e espaço para a barra. */
const SCROLL_VIEW = 3.5;
/** Largura mínima: um quadro inteiro e a beira do próximo. */
const PEEK = 2.6;

/** De quão longe olhar a parede, e que parte dela cabe na tela. */
export function wallView({ frames }: RoomLayout, aspect: number) {
	const rows = new Set(frames.map(([, y]) => y)).size;
	const width = Math.ceil(frames.length / rows) * SPACING;
	const whole = distanceToFit(width, rows * (FRAME.height + 0.3), aspect);
	const readable = distanceToFit(PEEK, SCROLL_VIEW, aspect);
	if (whole <= readable) return { width, distance: whole, share: 1 };
	const slope = 2 * Math.tan((fieldOfView(aspect) * Math.PI) / 360);
	const share = Math.min(1, (readable * slope * aspect) / width);
	return { width, distance: readable, share };
}

/** `at` vai de 0, nos primeiros quadros, a 1, nos últimos. */
export function galleryPose(
	layout: RoomLayout,
	aspect: number,
	at = 0,
): CameraPose {
	const [x, , first] = layout.frames[0];
	const { width, distance, share } = wallView(layout, aspect);
	const start = first + SPACING / 2;
	const z = start - width * (share / 2 + at * (1 - share));
	const y = share < 1 ? 1.85 : 2.05;
	return { from: [x + distance, y, z], at: [x, y, z] };
}

/**
 * De frente para um quadro, deixando livre o canto onde a interface mostra o
 * texto: embaixo em tela estreita, à esquerda em tela larga.
 */
export function framePose([x, y, z]: Vec3, aspect: number): CameraPose {
	const isWide = aspect >= WIDE;
	const distance = distanceToFit(
		FRAME.width + (isWide ? 1.6 : 0.3),
		FRAME.height + (isWide ? 0.5 : 0.3),
		aspect,
	);
	const lookY = isWide ? y : y - 0.5;
	const lookZ = isWide ? z + 0.75 : z;
	return { from: [x + distance, lookY, lookZ], at: [x, lookY, lookZ] };
}
