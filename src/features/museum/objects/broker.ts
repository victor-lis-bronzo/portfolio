import * as THREE from "three";
import type { Locale } from "@/shared/i18n/types";
import { drawText } from "../kit/draw";
import { cycle, isOn } from "../rules/objects";
import type { BuildObject } from "./contract";

const SCREEN = { width: 1.9, height: 1.12 };

/** Bancada com dois brokers, um aberto e um com cadeado, e uma tela. */
export const buildBroker: BuildObject<"broker"> = ({ kit, room, content }) => {
	const bench = new THREE.Group();
	bench.position.set(2.85, 0, -3.8);
	bench.rotation.y = -0.6;
	room.add(bench);

	kit.box(bench, [2.5, 0.08, 1], [0, 0.95, 0], "wood");
	for (const x of [-1.12, 1.12])
		kit.box(bench, [0.08, 0.92, 0.9], [x, 0.46, 0], "graphite");

	kit.box(bench, [0.6, 0.05, 0.4], [-0.75, 1.02, 0.2], "graphite");
	kit.box(bench, [0.3, 0.06, 0.2], [-0.75, 1.08, 0.2], "steel");
	for (const x of [-0.95, -0.85, -0.65, -0.55])
		kit.box(bench, [0.025, 0.25, 0.025], [x, 1.15, 0.2], "accent");

	kit.box(bench, [0.5, 0.36, 0.4], [0.75, 1.17, 0.2], "steel");
	const shackle = new THREE.Mesh(
		new THREE.TorusGeometry(0.07, 0.02, 6, 12),
		kit.material("graphite"),
	);
	shackle.position.set(0.75, 1.24, 0.42);
	bench.add(shackle);
	kit.box(bench, [0.2, 0.14, 0.06], [0.75, 1.15, 0.42], "accent");

	kit.box(bench, [0.06, 0.45, 0.06], [0, 1.2, -0.3], "graphite");
	kit.box(
		bench,
		[SCREEN.width + 0.1, SCREEN.height + 0.1, 0.05],
		[0, 2, -0.3],
		"graphite",
	);

	let actions = 0;
	let locale: Locale = "pt";
	const screen = kit.panel(bench, {
		size: [SCREEN.width, SCREEN.height],
		at: [0, 2, -0.27],
		screen: true,
		draw(g) {
			const { title, headline, detail } = cycle(content.screens, actions);
			g.fillStyle = kit.ink.screen;
			g.fillRect(0, 0, SCREEN.width, SCREEN.height);
			g.fillStyle = kit.ink.screenMuted;
			kit.font(g, 0.1);
			g.fillText(title[locale], 0.1, 0.18);
			g.fillStyle = isOn(actions) ? kit.ink.screenText : kit.ink.accent;
			kit.font(g, 0.3, 700);
			g.fillText(headline[locale], 0.1, 0.54);
			g.fillStyle = kit.ink.screenText;
			kit.font(g, 0.11);
			drawText(g, detail[locale], 0.1, 0.78, SCREEN.width - 0.2, 0.15);
		},
	});

	return {
		view: { from: [0.9, 1.85, -1.1], at: [2.85, 1.6, -3.9], width: 2.7 },
		show(nextActions, nextLocale) {
			actions = nextActions;
			locale = nextLocale;
			screen.redraw();
		},
	};
};
