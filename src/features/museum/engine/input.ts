import * as THREE from "three";
import { LINK } from "../objects/contract";
import { canScroll, type MuseumSession } from "../rules/session";
import type { CameraRig } from "./camera";

const CLICK_TOLERANCE = 6;
const TURN_PER_PIXEL = 0.003;
const LINE_HEIGHT = 40;

export const markRoom = (group: THREE.Object3D, roomId: string) => {
	group.userData.roomId = roomId;
};

interface Hit {
	roomId?: string;
	itemId?: string;
	href?: string;
	exhibit?: boolean;
	story?: boolean;
}

/** Clique vira ação da sessão; arrastar vira a cabeça ou rola a parede. */
export function listenToPointer({
	canvas,
	scene,
	rig,
	session,
	roomIds,
}: {
	canvas: HTMLCanvasElement;
	scene: THREE.Scene;
	rig: CameraRig;
	session: MuseumSession;
	/** Na ordem do passeio. */
	roomIds: readonly string[];
}): () => void {
	const raycaster = new THREE.Raycaster();
	const events = new AbortController();
	const { signal } = events;
	let drag: {
		x: number;
		y: number;
		turn: number;
		moved: number;
		lastX: number;
	} | null = null;

	const hitAt = ({ clientX, clientY }: PointerEvent): Hit => {
		const { left, top, width, height } = canvas.getBoundingClientRect();
		raycaster.setFromCamera(
			new THREE.Vector2(
				((clientX - left) / width) * 2 - 1,
				1 - ((clientY - top) / height) * 2,
			),
			rig.camera,
		);
		const hit: Hit = {};
		let object: THREE.Object3D | null =
			raycaster.intersectObject(scene)[0]?.object ?? null;
		for (; object; object = object.parent) {
			const { roomId, itemId, exhibit, story, [LINK]: href } = object.userData;
			hit.href ??= href;
			hit.itemId ??= itemId;
			hit.exhibit ??= exhibit;
			hit.story ??= story;
			hit.roomId ??= roomId;
		}
		return hit;
	};
	const isClickable = ({ roomId, href, itemId, exhibit, story }: Hit) =>
		roomId !== undefined &&
		(roomId !== session.getState().roomId ||
			Boolean(href || itemId || exhibit || story));

	const walkTowards = (roomId: string) => {
		const target = roomIds.indexOf(roomId);
		if (target > roomIds.indexOf(session.getState().roomId)) session.next();
		else session.previous();
	};

	const click = ({ roomId, itemId, href, exhibit, story }: Hit) => {
		if (!roomId || rig.isCrossing) return;
		// Pela porta se vê o museu inteiro: um clique anda uma sala por vez.
		if (roomId !== session.getState().roomId) walkTowards(roomId);
		else if (itemId)
			session.select(session.getState().selectedId === itemId ? null : itemId);
		else if (href) window.open(href, "_blank", "noopener");
		else if (exhibit) session.act();
		else if (story) session.readOn();
	};

	canvas.addEventListener(
		"pointerdown",
		(event) => {
			if (event.button !== 0 || !event.isPrimary) return;
			drag = {
				x: event.clientX,
				y: event.clientY,
				turn: rig.turn,
				moved: 0,
				lastX: event.clientX,
			};
			canvas.setPointerCapture(event.pointerId);
		},
		{ signal },
	);
	canvas.addEventListener(
		"pointermove",
		(event) => {
			if (!drag) {
				canvas.style.cursor = isClickable(hitAt(event)) ? "pointer" : "grab";
				return;
			}
			const distance = event.clientX - drag.x;
			drag.moved = Math.max(
				drag.moved,
				Math.hypot(distance, event.clientY - drag.y),
			);
			if (drag.moved < CLICK_TOLERANCE) return;
			session.stay();
			if (canScroll(session.getState())) {
				session.scrollBy((drag.lastX - event.clientX) / canvas.clientWidth);
				drag.lastX = event.clientX;
			} else rig.turn = drag.turn + distance * TURN_PER_PIXEL;
		},
		{ signal },
	);
	canvas.addEventListener(
		"pointerup",
		(event) => {
			if (drag && drag.moved < CLICK_TOLERANCE) click(hitAt(event));
			drag = null;
		},
		{ signal },
	);
	canvas.addEventListener(
		"pointercancel",
		() => {
			drag = null;
		},
		{ signal },
	);
	canvas.addEventListener(
		"wheel",
		(event) => {
			const before = session.getState();
			// Ctrl + roda é o zoom do navegador.
			if (event.ctrlKey || !canScroll(before)) return;
			const { deltaX, deltaY, deltaMode } = event;
			const sideways = Math.abs(deltaX) > Math.abs(deltaY);
			const lines = deltaMode === WheelEvent.DOM_DELTA_LINE ? LINE_HEIGHT : 1;
			session.scrollBy(
				((sideways ? deltaX : deltaY) * lines) / canvas.clientWidth,
			);
			// Na ponta, a página volta a rolar. De lado, nunca: seria "voltar".
			if (sideways || session.getState().wallAt !== before.wallAt)
				event.preventDefault();
		},
		{ signal, passive: false },
	);
	return () => events.abort();
}
