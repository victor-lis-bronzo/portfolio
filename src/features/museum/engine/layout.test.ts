// @vitest-environment node
import { expect, it } from "vitest";
import type { Room } from "@/content/types";
import { FRAME, layoutRooms } from "./layout";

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
