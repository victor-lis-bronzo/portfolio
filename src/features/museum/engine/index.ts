import * as THREE from "three";
import type { MuseumContent } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { createKit } from "../kit/create-kit";
import { buildObject } from "../objects";
import type { ObjectView, View } from "../objects/contract";
import { DEMO_PAUSE } from "../rules/objects";
import type { MuseumSession, MuseumState } from "../rules/session";
import type { Theme } from "../theme/types";
import { buildRoom } from "./building";
import { createCameraRig } from "./camera";
import { hangFrame, type Picture } from "./gallery";
import { listenToPointer, markRoom } from "./input";
import {
	type CameraPose,
	distanceToFit,
	framePose,
	galleryPose,
	layoutRooms,
	type RoomLayout,
	sceneShape,
	storyPose,
	wallView,
} from "./layout";
import { layWire, type RedstoneWire } from "./redstone";
import { buildStoryWall, type StoryWall } from "./story-wall";

export interface MountOptions {
	content: MuseumContent;
	session: MuseumSession;
	theme: Theme;
	locale: Locale;
	fonts: { text: string; pixel: string };
	/** "projects/langclips.jpg" vira o endereço da imagem. */
	assetUrl: (path: string) => string;
	/** A placa de vídeo pode falhar e voltar: enquanto isso, não há cena. */
	onVisibleChange?: (visible: boolean) => void;
}

export interface MuseumHandle {
	setLocale(locale: Locale): void;
	/** Para o laço, solta eventos, libera a placa de vídeo e remove o canvas. */
	destroy(): void;
}

interface BuiltRoom {
	id: string;
	layout: RoomLayout;
	story: StoryWall;
	pictures: Picture[];
	object: ObjectView | null;
	view: View | null;
	/** Quanto esperar depois de o objeto funcionar sozinho. */
	pause: number;
	wire: RedstoneWire | null;
	/** Parágrafos que já surgiram: não se escrevem de novo. */
	read: Set<number>;
}

