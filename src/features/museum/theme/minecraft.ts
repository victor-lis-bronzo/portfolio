import type { Theme } from "./types";

// Casa de quartzo liso, madeira nas bordas e piso de abeto.
// Texturas, materiais e luz do museu inteiro saem daqui.
// Texturas: Mojang.
export const minecraft: Theme = {
	materials: {
		wall: { color: "#ece6e0", texture: "quartz_block_bottom" },
		floor: { color: "#73553a", texture: "spruce_planks" },
		path: { color: "#ece6e0", texture: "quartz_block_bottom" },
		trim: { color: "#b19056", texture: "stripped_oak_log" },
		frame: { color: "#745a36", texture: "stripped_spruce_log" },

		graphite: { color: "#26282b", roughness: 0.6 },
		steel: { color: "#8b9094", roughness: 0.45 },
		light: { color: "#dedcd6" },
		wood: { color: "#b19056", roughness: 0.7 },
		accent: { color: "#b3261a", roughness: 0.55 },
		purple: { color: "#7a2fb0" },
		belt: { color: "#4a4d50" },
		"book-cover": { color: "#5a2d16" },
		paper: { color: "#e6dcc0" },

		lectern: { color: "#b19056", texture: "stripped_oak_log" },
		planks: { color: "#a2834f", texture: "oak_planks" },
		bookshelf: { color: "#755f3b", texture: "bookshelf" },
		"smooth-stone": { color: "#9e9e9e", texture: "smooth_stone" },
		target: { color: "#e2aa9e", texture: "target_side" },
		"piston-side": { color: "#6e6961", texture: "piston_side" },
		"piston-top": { color: "#9a8259", texture: "piston_top" },
		"piston-inner": { color: "#615f5e", texture: "piston_inner" },
		"piston-bottom": { color: "#6b6765", texture: "piston_bottom" },
		"redstone-torch": {
			color: "#b3261a",
			texture: "redstone_torch",
			glow: { color: "#ff3a20", intensity: 0.12 },
		},
		"lamp-off": { color: "#5f371e", texture: "redstone_lamp" },
		"lamp-on": {
			color: "#8e6539",
			texture: "redstone_lamp_on",
			glow: { color: "#ffb469", intensity: 0.3 },
		},
		carpet: { color: "#373a3e", texture: "gray_concrete" },
		"carpet-edge": { color: "#64209c", texture: "purple_concrete" },
	},
	ink: {
		text: "#1d1f21",
		muted: "#44464a",
		accent: "#ff6a57",
		paper: "#f7f7f5",
		page: "#e6dcc0",
		screen: "#24282b",
		screenText: "#eceae5",
		screenMuted: "#aeb4b8",
	},
	redstone: {
		dot: "redstone_dust_dot",
		lines: ["redstone_dust_line0", "redstone_dust_line1"],
		off: "#7a120a",
		on: "#c8160a",
		glow: 0.35,
	},
	light: {
		background: "#dfe6ea",
		sky: "#ffffff",
		ground: "#cfc4b2",
		ambient: 2.45,
		sunColor: "#fff1df",
		sun: 1.57,
		exposure: 0.95,
	},
};
