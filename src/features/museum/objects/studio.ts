import * as THREE from "three";
import type { Locale } from "@/shared/i18n/types";
import { drawText, wrapLines } from "../kit/draw";
import { cycle } from "../rules/objects";
import type { BuildObject } from "./contract";

const SCREEN = { width: 2.3, height: 1.5 };

/** Um estúdio fitness: esteira, halteres, anilhas e o assistente na parede. */
export const buildStudio: BuildObject<"chat"> = ({ kit, room, content }) => {
	kit.box(room, [2.12, 0.012, 2.62], [2.95, 0.006, -3.1], "carpet-edge", {
		castShadow: false,
	});
	kit.box(room, [2, 0.016, 2.5], [2.95, 0.01, -3.1], "carpet", {
		castShadow: false,
	});

	const treadmill = new THREE.Group();
	treadmill.position.set(3, 0, -3.1);
	treadmill.rotation.y = Math.PI - 0.55;
	room.add(treadmill);
	kit.box(treadmill, [0.8, 0.18, 1.8], [0, 0.12, 0], "graphite");
	kit.box(treadmill, [0.52, 0.02, 1.6], [0, 0.22, -0.02], "belt");
	for (const side of [-1, 1]) {
		kit.box(treadmill, [0.1, 0.03, 1.7], [side * 0.33, 0.225, 0], "steel");
		kit.box(
			treadmill,
			[0.07, 1.15, 0.07],
			[side * 0.36, 0.75, 0.78],
			"graphite",
		);
		kit.box(treadmill, [0.06, 0.06, 0.6], [side * 0.36, 1.02, 0.5], "steel");
	}
	const display = kit.box(
		treadmill,
		[0.86, 0.42, 0.08],
		[0, 1.42, 0.76],
		"graphite",
	);
	display.rotation.x = 0.35;
	kit.box(treadmill, [0.5, 0.26, 0.02], [0, 1.43, 0.71], "light").rotation.x =
		0.35;
	kit.box(treadmill, [0.12, 0.05, 0.02], [0, 1.2, 0.74], "accent");

	const rack = new THREE.Group();
	rack.position.set(4.2, 0, -5.9);
	rack.rotation.y = -Math.PI / 2;
	room.add(rack);
	for (const side of [-1, 1])
		kit.box(rack, [0.08, 1, 0.5], [side * 0.95, 0.5, 0], "graphite");
	for (const y of [0.42, 0.86]) {
		kit.box(rack, [1.9, 0.05, 0.42], [0, y, 0], "steel");
		for (let i = 0; i < 4; i++) {
			const x = -0.69 + i * 0.46;
			kit.box(rack, [0.2, 0.05, 0.05], [x, y + 0.13, 0], "steel");
			for (const side of [-0.14, 0.14])
				kit.box(rack, [0.09, 0.2, 0.2], [x + side, y + 0.13, 0], "graphite");
		}
	}
	(
		[
			[0.3, "purple"],
			[0.25, "graphite"],
			[0.2, "steel"],
		] as const
	).forEach(([radius, material], i) => {
		const plate = new THREE.Mesh(
			new THREE.CylinderGeometry(radius, radius, 0.07, 8),
			kit.material(material),
		);
		plate.rotation.z = Math.PI / 2;
		plate.position.set(4.3 - i * 0.09, radius + 0.02, -4.55);
		plate.castShadow = true;
		room.add(plate);
	});

	const { width, height } = SCREEN;
	kit.box(
		room,
		[0.06, height + 0.1, width + 0.1],
		[4.46, 2.35, -5.75],
		"graphite",
		{ castShadow: false },
	);
	let actions = 0;
	let locale: Locale = "pt";
	const screen = kit.panel(room, {
		size: [width, height],
		at: [4.42, 2.35, -5.75],
		rotation: [0, -Math.PI / 2, 0],
		screen: true,
		draw(g) {
			const { question, answer, button } = cycle(content.exchanges, actions);
			g.fillStyle = kit.ink.screenText;
			g.fillRect(0, 0, width, height);
			g.fillStyle = kit.ink.text;
			kit.font(g, 0.1, 700);
			g.fillText(content.title[locale], 0.1, 0.18);

			const bubble = (
				text: string,
				x: number,
				y: number,
				fill: string,
				color: string,
			) => {
				kit.font(g, 0.105);
				const lines = wrapLines(g, text, 1.45).length;
				const size = 0.13 + lines * 0.14;
				g.fillStyle = fill;
				g.fillRect(x, y, 1.65, size);
				g.fillStyle = color;
				drawText(g, text, x + 0.1, y + 0.155, 1.45, 0.14);
				return y + size + 0.08;
			};
			const next = bubble(
				question[locale],
				0.55,
				0.29,
				"#d3d0c9",
				kit.ink.text,
			);
			const end = bubble(
				answer[locale],
				0.1,
				next,
				kit.ink.text,
				kit.ink.screenText,
			);
			kit.font(g, 0.1, 700);
			const label = button[locale];
			g.fillStyle = "#64209c";
			g.fillRect(0.1, end, g.measureText(label).width + 0.24, 0.22);
			g.fillStyle = "#ffffff";
			g.fillText(label, 0.22, end + 0.145);
		},
	});

	return {
		view: { from: [-0.5, 1.95, -3], at: [4.1, 1.5, -4.75], width: 4 },
		show(nextActions, nextLocale) {
			actions = nextActions;
			locale = nextLocale;
			screen.redraw();
		},
	};
};
