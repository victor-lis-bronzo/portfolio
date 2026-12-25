import type { Locale } from "@/shared/i18n/types";
import { drawCover } from "../kit/draw";
import { type BuildObject, LINK } from "./contract";

const BACK = -7.83;

/** A saída: balcão, foto e uma placa de madeira por contato. */
export const buildContactSigns: BuildObject<"contact-signs"> = ({
	kit,
	room,
	content: { profile, signs: contacts },
}) => {
	const still = { castShadow: false };
	let locale: Locale = "pt";
	// Com mais de três contatos, as placas encolhem para caber acima do balcão.
	const scale = Math.min(1, 3 / contacts.length);
	const signs = contacts.map(({ label, href }, i) => {
		const y = 3.31 - (i + 0.5) * 0.72 * scale;
		const board = kit.box(
			room,
			[2 * scale, 0.56 * scale, 0.08],
			[-0.2, y, BACK],
			"planks",
			still,
		);
		const text = kit.panel(room, {
			size: [2 * scale, 0.56 * scale],
			at: [-0.2, y, BACK + 0.05],
			draw(g) {
				g.scale(scale, scale);
				g.strokeStyle = "#3e2a12";
				g.lineWidth = 0.06;
				g.strokeRect(0.03, 0.03, 1.94, 0.5);
				g.fillStyle = "rgba(188, 152, 98, 0.6)";
				g.fillRect(0.06, 0.06, 1.88, 0.44);
				g.fillStyle = "#1b1206";
				g.textAlign = "center";
				kit.font(g, 0.4, 500, "pixel");
				g.fillText(label[locale], 1, 0.4, 1.8);
			},
		});
		board.userData[LINK] = href;
		text.mesh.userData[LINK] = href;
		return text;
	});

	if (profile.photo) {
		const { photo } = profile;
		kit.box(room, [1.87, 1.87, 0.06], [-2.75, 2.3, BACK], "frame", still);
		kit.panel(room, {
			size: [1.75, 1.75],
			at: [-2.75, 2.3, BACK + 0.05],
			draw(g, image) {
				const loaded = image(photo);
				if (loaded) drawCover(g, loaded, 0, 0, 1.75, 1.75);
			},
		});
	}

	kit.box(room, [3, 0.9, 0.8], [-0.9, 0.45, -6.2], "lectern", {
		grain: "horizontal",
	});
	kit.box(room, [3.2, 0.08, 1], [-0.9, 0.94, -6.2], "light");
	kit.box(room, [0.16, 0.1, 0.16], [0.1, 1.03, -6.2], "accent");

	return {
		entrance: { from: [0.4, 1.95, -1.6], at: [0.3, 1.95, -8] },
		view: { from: [-1.2, 2.2, -2.9], at: [-1.2, 2.1, -8], width: 4.2 },
		show(_actions, nextLocale) {
			locale = nextLocale;
			for (const sign of signs) sign.redraw();
		},
	};
};
