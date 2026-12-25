import type { Object3D } from "three";
import type { GalleryItem } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { drawCover, drawPixelArt, drawText } from "../kit/draw";
import type { GetImage, Kit, Vec3 } from "../kit/kit";
import { inLocale } from "../rules/text";
import { FRAME } from "./layout";

const EDGE = 1 / 16;
const PAD = 0.06;
const PICTURE = { width: FRAME.width - 2 * PAD, height: 0.82 };

export interface Picture {
	mesh: Object3D;
	show(locale: Locale): void;
}

/** Um quadro na parede esquerda: moldura, imagem (ou item) e nome. */
export function hangFrame(
	kit: Kit,
	parent: Object3D,
	item: GalleryItem,
	[x, y, z]: Vec3,
): Picture {
	let locale: Locale = "pt";
	const { width, height } = FRAME;
	const still = { castShadow: false };
	for (const side of [-1, 1]) {
		kit.box(
			parent,
			[EDGE, EDGE, width + 2 * EDGE],
			[x + EDGE / 2, y + side * (height / 2 + EDGE / 2), z],
			"frame",
			{ ...still, grain: "horizontal" },
		);
		kit.box(
			parent,
			[EDGE, height, EDGE],
			[x + EDGE / 2, y, z + side * (width / 2 + EDGE / 2)],
			"frame",
			still,
		);
	}
	const panel = kit.panel(parent, {
		size: [width, height],
		at: [x + 0.02, y, z],
		rotation: [0, Math.PI / 2, 0],
		resolution: 512,
		draw(g, image) {
			g.fillStyle = kit.ink.paper;
			g.fillRect(0, 0, width, height);
			const name = inLocale(item.name, locale);
			if (item.note && !item.photo) {
				drawHeadline(kit, g, image, item, name, inLocale(item.note, locale));
				return;
			}
			const photo = item.photo ? image(item.photo) : null;
			if (photo) drawCover(g, photo, PAD, PAD, PICTURE.width, PICTURE.height);
			else {
				// Sem foto não há arte inventada: só o item escolhido no conteúdo.
				g.fillStyle = "#dedcd6";
				g.fillRect(PAD, PAD, PICTURE.width, PICTURE.height);
				if (item.item)
					drawPixelArt(
						g,
						image(`items/${item.item}.png`),
						width / 2 - 0.28,
						PAD + PICTURE.height / 2 - 0.28,
						0.56,
					);
			}
			g.fillStyle = kit.ink.text;
			kit.font(g, 0.125, 700);
			g.fillText(name, PAD, height - 0.085, PICTURE.width);
		},
	});
	return {
		mesh: panel.mesh,
		show(next) {
			locale = next;
			panel.redraw();
		},
	};
}

/** Post sem foto: o título ocupa o quadro, como um recorte de jornal. */
function drawHeadline(
	kit: Kit,
	g: CanvasRenderingContext2D,
	image: GetImage,
	{ item }: GalleryItem,
	name: string,
	note: string,
) {
	const left = 0.11;
	const icon = 0.24;
	if (item) drawPixelArt(g, image(`items/${item}.png`), left, 0.1, icon);
	g.fillStyle = kit.ink.muted;
	kit.font(g, 0.1);
	g.fillText(note, item ? left + icon + 0.08 : left, 0.255);
	g.fillStyle = kit.ink.text;
	kit.font(g, 0.19, 700);
	drawText(g, name, left, 0.6, FRAME.width - 2 * left, 0.215);
}