/** Devolve null se o navegador não abrir WebGL. A sessão segue funcionando. */
export function mountMuseum(
	container: HTMLElement,
	{ content, session, theme, fonts, assetUrl, ...options }: MountOptions,
): MuseumHandle | null {
	const renderer = createRenderer(theme);
	if (!renderer) return null;
	const canvas = renderer.domElement;
	container.append(canvas);

	const motion = matchMedia("(prefers-reduced-motion: reduce)");
	const reducedMotion = () => motion.matches;
	let locale = options.locale;
	let frame = 0;
	let destroyed = false;
	const requestRender = () => {
		if (!frame && !destroyed) frame = requestAnimationFrame(render);
	};

	const scene = new THREE.Scene();
	const sun = lightScene(scene, theme);
	const tools = createKit({
		theme,
		fonts,
		assetUrl,
		reducedMotion,
		requestRender,
	});
	const { kit } = tools;
	const rig = createCameraRig({ reducedMotion, requestRender });

	const layouts = layoutRooms(content.rooms);
	const groups: THREE.Group[] = [];
	const rooms = content.rooms.map((room, index): BuiltRoom => {
		const layout = layouts[index];
		const group = buildRoom(kit, layout, {
			isFirst: index === 0,
			isLast: index === content.rooms.length - 1,
		});
		group.position.z = layout.start;
		scene.add(group);
		groups.push(group);

		const exhibit = new THREE.Group();
		group.add(exhibit);
		markRoom(group, room.id);
		const story = buildStoryWall(kit, group, room, layout);
		story.mesh.userData.story = true;
		const pictures = (room.gallery ?? []).map((item, i) => {
			const picture = hangFrame(kit, group, item, layout.frames[i]);
			picture.mesh.userData.itemId = item.id;
			picture.show(locale);
			return picture;
		});
		const object = room.object
			? buildObject({ kit, room: exhibit, content: room.object })
			: null;
		exhibit.userData.exhibit = true;
		// Os botões já funcionam enquanto o 3D baixa: monta no estado atual.
		object?.show(session.getState().actions[room.id] ?? 0, locale, false);
		story.show(0, locale, "blank");
		return {
			id: room.id,
			layout,
			story,
			pictures,
			object,
			view: object?.view ?? null,
			pause: (room.object && DEMO_PAUSE[room.object.kind]) ?? 0,
			wire: null,
			read: new Set(),
		};
	});

	let upClose = false;
	const poseFor = (state: MuseumState): CameraPose => {
		const { layout, object, view } = roomOf(rooms, state.roomId);
		const selected = content.rooms
			.find(({ id }) => id === state.roomId)
			?.gallery?.findIndex(({ id }) => id === state.selectedId);
		let pose =
			(!upClose && object?.entrance) || storyPose(layout, rig.aspect, upClose);
		if (selected !== undefined && selected >= 0)
			pose = framePose(layout.frames[selected], rig.aspect);
		else if (state.focus === "exhibit") {
			if (view) pose = fitObject(view, rig.aspect);
			else if (layout.frames.length > 0)
				pose = galleryPose(layout, rig.aspect, state.wallAt);
		}
		const move = ([x, y, z]: CameraPose["from"]) =>
			[x, y, z + layout.start] as const;
		return { from: move(pose.from), at: move(pose.at) };
	};

	let shown = session.getState();
	/** Acende o fio e escreve a parede da sala em que a pessoa está. */
	const enter = (state: MuseumState) => {
		const room = roomOf(rooms, state.roomId);
		sun.position.set(-3, 9, room.layout.start + 2);
		sun.target.position.set(1, 0, room.layout.start - 5);
		room.wire?.light(true);
		if (state.opening) return;
		room.story.show(
			state.storyPage,
			locale,
			room.read.has(state.storyPage) ? "full" : "write",
		);
		room.read.add(state.storyPage);
	};
	const fitWall = () => {
		const { layout } = roomOf(rooms, session.getState().roomId);
		session.fitWall(
			layout.frames.length > 0 ? wallView(layout, rig.aspect).share : 1,
		);
	};
	const follow = () => {
		fitWall();
		const state = session.getState();
		if (
			state.roomId !== shown.roomId ||
			state.focus !== shown.focus ||
			state.selectedId !== shown.selectedId
		)
			rig.flyTo(poseFor(state));
		else if (state.wallAt !== shown.wallAt) rig.glideTo(poseFor(state));
		if (
			state.roomId !== shown.roomId ||
			state.storyPage !== shown.storyPage ||
			state.opening !== shown.opening
		)
			enter(state);
		const count = state.actions[state.roomId] ?? 0;
		if (count !== (shown.actions[state.roomId] ?? 0))
			roomOf(rooms, state.roomId).object?.show(count, locale, true);
		shown = state;
		requestRender();
	};

	function render(now: number) {
		frame = 0;
		const animating = tools.tick(now);
		const flying = rig.update(now);
		renderer?.render(scene, rig.camera);
		if (animating || flying) requestRender();
		demonstrate(now, animating, flying);
	}

	/** Câmera chega, objeto funciona, pausa, próxima sala. */
	let leaveAt = 0;
	function demonstrate(now: number, animating: boolean, flying: boolean) {
		const { demo, roomId } = session.getState();
		if (demo === "arriving" && !flying) session.play();
		if (demo !== "playing" || animating || flying) {
			leaveAt = 0;
			return;
		}
		// Com movimento reduzido nada anda sozinho: a pessoa decide a hora.
		if (reducedMotion()) return session.stay();
		leaveAt ||= now + roomOf(rooms, roomId).pause;
		if (now >= leaveAt) session.next();
		else requestRender();
	}

	const resize = () => {
		const { clientWidth, clientHeight } = container;
		if (!clientWidth || !clientHeight) return;
		renderer.setSize(clientWidth, clientHeight, false);
		rig.resize(clientWidth / clientHeight);
		fitWall();
		const shape = sceneShape(clientWidth, clientHeight);
		upClose = shape !== "wide";
		for (const room of rooms)
			room.view = room.object?.adapt?.(shape) ?? room.object?.view ?? null;
		const pose = poseFor(session.getState());
		if (rig.isFlying) rig.flyTo(pose);
		else rig.jumpTo(pose);
	};
	const observer = new ResizeObserver(resize);
	observer.observe(container);
	resize();
	enter(shown);

	const unsubscribe = session.subscribe(follow);
	const stopListening = listenToPointer({
		canvas,
		scene,
		rig,
		session,
		roomIds: content.rooms.map(({ id }) => id),
	});

	const listeners = new AbortController();
	canvas.addEventListener(
		"webglcontextlost",
		(event) => {
			event.preventDefault();
			session.stay();
			options.onVisibleChange?.(false);
		},
		{ signal: listeners.signal },
	);
	canvas.addEventListener(
		"webglcontextrestored",
		() => {
			options.onVisibleChange?.(true);
			requestRender();
		},
		{ signal: listeners.signal },
	);

	const { dot, lines } = theme.redstone;
	void Promise.all(
		[dot, ...lines].map((name) => tools.images.get(`textures/${name}.png`)),
	).then(([dotImage, line0, line1]) => {
		if (destroyed || !dotImage || !line0 || !line1) return;
		const tiles = { dot: dotImage, lines: [line0, line1] } as const;
		rooms.forEach((room, i) => {
			room.wire = layWire(kit, groups[i], theme.redstone, tiles, {
				blocks: room.layout.length,
				branch: room.object !== null && i > 0 && i < rooms.length - 1,
			});
			if (session.getState().visited.includes(room.id)) room.wire.light(true);
		});
		requestRender();
	});
	// O canvas não espera a fonte: redesenha quando ela chega.
	void Promise.all(
		[
			`500 20px ${fonts.text}`,
			`700 20px ${fonts.text}`,
			`500 20px ${fonts.pixel}`,
		].map((font) => document.fonts.load(font, "Aã")),
	)
		.then(() => !destroyed && tools.redrawPanels())
		.catch(() => {});

	return {
		setLocale(next) {
			if (next === locale) return;
			locale = next;
			const { actions, roomId, storyPage } = session.getState();
			for (const room of rooms) {
				for (const picture of room.pictures) picture.show(locale);
				room.object?.show(actions[room.id] ?? 0, locale, false);
				room.story.show(
					room.id === roomId ? storyPage : 0,
					locale,
					room.read.size > 0 ? "full" : "blank",
				);
			}
		},
		destroy() {
			destroyed = true;
			cancelAnimationFrame(frame);
			unsubscribe();
			session.stay();
			stopListening();
			listeners.abort();
			observer.disconnect();
			disposeScene(scene);
			tools.dispose();
			sun.dispose();
			renderer.dispose();
			canvas.remove();
		},
	};
}

