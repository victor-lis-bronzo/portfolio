import * as THREE from "three";
import type { Locale } from "@/shared/i18n/types";
import { drawCover, drawEmblem, drawPixelArt, drawText } from "../kit/draw";
import type { BuildObject } from "./contract";

/** Mural em pé, para celular: um passo por linha. */
const TALL = { width: 2.9, height: 3.6, y: 2.05, row: 0.52 };

const WALL = -4.46;
const CENTER = -4;
const FACING = [0, Math.PI / 2, 0] as const;
/** O que cabe na parede sem tocar nos cantos. */
const MAX_WIDTH = 7.6;

/** Recepção: nome e foto ao fundo; trajetória e ferramentas na parede. */
export const buildCareerWall: BuildObject<"career-wall"> = ({
	kit,
	room,
	content: { profile, steps, skills },
}) => {
	let locale: Locale = "pt";
	const still = { castShadow: false };
	const wide = new THREE.Group();
	const tall = new THREE.Group();
	tall.visible = false;
	room.add(wide, tall);

	const spacing = 1.4;
	const width = Math.min(MAX_WIDTH, steps.length * spacing);
	const scale = width / (steps.length * spacing);
	kit.box(
		wide,
		[0.03, 0.05, width - spacing * scale],
		[WALL - 0.02, 2.95, CENTER],
		"book-cover",
		still,
	);
	const path = kit.panel(wide, {
		size: [width, 1.45 * scale],
		at: [WALL, 3 - 0.35 * scale, CENTER],
		rotation: FACING,
		resolution: 300,
		draw(g, image) {
			g.scale(scale, scale);
			g.textAlign = "center";
			steps.forEach((step, i) => {
				const x = (i + 0.5) * spacing;
				drawEmblem(g, image, step, x - 0.4, 0.02, 0.8);
				g.fillStyle = kit.ink.text;
				kit.font(g, 0.17, 700);
				g.fillText(step.place, x, 1.02);
				kit.font(g, 0.12);
				g.fillText(step.role[locale], x, 1.2);
				g.fillStyle = kit.ink.muted;
				g.fillText(step.date[locale], x, 1.36);
			});
		},
	});

	// Sempre em duas fileiras: com mais ferramentas, os espaços encolhem.
	const columns = Math.max(6, Math.ceil(skills.length / 2));
	const rows = Math.ceil(skills.length / columns);
	const skillScale = Math.min(1, MAX_WIDTH / (columns * 0.95));
	kit.panel(wide, {
		size: [columns * 0.95 * skillScale, rows * 0.76 * skillScale],
		at: [WALL, 1.08, CENTER],
		rotation: FACING,
		resolution: 300,
		draw(g, image) {
			g.scale(skillScale, skillScale);
			g.textAlign = "center";
			skills.forEach(({ name, icon }, i) => {
				const x = ((i % columns) + 0.5) * 0.95;
				const y = Math.floor(i / columns) * 0.76 + 0.02;
				drawSlot(g, x - 0.25, y, 0.5);
				drawPixelArt(g, image(`skills/${icon}.png`), x - 0.2, y + 0.05, 0.4);
				g.fillStyle = kit.ink.text;
				kit.font(g, 0.115);
				g.fillText(name, x, y + 0.65);
			});
		},
	});

	const list = kit.panel(tall, {
		size: [TALL.width, TALL.height],
		at: [WALL, TALL.y, CENTER],
		rotation: FACING,
		resolution: 400,
		draw(g, image) {
			const fit = Math.min(1, 5 / steps.length);
			g.save();
			g.scale(fit, fit);
			const right = TALL.width / fit;
			g.fillStyle = "#5a2d16";
			g.fillRect(0.215, 0.23, 0.03, (steps.length - 1) * TALL.row);
			steps.forEach((step, i) => {
				const y = i * TALL.row;
				drawEmblem(g, image, step, 0, y, 0.46);
				g.fillStyle = kit.ink.text;
				kit.font(g, 0.18, 700);
				g.fillText(step.place, 0.6, y + 0.2);
				kit.font(g, 0.14);
				g.fillText(step.role[locale], 0.6, y + 0.39, right - 0.6);
				g.fillStyle = kit.ink.muted;
				g.textAlign = "right";
				g.fillText(step.date[locale], right, y + 0.2);
				g.textAlign = "left";
			});
			g.restore();

			const shrink = 6 / columns;
			const cell = TALL.width / columns;
			g.textAlign = "center";
			skills.forEach(({ name, icon }, i) => {
				const x = ((i % columns) + 0.5) * cell;
				const y = 2.64 + Math.floor(i / columns) * 0.5;
				const size = 0.34 * shrink;
				drawSlot(g, x - size / 2, y, size);
				const inner = size * 0.8;
				drawPixelArt(
					g,
					image(`skills/${icon}.png`),
					x - inner / 2,
					y + size * 0.1,
					inner,
				);
				g.fillStyle = kit.ink.text;
				kit.font(g, 0.09 * shrink);
				g.fillText(name, x, y + size + 0.1 * shrink, cell);
			});
		},
	});

	const sign = kit.panel(room, {
		size: [2.3, 0.8],
		at: [-3.1, 1.35, -7.77],
		draw(g) {
			// Um véu sobre o veio da madeira, para a letra pequena ficar legível.
			g.fillStyle = "rgba(188, 152, 98, 0.7)";
			g.fillRect(0, 0, 2.3, 0.8);
			g.fillStyle = "#1b1206";
			g.textAlign = "center";
			kit.font(g, 0.25, 700);
			g.fillText(profile.name, 1.15, 0.29, 2.2);
			kit.font(g, 0.155, 700);
			drawText(g, profile.role[locale], 1.15, 0.51, 2.2, 0.19);
		},
	});
	kit.box(room, [2.5, 1, 0.06], [-3.1, 1.35, -7.83], "planks", still);
	if (profile.photo) {
		const { photo } = profile;
		kit.box(room, [1.37, 1.37, 0.06], [-3.1, 2.75, -7.83], "frame", still);
		kit.panel(room, {
			size: [1.25, 1.25],
			at: [-3.1, 2.75, -7.78],
			draw(g, image) {
				const loaded = image(photo);
				if (loaded) drawCover(g, loaded, 0, 0, 1.25, 1.25);
			},
		});
	}

	return {
		entrance: { from: [0.15, 1.85, -1.5], at: [-0.1, 1.95, -8] },
		view: {
			from: [2, 2, CENTER],
			at: [-4.5, 1.95, CENTER],
			width: width + 0.2,
		},
		adapt(shape) {
			tall.visible = shape === "tall";
			wide.visible = shape !== "tall";
			if (shape === "tall")
				return {
					// Mais baixo que o mural: sobra espaço para o nome da sala.
					from: [-3, TALL.y - 0.2, CENTER],
					at: [WALL, TALL.y - 0.2, CENTER],
					width: TALL.width,
					height: TALL.height + 0.4,
				};
			// Deitado só cabe uma faixa: a trajetória, de perto.
			if (shape === "low")
				return {
					from: [-3, 2.65, CENTER],
					at: [WALL, 2.65, CENTER],
					width,
					height: 1.5,
				};
			return this.view;
		},
		show(_actions, nextLocale) {
			locale = nextLocale;
			path.redraw();
			list.redraw();
			sign.redraw();
		},
	};
};

/** Um nicho de inventário, com a sombra do jogo. */
function drawSlot(
	g: CanvasRenderingContext2D,
	x: number,
	y: number,
	size: number,
) {
	const edge = size / 18;
	g.fillStyle = "#ffffff";
	g.fillRect(x, y, size, size);
	g.fillStyle = "#373737";
	g.fillRect(x, y, size - edge, size - edge);
	g.fillStyle = "#8b8b8b";
	g.fillRect(x + edge, y + edge, size - 2 * edge, size - 2 * edge);
}
