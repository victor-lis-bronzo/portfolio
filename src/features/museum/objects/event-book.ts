import * as THREE from "three";
import type { TechEvent } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { drawCover } from "../kit/draw";
import type { Animation, Kit } from "../kit/kit";
import { bookSpread } from "../rules/objects";
import { inLocale } from "../rules/text";
import type { BuildObject } from "./contract";

const PAGE = { width: 0.72, height: 0.94 };
const FLAT = [-Math.PI / 2, 0, 0] as const;

/** Púlpito de madeira lisa com o livro de eventos. A folha vira de verdade. */
export const buildEventBook: BuildObject<"event-book"> = ({
	kit,
	room,
	content: { events },
}) => {
	const stand = new THREE.Group();
	stand.position.set(2.7, 0, -3.6);
	stand.rotation.y = -0.6;
	room.add(stand);
	kit.box(stand, [1, 0.125, 1], [0, 0.0625, 0], "lectern");
	kit.box(stand, [0.5, 0.875, 0.5], [0, 0.56, 0], "lectern");
	const top = new THREE.Group();
	top.position.set(0, 1.14, 0.04);
	top.rotation.x = 0.6;
	stand.add(top);
	kit.box(top, [1.375, 0.125, 1], [0, 0, 0], "lectern");
	kit.box(top, [1.56, 0.04, 1.02], [0, 0.085, 0], "book-cover");
	for (const side of [-1, 1])
		kit.box(top, [0.74, 0.03, 0.96], [side * 0.373, 0.118, 0], "paper");

	for (const y of [0.5, 1.5])
		for (const z of [-4.5, -5.5])
			kit.box(
				room,
				[1, 1, 1],
				[-4, y, z],
				[
					"bookshelf",
					"bookshelf",
					"planks",
					"planks",
					"bookshelf",
					"bookshelf",
				],
			);

	let locale: Locale = "pt";
	const page = (parent: THREE.Object3D, x: number, y: number) => {
		let event: TechEvent | undefined;
		const panel = kit.panel(parent, {
			size: [PAGE.width, PAGE.height],
			at: [x, y, 0],
			rotation: FLAT,
			resolution: 720,
			draw: (g, image) => drawPage(kit, g, image, events, event, locale),
		});
		return {
			set(next: TechEvent | undefined) {
				event = next;
				panel.redraw();
			},
		};
	};
	const left = page(top, -0.374, 0.136);
	const right = page(top, 0.374, 0.136);

	// A folha que vira: duas faces presas ao eixo da lombada.
	const spine = new THREE.Group();
	spine.position.y = 0.14;
	top.add(spine);
	const front = page(spine, 0.374, 0.002);
	const reverse = new THREE.Group();
	reverse.rotation.z = Math.PI;
	spine.add(reverse);
	const back = page(reverse, -0.374, 0.002);
	spine.visible = false;

	const spreadAt = (actions: number) => bookSpread(events, actions);
	let turning: Animation | null = null;
	return {
		view: { from: [1.62, 2.25, -2.05], at: [2.68, 1.24, -3.62], width: 1.8 },
		show(actions, nextLocale, animated) {
			locale = nextLocale;
			turning?.finish();
			turning = null;
			const now = spreadAt(actions);
			if (!animated) {
				left.set(now.left);
				right.set(now.right);
				return;
			}
			front.set(spreadAt(actions - 1).right);
			back.set(now.left);
			right.set(now.right);
			spine.rotation.z = 0;
			spine.visible = true;
			turning = kit.animate(750, (t) => {
				spine.rotation.z = Math.PI * t;
				if (t < 1) return;
				left.set(now.left);
				spine.visible = false;
			});
		},
	};
};

function drawPage(
	kit: Kit,
	g: CanvasRenderingContext2D,
	image: (path: string) => HTMLImageElement | null,
	events: readonly TechEvent[],
	event: TechEvent | undefined,
	locale: Locale,
) {
	const { width, height } = PAGE;
	g.fillStyle = kit.ink.page;
	g.fillRect(0, 0, width, height);
	if (!event) return;

	const photo = event.photo ? image(event.photo) : null;
	const box = { x: 0.06, y: 0.08, width: width - 0.12, height: 0.45 };
	g.fillStyle = "#cdbb90";
	g.fillRect(box.x, box.y, box.width, box.height);
	if (photo)
		drawCover(
			g,
			photo,
			box.x + 0.012,
			box.y + 0.012,
			box.width - 0.024,
			box.height - 0.024,
		);
	g.fillStyle = "#7a4a26";
	for (const x of [box.x - 0.012, box.x + box.width - 0.028])
		for (const y of [box.y - 0.012, box.y + box.height - 0.028])
			g.fillRect(x, y, 0.04, 0.04);

	g.textAlign = "center";
	g.fillStyle = "#7a2a1a";
	kit.font(g, 0.105, 500, "pixel");
	g.fillText(inLocale(event.name, locale), width / 2, 0.66, width - 0.08);
	g.fillStyle = "#6b5a34";
	kit.font(g, 0.055);
	const count = `${events.indexOf(event) + 1}/${events.length}`;
	g.fillText(
		event.year ? `${event.year}  ·  ${count}` : count,
		width / 2,
		height - 0.07,
	);
}
