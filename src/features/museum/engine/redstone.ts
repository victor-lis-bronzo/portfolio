import * as THREE from "three";
import type { Kit } from "../kit/kit";
import type { Theme } from "../theme/types";

const TILE = 16;
const MS_PER_BLOCK = 60;

export interface RedstoneTiles {
	dot: HTMLImageElement;
	lines: readonly [HTMLImageElement, HTMLImageElement];
}

export interface RedstoneWire {
	/** Acende bloco a bloco, ou de uma vez. */
	light(animated: boolean): void;
}

/** Onde o ramal sai do fio central, em blocos a partir da entrada. */
const BRANCH_AT = 3;
const BRANCH_BLOCKS = 2;

/** O fio de uma sala: a linha central e, se houver objeto, o ramal até ele. */
export function layWire(
	kit: Kit,
	room: THREE.Object3D,
	theme: Theme["redstone"],
	tiles: RedstoneTiles,
	{ blocks, branch }: { blocks: number; branch: boolean },
): RedstoneWire {
	const main = layStrip(room, theme, tiles.lines, blocks);
	const strips = [main];
	if (branch) {
		const z = -BRANCH_AT - 0.5;
		kit.box(
			room,
			[BRANCH_BLOCKS, 0.012, 1],
			[0.5 + BRANCH_BLOCKS / 2, 0.006, z],
			"path",
			{ castShadow: false },
		);
		const side = layStrip(room, theme, tiles.lines, BRANCH_BLOCKS);
		side.group.position.set(0.25, 0.001, z);
		side.group.rotation.y = -Math.PI / 2;
		const node = layStrip(room, theme, [tiles.dot, tiles.dot], 1);
		node.group.position.set(0, 0.002, -BRANCH_AT);
		strips.push(node, side);
	}

	let isLit = false;
	return {
		light(animated) {
			if (isLit) return;
			isLit = true;
			if (!animated) {
				for (const { show } of strips) show(1);
				return;
			}
			kit.animate(blocks * MS_PER_BLOCK, main.show, "linear");
			for (const { show } of strips.slice(1))
				kit.animate(blocks * MS_PER_BLOCK, show, "linear");
		},
	};
}

/** Um trecho reto que anda para -z. `show(t)` acende de 0 a 1, em blocos. */
function layStrip(
	parent: THREE.Object3D,
	theme: Theme["redstone"],
	tiles: readonly [HTMLImageElement, HTMLImageElement],
	blocks: number,
) {
	const texture = composeWire(tiles, blocks);
	const group = new THREE.Group();
	parent.add(group);
	const layer = (color: string, glow: number, y: number) => {
		// Uma divisão por bloco: acender é desenhar mais divisões.
		const geometry = new THREE.PlaneGeometry(1, blocks, 1, blocks);
		geometry.rotateX(-Math.PI / 2);
		geometry.translate(0, 0, -blocks / 2);
		const mesh = new THREE.Mesh(
			geometry,
			new THREE.MeshStandardMaterial({
				map: texture,
				color,
				emissive: color,
				emissiveIntensity: glow,
				transparent: true,
				alphaTest: 0.05,
				depthWrite: false,
				roughness: 1,
			}),
		);
		mesh.position.y = y;
		mesh.receiveShadow = true;
		group.add(mesh);
		return geometry;
	};
	layer(theme.off, 0, 0.03);
	const lit = layer(theme.on, theme.glow, 0.034);
	lit.setDrawRange(0, 0);
	return {
		group,
		show(t: number) {
			// O plano começa pelo fim do fio: o trecho aceso é o final do índice.
			const count = Math.ceil(t * blocks);
			lit.setDrawRange((blocks - count) * 6, count * 6);
		},
	};
}

/** Emenda os blocos numa textura só, alternando os dois desenhos do jogo. */
function composeWire(
	tiles: readonly [HTMLImageElement, HTMLImageElement],
	blocks: number,
) {
	const canvas = document.createElement("canvas");
	canvas.width = TILE;
	canvas.height = TILE * blocks;
	const g = canvas.getContext("2d", { willReadFrequently: true });
	const pixels = new Uint8Array(TILE * TILE * blocks * 4);
	if (g) {
		for (let i = 0; i < blocks; i++) g.drawImage(tiles[i % 2], 0, i * TILE);
		const { data } = g.getImageData(0, 0, canvas.width, canvas.height);
		// Branco nos pixels transparentes: sem isso, a linha distante fica cinza.
		for (let i = 0; i < data.length; i += 4) {
			const alpha = data[i + 3];
			pixels.set(
				alpha ? [data[i], data[i + 1], data[i + 2], alpha] : [240, 240, 240, 0],
				i,
			);
		}
	}
	const texture = new THREE.DataTexture(pixels, TILE, TILE * blocks);
	texture.magFilter = THREE.NearestFilter;
	texture.minFilter = THREE.LinearMipmapLinearFilter;
	texture.generateMipmaps = true;
	texture.needsUpdate = true;
	return texture;
}
