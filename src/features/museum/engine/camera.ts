import * as THREE from "three";
import { smooth } from "../kit/create-kit";
import { type CameraPose, fieldOfView } from "./layout";

const MAX_TURN = 0.6;
/** Tempo para a rolagem percorrer dois terços do caminho, em ms. */
const GLIDE = 90;

export interface CameraRig {
	readonly camera: THREE.PerspectiveCamera;
	readonly aspect: number;
	resize(aspect: number): void;
	jumpTo(pose: CameraPose): void;
	flyTo(pose: CameraPose): void;
	/** Segue de perto um alvo que muda a toda hora, como a rolagem. */
	glideTo(pose: CameraPose): void;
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

	let glide: { eye: THREE.Vector3; target: THREE.Vector3; now: number } | null =
		null;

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
			glide = null;
			turn = 0;
			eye.set(...from);
			target.set(...at);
			requestRender();
		},
		flyTo(pose) {
			if (reducedMotion()) return rig.jumpTo(pose);
			glide = null;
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
		glideTo(pose) {
			if (reducedMotion()) return rig.jumpTo(pose);
			const goal = {
				eye: new THREE.Vector3(...pose.from),
				target: new THREE.Vector3(...pose.at),
			};
			if (flight) {
				flight.eye[1] = goal.eye;
				flight.target[1] = goal.target;
			} else glide = { ...goal, now: glide?.now ?? performance.now() };
			requestRender();
		},
		update(now) {
			if (glide) {
				const k = 1 - Math.exp(-Math.max(0, now - glide.now) / GLIDE);
				eye.lerp(glide.eye, k);
				target.lerp(glide.target, k);
				turn *= 1 - k;
				glide.now = Math.max(now, glide.now);
				if (eye.distanceTo(glide.eye) < 0.002) {
					eye.copy(glide.eye);
					target.copy(glide.target);
					glide = null;
				}
			}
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
			return flight !== null || glide !== null;
		},
	};
	return rig;
}
