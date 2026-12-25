/** Materiais que o museu usa. Quem constrói pede "wall", nunca "quartzo". */
export type MaterialName =
	// Prédio
	| "wall"
	| "floor"
	| "path"
	| "trim"
	| "frame"
	// Objetos do trabalho real: cor chapada, sem textura
	| "graphite"
	| "steel"
	| "light"
	| "wood"
	| "accent"
	| "purple"
	| "belt"
	| "book-cover"
	| "paper"
	// Blocos do jogo
	| "lectern"
	| "planks"
	| "bookshelf"
	| "smooth-stone"
	| "target"
	| "piston-side"
	| "piston-top"
	| "piston-inner"
	| "piston-bottom"
	| "redstone-torch"
	| "lamp-off"
	| "lamp-on"
	| "carpet"
	| "carpet-edge";

export interface MaterialSpec {
	/** Com textura, só aparece se ela faltar ou enquanto carrega. */
	color: string;
	/** Arquivo em public/museum/textures/, sem o .png. */
	texture?: string;
	roughness?: number;
	/** Brilho próprio, sem iluminar o que está em volta. */
	glow?: { color: string; intensity: number };
}

export interface Theme {
	materials: Record<MaterialName, MaterialSpec>;
	/** Cores do que é desenhado: texto na parede, páginas, telas. */
	ink: {
		text: string;
		muted: string;
		accent: string;
		paper: string;
		page: string;
		screen: string;
		screenText: string;
		screenMuted: string;
	};
	redstone: {
		dot: string;
		lines: readonly [string, string];
		off: string;
		on: string;
		glow: number;
	};
	light: {
		background: string;
		sky: string;
		ground: string;
		ambient: number;
		sunColor: string;
		sun: number;
		exposure: number;
	};
}