function roomOf(rooms: readonly BuiltRoom[], id: string): BuiltRoom {
	return rooms.find((room) => room.id === id) ?? rooms[0];
}

/** Afasta a câmera em telas estreitas, até o objeto caber. */
function fitObject(
	{ from, at, width, height = 1 }: View,
	aspect: number,
): CameraPose {
	const eye = new THREE.Vector3(...from);
	const target = new THREE.Vector3(...at);
	const needed = distanceToFit(width, height, aspect);
	const offset = eye.sub(target);
	if (offset.length() < needed) offset.setLength(needed);
	const { x, y, z } = offset.add(target);
	return {
		from: [THREE.MathUtils.clamp(x, -4, 4), Math.min(y, 3.2), z],
		at,
	};
}

function createRenderer({ light }: Theme): THREE.WebGLRenderer | null {
	try {
		const renderer = new THREE.WebGLRenderer({ antialias: true });
		renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = THREE.PCFShadowMap;
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = light.exposure;
		return renderer;
	} catch {
		return null;
	}
}

function lightScene(scene: THREE.Scene, { light }: Theme) {
	scene.background = new THREE.Color(light.background);
	scene.add(new THREE.HemisphereLight(light.sky, light.ground, light.ambient));
	const sun = new THREE.DirectionalLight(light.sunColor, light.sun);
	sun.castShadow = true;
	sun.shadow.mapSize.set(2048, 2048);
	sun.shadow.radius = 4;
	sun.shadow.bias = -0.0006;
	Object.assign(sun.shadow.camera, {
		left: -12,
		right: 12,
		top: 12,
		bottom: -12,
		far: 40,
	});
	scene.add(sun, sun.target);
	return sun;
}

function disposeScene(scene: THREE.Scene) {
	scene.traverse((object) => {
		if (!(object instanceof THREE.Mesh)) return;
		object.geometry.dispose();
		for (const material of [object.material].flat()) {
			material.map?.dispose();
			material.dispose();
		}
	});
}
