import * as THREE from "three";
import type { Kit } from "../kit/kit";
import { ROOM, type RoomLayout } from "./layout";

const WALL = 0.25;
/** A parede termina dentro da madeira: duas faces no mesmo plano piscam. */
const TUCK = 0.1;
const STILL = { castShadow: false };
const ACROSS = { castShadow: false, grain: "horizontal" } as const;

/** Paredes, piso, rodapés e a porta de saída de uma sala. */
export function buildRoom(
	kit: Kit,
	{ length }: RoomLayout,
	{ isFirst, isLast }: { isFirst: boolean; isLast: boolean },
) {
	const room = new THREE.Group();
	const { width, height, door } = ROOM;
	const middle = -length / 2;

	kit.box(room, [width, 0.2, length], [0, -0.1, middle], "floor", STILL);
	kit.box(room, [1, 0.012, length], [0, 0.006, middle], "path", STILL);

	for (const side of [-1, 1]) {
		const wall = side * (width / 2 + WALL / 2);
		kit.box(room, [WALL, height, length], [wall, height / 2, middle], "wall", {
			...STILL,
		});
		kit.box(
			room,
			[0.07, 0.25, length],
			[side * (width / 2 - 0.035), 0.125, middle],
			"trim",
			ACROSS,
		);
		kit.box(
			room,
			[0.37, 0.25, length],
			[wall, height + 0.125, middle],
			"trim",
			ACROSS,
		);
	}
	kit.box(
		room,
		[width, 0.25, 0.37],
		[0, height + 0.125, -length],
		"trim",
		ACROSS,
	);

	if (isFirst) {
		kit.box(room, [width, height, WALL], [0, height / 2, WALL / 2], "wall", {
			...STILL,
		});
		kit.box(room, [width, 0.25, 0.07], [0, 0.125, -0.035], "trim", ACROSS);
		kit.box(
			room,
			[width, 0.25, 0.37],
			[0, height + 0.125, WALL / 2],
			"trim",
			ACROSS,
		);
	}
	if (isLast) {
		kit.box(
			room,
			[width, height, WALL],
			[0, height / 2, -length],
			"wall",
			STILL,
		);
		kit.box(
			room,
			[width, 0.25, 0.07],
			[0, 0.125, -length + 0.16],
			"trim",
			ACROSS,
		);
		return room;
	}

	const sideWidth = (width - door) / 2 - TUCK;
	for (const side of [-1, 1]) {
		const x = side * (door / 2 + TUCK + sideWidth / 2);
		kit.box(
			room,
			[sideWidth, height, WALL],
			[x, height / 2, -length],
			"wall",
			STILL,
		);
		kit.box(
			room,
			[sideWidth, 0.25, 0.07],
			[x, 0.125, -length + 0.16],
			"trim",
			ACROSS,
		);
		// O outro lado da mesma parede, visto por quem olha para trás.
		kit.box(
			room,
			[sideWidth, 0.25, 0.07],
			[x, 0.125, -length - 0.16],
			"trim",
			ACROSS,
		);
		kit.box(
			room,
			[0.25, door + 0.25, 0.37],
			[side * (door / 2 + 0.125), (door + 0.25) / 2, -length],
			"trim",
			STILL,
		);
	}
	kit.box(
		room,
		[door + 2 * TUCK, height - door - TUCK, WALL],
		[0, (height + door + TUCK) / 2, -length],
		"wall",
		STILL,
	);
	kit.box(room, [door, 0.25, 0.37], [0, door + 0.125, -length], "trim", ACROSS);
	return room;
}
