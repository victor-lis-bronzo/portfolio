import * as THREE from "three";
import { smooth } from "../kit/create-kit";
import { type CameraPose, fieldOfView } from "./layout";

const MAX_TURN = 0.6;

export interface CameraRig {
	readonly camera: THREE.PerspectiveCamera;
	readonly aspect: number;
	resize(aspect: number): void;
	jumpTo(pose: CameraPose): void;
	flyTo(pose: CameraPose): void;
	/** Quanto a pessoa virou a cabeça, em radianos. */
	turn: number;
	readonly isFlying: boolean;
	/** Andando de uma sala para outra. */
	readonly isCrossing: boolean;
	/** Devolve true enquanto a câmera estiver andando. */
	update(now: number): boolean;
}

export function createCameraRig({
	reducedMotion,
	requestRender,
}: {
	reducedMotion: () => boolean;
	requestRender: () => void;
}): CameraRig {
	const camera = new THREE.PerspectiveCamera(56, 1, 0.1, 100);
	const eye = new THREE.Vector3();
	const target = new THREE.Vector3();
	const up = new THREE.Vector3(0, 1, 0);
	let turn = 0;
	let flight: {
		start: number;
		ms: number;
		eye: [THREE.Vector3, THREE.Vector3];
		target: [THREE.Vector3, THREE.Vector3];
		turn: number;
		crossesDoor: boolean;
	} | null = null;

	const rig: CameraRig = {
		camera,
		get aspect() {
			return camera.aspect;
		},
		get isFlying() {
			return flight !== null;
		},
		get isCrossing() {
			return flight?.crossesDoor ?? false;
		},
		get turn() {
			return turn;
		},
		set turn(value) {
			turn = THREE.MathUtils.clamp(value, -MAX_TURN, MAX_TURN);
			requestRender();
		},
		resize(aspect) {
			camera.aspect = aspect;
			camera.fov = fieldOfView(aspect);
			camera.updateProjectionMatrix();
		},
		jumpTo({ from, at }) {
			flight = null;
			turn = 0;
			eye.set(...from);
			target.set(...at);
			requestRender();
		},
		flyTo(pose) {
			if (reducedMotion()) return rig.jumpTo(pose);
			const to = new THREE.Vector3(...pose.from);
			const distance = eye.distanceTo(to);
			flight = {
				start: performance.now(),
				ms: Math.min(3200, 900 + distance * 90),
				eye: [eye.clone(), to],
				target: [target.clone(), new THREE.Vector3(...pose.at)],
				turn,
				crossesDoor: Math.abs(to.z - eye.z) > 5,
			};
			requestRender();
		},
		update(now) {
			if (flight) {
				const t = Math.min(1, Math.max(0, (now - flight.start) / flight.ms));
				const k = smooth(t);
				eye.lerpVectors(...flight.eye, k);
				target.lerpVectors(...flight.target, k);
				turn = flight.turn * (1 - k);
				// Entre salas, passa pelo meio das portas e nunca pela parede.
				if (flight.crossesDoor) {
					const aside = 1 - Math.min(1, Math.sin(Math.PI * k) * 1.6);
					eye.x *= aside;
				}
				if (t >= 1) flight = null;
			}
			camera.position.copy(eye);
			camera.lookAt(target);
			camera.rotateOnWorldAxis(up, turn);
			return flight !== null;
		},
	};
	return rig;
}
