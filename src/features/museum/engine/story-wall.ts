import type { Object3D } from "three";
import type { Room } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { drawEmblem, wrapLines } from "../kit/draw";
import type { Animation, Kit } from "../kit/kit";
import { type RoomLayout, STORY } from "./layout";

const TEXT = 0.22;
const LINE = 0.3;
const WORD_MS = 45;
const FADE_WORDS = 4;

export interface StoryWall {
	mesh: Object3D;
	/** "write" faz o parágrafo surgir palavra por palavra. */
	show(page: number, locale: Locale, mode: "blank" | "write" | "full"): void;
}

/** A história da sala, escrita na parede. Começa em branco. */
export function buildStoryWall(
	kit: Kit,
	parent: Object3D,
	room: Room,
	{ length, storyX }: RoomLayout,
): StoryWall {
	let page = 0;
	let locale: Locale = "pt";
	/** Quantas palavras já surgiram. Fração = palavra ainda aparecendo. */
	let written = 0;
	let writing: Animation | null = null;

	const panel = kit.panel(parent, {
		size: [STORY.width, STORY.height],
		at: [storyX, STORY.y, -length + 0.14],
		draw(g, image) {
			drawEmblem(g, image, room, 0, 0, 0.5);
			g.fillStyle = kit.ink.text;
			kit.font(g, 0.36, 700);
			g.fillText(room.name[locale], 0.62, 0.38, STORY.width - 0.64);
			kit.font(g, TEXT);
			let index = 0;
			// As linhas são calculadas antes, para nada pular enquanto escreve.
			wrapLines(g, room.story[page][locale], STORY.width - 0.04).forEach(
				(line, row) => {
					let x = 0;
					for (const word of line.split(" ")) {
						const age = (written - index++) / FADE_WORDS;
						if (age > 0) {
							g.globalAlpha = Math.min(1, age);
							g.fillText(word, x, 0.98 + row * LINE);
						}
						x += g.measureText(`${word} `).width;
					}
				},
			);
			g.globalAlpha = 1;
			if (written > 0 && room.story.length > 1) {
				g.fillStyle = kit.ink.muted;
				kit.font(g, 0.12);
				g.fillText(`${page + 1}/${room.story.length}`, 0, STORY.height - 0.05);
			}
		},
	});

	return {
		mesh: panel.mesh,
		show(nextPage, nextLocale, mode) {
			writing?.finish();
			writing = null;
			page = nextPage;
			locale = nextLocale;
			const total = room.story[page][locale].split(" ").length + FADE_WORDS;
			if (mode !== "write") {
				written = mode === "full" ? total : 0;
				panel.redraw();
				return;
			}
			written = 0;
			writing = kit.animate(
				total * WORD_MS,
				(t) => {
					written = t * total;
					panel.redraw();
				},
				"linear",
			);
		},
	};
}
