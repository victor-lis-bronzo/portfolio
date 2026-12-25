// @vitest-environment node
import { expect, it } from "vitest";
import type { Room } from "@/content/types";
import {
	distanceToFit,
	FRAME,
	galleryPose,
	layoutRooms,
	ROOM,
	wallView,
} from "./layout";

const both = { pt: "a", en: "a" };
const roomWith = (count: number): Room => ({
	id: `${count}`,
	name: both,
	item: "book",
	story: [both],
	gallery: Array.from({ length: count }, (_, i) => ({
		id: `${i}`,
		name: `${i}`,
		text: both,
	})),
});

it.each([0, 1, 3, 4, 6, 7, 12, 25])(
	"%i quadros cabem na parede sem se sobrepor",
	(count) => {
		const [room, next] = layoutRooms([roomWith(count), roomWith(0)]);
		expect(room.frames).toHaveLength(count);
		expect(next.start).toBe(-room.length);
		for (const [i, [, y, z]] of room.frames.entries()) {
			expect(z + FRAME.width / 2).toBeLessThan(0);
			expect(z - FRAME.width / 2).toBeGreaterThan(-room.length);
			for (const [, otherY, otherZ] of room.frames.slice(i + 1))
				expect(
					Math.abs(z - otherZ) > FRAME.width ||
						Math.abs(y - otherY) > FRAME.height,
				).toBe(true);
		}
	},
);

it.each([1, 6, 12, 25])("com %i quadros, a rolagem mostra todos", (count) => {
	const [room] = layoutRooms([roomWith(count)]);
	const z = room.frames.map((frame) => frame[2]);
	for (const aspect of [0.7, 0.9, 1.8, 2.9]) {
		const { width, distance, share } = wallView(room, aspect);
		expect(distance).toBeLessThan(ROOM.width);
		// Um quadro inteiro cabe na largura, em qualquer tela.
		expect(distance).toBeGreaterThanOrEqual(
			distanceToFit(FRAME.width, FRAME.height, aspect),
		);
		const half = (width * share) / 2;
		const start = galleryPose(room, aspect, 0).at[2];
		const end = galleryPose(room, aspect, 1).at[2];
		if (share === 1) expect(start).toBeCloseTo(end);
		else {
			expect(start + half).toBeGreaterThan(Math.max(...z) + FRAME.width / 2);
			expect(end - half).toBeLessThan(Math.min(...z) - FRAME.width / 2);
		}
	}
});
