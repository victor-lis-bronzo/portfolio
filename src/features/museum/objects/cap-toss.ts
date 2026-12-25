import * as THREE from "three";
import type { Animation } from "../kit/kit";
import type { BuildObject } from "./contract";

const HOOP = new THREE.Vector3(0, 1.85, -0.75);
const CAPS = [
	[-0.3, 0.35],
	[0.1, 0.6],
	[0.32, 0.2],
];

/** A máquina do Eco-Play: a tampinha voa, passa no aro e o placar soma. */
export const buildCapToss: BuildObject<"cap-toss"> = ({ kit, room }) => {
	const machine = new THREE.Group();
	machine.position.set(2.75, 0, -3.6);
	machine.rotation.y = -0.75;
	room.add(machine);

	for (const x of [-0.6, 0.6])
		for (const z of [-0.9, 0.9])
			kit.box(machine, [0.1, 0.8, 0.1], [x, 0.4, z], "graphite");
	kit.box(machine, [1.4, 0.1, 2.2], [0, 0.95, 0], "wood").rotation.x = 0.16;
	for (const x of [-0.7, 0.7])
		kit.box(machine, [0.06, 0.5, 2.2], [x, 1.2, 0], "wood").rotation.x = 0.16;
	kit.box(machine, [1.4, 1.4, 0.08], [0, 2, -1.05], "light");
	kit.box(machine, [1, 1, 0.06], [0, 2.02, -1.01], "target");
	kit.box(machine, [1.4, 0.36, 0.2], [0, 2.87, -1.05], "graphite");

	const hoop = new THREE.Mesh(
		new THREE.TorusGeometry(0.24, 0.03, 8, 12),
		kit.material("accent"),
	);
	hoop.rotation.x = Math.PI / 2;
	hoop.position.copy(HOOP);
	hoop.castShadow = true;
	machine.add(hoop);

	const caps = CAPS.map(([x, z]) => {
		const cap = new THREE.Mesh(
			new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12),
			kit.material("accent"),
		);
		cap.position.set(x, 1.05 - z * 0.16, z);
		cap.castShadow = true;
		machine.add(cap);
		return { cap, home: cap.position.clone() };
	});

	let score = 0;
	const board = kit.panel(machine, {
		size: [1, 0.28],
		at: [0, 2.87, -0.94],
		screen: true,
		draw(g) {
			g.fillStyle = kit.ink.screen;
			g.fillRect(0, 0, 1, 0.28);
			g.fillStyle = kit.ink.accent;
			g.textAlign = "center";
			kit.font(g, 0.32, 500, "pixel");
			g.fillText(String(score).padStart(3, "0"), 0.5, 0.245);
		},
	});

	let flight: Animation | null = null;
	return {
		view: { from: [0.4, 1.9, -0.9], at: [2.8, 1.65, -3.9], width: 2.4 },
		show(actions, _locale, animated) {
			flight?.finish();
			const settle = () => {
				score = actions;
				board.redraw();
			};
			if (!animated) return settle();
			const { cap, home } = caps[(actions - 1) % caps.length];
			flight = kit.animate(900, (t) => {
				cap.position.lerpVectors(home, HOOP, t);
				cap.position.y += Math.sin(Math.PI * t) * 1.2;
				cap.rotation.x = t * 9;
				if (t < 1) return;
				cap.position.copy(home);
				cap.rotation.x = 0;
				settle();
			});
		},
	};
};
