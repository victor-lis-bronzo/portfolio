import type { Material, Mesh, Object3D } from "three";
import type { MaterialName, Theme } from "../theme/types";

export type Vec3 = readonly [x: number, y: number, z: number];

/** Uma face pode recortar a textura: [u0, v0, u1, v1], de 0 a 1. */
export type Crop = readonly [u0: number, v0: number, u1: number, v1: number];

export interface BoxOptions {
	/** Veio da madeira na horizontal. */
	grain?: "horizontal";
	/** Recorte igual nas quatro faces laterais, no lugar da escala em metros. */
	sides?: Crop;
	/** Paredes e molduras não projetam sombra, para não sujar os textos. */
	castShadow?: boolean;
}

export type GetImage = (path: string) => HTMLImageElement | null;

export interface PanelOptions {
	size: readonly [width: number, height: number];
	at: Vec3;
	rotation?: Vec3;
	/** Pixels por metro. Padrão: 480. */
	resolution?: number;
	/** Tela acesa: não recebe luz nem sombra. */
	screen?: boolean;
	/**
	 * Desenha em metros: (0, 0) é o canto de cima à esquerda. `image` devolve
	 * null enquanto a imagem não chega (ou se ela falhar) e redesenha sozinha.
	 */
	draw: (g: CanvasRenderingContext2D, image: GetImage) => void;
}

export interface Panel {
	mesh: Mesh;
	redraw(): void;
}

export interface Animation {
	/** Pula para o fim. Pode ser chamado mais de uma vez. */
	finish(): void;
}

/** As ferramentas de quem constrói. Quem constrói não cria loader nem relógio. */
export interface Kit {
	readonly ink: Theme["ink"];
	material(name: MaterialName): Material;
	/** Caixa com a textura em escala: 1 bloco = 1 metro. */
	box(
		parent: Object3D,
		size: Vec3,
		at: Vec3,
		material: MaterialName | readonly MaterialName[],
		options?: BoxOptions,
	): Mesh;
	panel(parent: Object3D, options: PanelOptions): Panel;
	font(
		g: CanvasRenderingContext2D,
		meters: number,
		weight?: 500 | 700,
		family?: "text" | "pixel",
	): void;
	/** t vai de 0 a 1. Com movimento reduzido, chama step(1) na hora. */
	animate(
		ms: number,
		step: (t: number) => void,
		easing?: "smooth" | "linear",
	): Animation;
}
