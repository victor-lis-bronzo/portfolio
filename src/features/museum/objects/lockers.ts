import * as THREE from "three";
import type { Animation } from "../kit/kit";
import { isOn } from "../rules/objects";
import type { BuildObject } from "./contract";

const ROWS = 4;
const COLUMNS = 3;
const CHOSEN = 7;
const SCREEN = { width: 0.56, height: 0.76 };
// Um rosto em pixels: 0 fundo, 1 cabelo, 2 pele, 3 olho, 4 boca.
const FACE = [
	"01111110",
	"11111111",
	"11222211",
	"12222221",
	"12322321",
	"12222221",
	"02244220",
	"00222200",
];
const FACE_COLORS = ["", "#4a3322", "#c79a76", "#2b2420", "#8c5a47"];

/** O leitor reconhece o rosto, a lâmpada acende e o armário abre. */
export const buildLockers: BuildObject<"lockers"> = ({ kit, room }) => {
	const cabinet = new THREE.Group();
	cabinet.position.set(4.2, 0, -3.6);
	cabinet.rotation.y = Math.PI;
	room.add(cabinet);
	kit.box(cabinet, [0.55, 2.5, 2.1], [0, 1.25, 0], "graphite");
	const doors = Array.from({ length: ROWS * COLUMNS }, (_, i) => {
		const hinge = new THREE.Group();
		const row = Math.floor(i / COLUMNS);
		hinge.position.set(0.285, 0.36 + row * 0.6, 0.96 - (i % COLUMNS) * 0.65);
		cabinet.add(hinge);
		kit.box(hinge, [0.03, 0.54, 0.6], [0, 0, -0.31], "light");
		kit.box(
			hinge,
			[0.035, 0.07, 0.05],
			[0.01, 0, -0.53],
			i === CHOSEN ? "accent" : "graphite",
		);
		return hinge;
	});
	const door = doors[CHOSEN];
	const parcel = kit.box(cabinet, [0.26, 0.26, 0.32], [0.16, 1.45, 0], "wood");

	const reader = new THREE.Group();
	reader.position.set(4.05, 0, -5.6);
	reader.rotation.y = -1;
	room.add(reader);
	kit.box(reader, [0.5, 0.08, 0.4], [0, 0.04, 0], "graphite");
	kit.box(reader, [0.12, 1, 0.12], [0, 0.55, 0], "steel");
	kit.box(reader, [0.68, 0.9, 0.12], [0, 1.45, 0], "graphite");
	const lamp = kit.box(reader, [0.4, 0.4, 0.4], [0, 2.1, 0], "lamp-off", {
		sides: [0, 0, 1, 1],
	});

	/** 0 parado, 0 a 1 lendo, 1 reconhecido. */
	let scan = 0;
	const screen = kit.panel(reader, {
		size: [SCREEN.width, SCREEN.height],
		at: [0, 1.45, 0.065],
		screen: true,
		draw(g) {
			const { width, height } = SCREEN;
			g.fillStyle = kit.ink.screen;
			g.fillRect(0, 0, width, height);
			const pixel = 0.05;
			const left = (width - 8 * pixel) / 2;
			FACE.forEach((line, y) => {
				[...line].forEach((code, x) => {
					if (code === "0") return;
					g.fillStyle = FACE_COLORS[Number(code)];
					g.fillRect(
						left + x * pixel,
						0.1 + y * pixel,
						pixel + 0.002,
						pixel + 0.002,
					);
				});
			});
			const done = scan >= 1;
			g.strokeStyle = done ? "#5fb878" : kit.ink.screenMuted;
			g.lineWidth = 0.014;
			g.strokeRect(0.05, 0.06, width - 0.1, 0.48);
			if (scan > 0 && !done) {
				g.fillStyle = kit.ink.accent;
				g.fillRect(0.05, 0.06 + 0.47 * scan, width - 0.1, 0.014);
			}
			g.fillStyle = done ? "#5fb878" : "#4a4f53";
			g.fillRect(0.05, 0.62, (width - 0.1) * scan || 0.0001, 0.05);
		},
	});

	let moving: Animation[] = [];
	const finish = () => {
		for (const animation of moving) animation.finish();
		moving = [];
	};
	const setLamp = (on: boolean) => {
		lamp.material = kit.material(on ? "lamp-on" : "lamp-off");
	};
	const swing = (open: boolean, animated: boolean) => {
		const start = door.rotation.y;
		const end = open ? 1.9 : 0;
		const inside = parcel.position.x;
		const step = (t: number) => {
			door.rotation.y = start + (end - start) * t;
			parcel.position.x = inside + ((open ? 0.36 : 0.1) - inside) * t;
			parcel.visible = open || t < 1;
		};
		if (animated) moving.push(kit.animate(700, step));
		else step(1);
	};

	let shown = -1;
	return {
		view: { from: [0.2, 1.8, -2.4], at: [3.9, 1.4, -4.6], width: 3.2 },
		show(actions, _locale, animated) {
			// Trocar de idioma não repete a leitura.
			if (actions === shown) return;
			shown = actions;
			finish();
			const open = isOn(actions);
			if (!open || !animated) {
				scan = open ? 1 : 0;
				screen.redraw();
				setLamp(open);
				swing(open, animated);
				return;
			}
			moving.push(
				kit.animate(1100, (t) => {
					scan = t;
					screen.redraw();
					if (t < 1) return;
					setLamp(true);
					swing(true, true);
				}),
			);
		},
	};
};
