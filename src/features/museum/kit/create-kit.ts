import * as THREE from "three";
import type { MaterialName, Theme } from "../theme/types";
import type { BoxOptions, Kit, Panel, PanelOptions, Vec3 } from "./kit";

export interface KitOptions {
	theme: Theme;
	fonts: { text: string; pixel: string };
	assetUrl: (path: string) => string;
	reducedMotion: () => boolean;
	/** Pede um quadro novo. O museu só desenha quando algo muda. */
	requestRender: () => void;
}

interface Running {
	start: number;
	ms: number;
	step: (t: number) => void;
	linear: boolean;
}

export interface KitControls {
	kit: Kit;
	images: { get(path: string): Promise<HTMLImageElement | null> };
	/** Avança as animações. Devolve true enquanto houver alguma. */
	tick(now: number): boolean;
	/** Redesenha tudo que é texto, depois que as fontes chegam. */
	redrawPanels(): void;
	dispose(): void;
}

const DEFAULT_RESOLUTION = 480;
export const smooth = (t: number) => t * t * (3 - 2 * t);

export function createKit(options: KitOptions): KitControls {
	const { theme, fonts, assetUrl, requestRender } = options;
	const materials = new Map<MaterialName, THREE.MeshStandardMaterial>();
	const textures = new Set<THREE.Texture>();
	const panels = new Set<Panel>();
	const running = new Set<Running>();
	let disposed = false;

	// Cada imagem é baixada uma vez, por mais painéis que a usem.
	const loaded = new Map<string, HTMLImageElement | null>();
	const loading = new Map<string, Promise<HTMLImageElement | null>>();
	const loadImage = (path: string) => {
		const known = loading.get(path);
		if (known) return known;
		const promise = new Promise<HTMLImageElement | null>((resolve) => {
			const image = new Image();
			image.onload = () => resolve(image);
			image.onerror = () => resolve(null);
			image.src = assetUrl(path);
		}).then((image) => {
			loaded.set(path, image);
			return image;
		});
		loading.set(path, promise);
		return promise;
	};

	const material = (name: MaterialName) => {
		const known = materials.get(name);
		if (known) return known;
		const { color, texture: file, roughness = 1, glow } = theme.materials[name];
		const created = new THREE.MeshStandardMaterial({ color, roughness });
		if (glow) {
			created.emissive.set(glow.color);
			created.emissiveIntensity = glow.intensity;
		}
		materials.set(name, created);
		if (file)
			void loadImage(`textures/${file}.png`).then((image) => {
				if (!image || disposed) return;
				const texture = new THREE.Texture(image);
				texture.colorSpace = THREE.SRGBColorSpace;
				texture.magFilter = THREE.NearestFilter;
				texture.minFilter = THREE.LinearMipmapLinearFilter;
				texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
				texture.needsUpdate = true;
				textures.add(texture);
				created.color.set("#ffffff");
				created.map = texture;
				created.needsUpdate = true;
				requestRender();
			});
		return created;
	};

	const box: Kit["box"] = (parent, size, at, names, boxOptions = {}) => {
		const geometry = new THREE.BoxGeometry(...size);
		mapTexture(geometry, size, boxOptions);
		const mesh = new THREE.Mesh(
			geometry,
			typeof names === "string" ? material(names) : names.map(material),
		);
		mesh.position.set(...at);
		mesh.castShadow = boxOptions.castShadow ?? true;
		mesh.receiveShadow = true;
		parent.add(mesh);
		return mesh;
	};

	const panel = (
		parent: THREE.Object3D,
		{
			size: [width, height],
			at,
			rotation = [0, 0, 0],
			resolution = DEFAULT_RESOLUTION,
			screen = false,
			draw,
		}: PanelOptions,
	): Panel => {
		const canvas = document.createElement("canvas");
		canvas.width = Math.round(width * resolution);
		canvas.height = Math.round(height * resolution);
		const g = canvas.getContext("2d");
		const texture = new THREE.CanvasTexture(canvas);
		texture.colorSpace = THREE.SRGBColorSpace;
		texture.anisotropy = 8;
		textures.add(texture);
		const mesh = new THREE.Mesh(
			new THREE.PlaneGeometry(width, height),
			screen
				? new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
				: new THREE.MeshStandardMaterial({
						map: texture,
						transparent: true,
						roughness: 1,
					}),
		);
		mesh.position.set(...at);
		mesh.rotation.set(...rotation);
		mesh.receiveShadow = !screen;
		parent.add(mesh);

		const awaited = new Set<string>();
		const image = (path: string) => {
			const ready = loaded.get(path);
			// Um redesenho por imagem. Sem isto, cada redesenho agendaria outro para
			// todas as que faltam, e um painel com muitas travaria a página.
			if (ready === undefined && !awaited.has(path)) {
				awaited.add(path);
				void loadImage(path).then((result) => {
					if (result && !disposed) self.redraw();
				});
			}
			return ready ?? null;
		};
		const self: Panel = {
			mesh,
			redraw() {
				if (!g) return;
				g.setTransform(1, 0, 0, 1, 0, 0);
				g.clearRect(0, 0, canvas.width, canvas.height);
				g.setTransform(resolution, 0, 0, resolution, 0, 0);
				g.textAlign = "left";
				g.globalAlpha = 1;
				draw(g, image);
				texture.needsUpdate = true;
				requestRender();
			},
		};
		panels.add(self);
		self.redraw();
		return self;
	};

	const kit: Kit = {
		ink: theme.ink,
		material,
		box,
		panel,
		font(g, meters, weight = 500, family = "text") {
			g.font = `${weight} ${meters}px ${fonts[family]}`;
		},
		animate(ms, step, easing = "smooth") {
			if (options.reducedMotion()) {
				step(1);
				requestRender();
				return { finish() {} };
			}
			const entry: Running = {
				start: performance.now(),
				ms,
				step,
				linear: easing === "linear",
			};
			running.add(entry);
			requestRender();
			return {
				finish() {
					if (running.delete(entry)) step(1);
				},
			};
		},
	};

	return {
		kit,
		images: { get: loadImage },
		tick(now) {
			for (const entry of [...running]) {
				const t = Math.min(1, Math.max(0, (now - entry.start) / entry.ms));
				if (t >= 1) running.delete(entry);
				entry.step(entry.linear ? t : smooth(t));
			}
			return running.size > 0;
		},
		redrawPanels() {
			for (const { redraw } of panels) redraw();
		},
		dispose() {
			disposed = true;
			running.clear();
			for (const texture of textures) texture.dispose();
			for (const used of materials.values()) used.dispose();
		},
	};
}

/** Repete a textura a cada metro, para todo bloco ter o mesmo tamanho. */
function mapTexture(
	geometry: THREE.BoxGeometry,
	[width, height, depth]: Vec3,
	{ grain, sides }: BoxOptions,
) {
	const uv = geometry.attributes.uv;
	// Ordem das faces no Three.js: +x, -x, +y, -y, +z, -z.
	const faces = [
		[depth, height],
		[depth, height],
		[width, depth],
		[width, depth],
		[width, height],
		[width, height],
	];
	faces.forEach(([across, up], face) => {
		const isSide = face !== 2 && face !== 3;
		for (let corner = face * 4; corner < face * 4 + 4; corner++) {
			const u = uv.getX(corner);
			const v = uv.getY(corner);
			if (sides && isSide) {
				const [u0, v0, u1, v1] = sides;
				uv.setXY(corner, u0 + u * (u1 - u0), v0 + v * (v1 - v0));
			} else if (sides) uv.setXY(corner, u, v);
			else if (grain === "horizontal") uv.setXY(corner, v * up, u * across);
			else uv.setXY(corner, u * across, v * up);
		}
	});
}
