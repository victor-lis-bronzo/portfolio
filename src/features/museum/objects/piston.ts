import * as THREE from "three";
import type { Animation } from "../kit/kit";
import { isOn } from "../rules/objects";
import type { BuildObject } from "./contract";

const EXTENDED = 0.95;

/** Pistão, tocha, fio e lâmpada, montados sobre pedra lisa. */
export const buildPiston: BuildObject<"piston"> = ({ kit, room }) => {
	kit.box(room, [3, 0.5, 2], [2.8, 0.25, -3.9], "smooth-stone");
	const model = new THREE.Group();
	model.scale.setScalar(0.85);
	model.position.set(2.8, 0.29, -3.9);
	room.add(model);

	const side = "piston-side";
	kit.box(
		model,
		[1, 0.75, 1],
		[-0.85, 0.625, -0.2],
		[side, side, "piston-inner", "piston-bottom", side, side],
		{ sides: [0, 0, 1, 0.75] },
	);
	const head = new THREE.Group();
	model.add(head);
	kit.box(
		head,
		[1, 0.25, 1],
		[-0.85, 1.125, -0.2],
		[side, side, "piston-top", "piston-top", side, side],
		{ sides: [0, 0.75, 1, 1] },
	);
	const arm = kit.box(head, [0.25, 1, 0.25], [-0.85, 0.5, -0.2], side, {
		sides: [0, 0.75, 1, 1],
	});
	turnSides(arm);

	const lamp = kit.box(model, [1, 1, 1], [0.95, 0.75, -0.2], "lamp-off");
	const torch = kit.box(
		model,
		[0.125, 0.625, 0.125],
		[0.05, 0.56, 0.5],
		"redstone-torch",
		{ sides: [7 / 16, 0, 9 / 16, 10 / 16] },
	);
	const uv = torch.geometry.attributes.uv;
	for (let i = 8; i < 16; i++)
		uv.setXY(i, uv.getX(i) ? 9 / 16 : 7 / 16, uv.getY(i) ? 10 / 16 : 8 / 16);

	let moving: Animation | null = null;
	return {
		view: { from: [0, 1.9, -1.2], at: [2.8, 1.1, -4], width: 3.4 },
		show(actions, _locale, animated) {
			moving?.finish();
			const on = isOn(actions);
			lamp.material = kit.material(on ? "lamp-on" : "lamp-off");
			const start = head.position.y;
			const end = on ? EXTENDED : 0;
			const step = (t: number) => {
				head.position.y = start + (end - start) * t;
			};
			if (animated) moving = kit.animate(260, step);
			else step(1);
		},
	};
};

/** A haste usa a madeira do topo da textura, em pé. */
function turnSides({ geometry }: THREE.Mesh) {
	const uv = geometry.attributes.uv;
	for (const face of [0, 1, 4, 5])
		[
			[0, 0.75],
			[0, 1],
			[1, 0.75],
			[1, 1],
		].forEach(([u, v], corner) => {
			uv.setXY(face * 4 + corner, u, v);
		});
}
