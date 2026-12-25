import type { Group } from "three";
import type { ObjectKind, ObjectOf } from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import type { Kit, Vec3 } from "../kit/kit";

export interface BuildArgs<K extends ObjectKind> {
	kit: Kit;
	/**
	 * A sala, com a origem no chão, no meio da entrada. x cresce para a direita
	 * (parede em 4,5), a saída fica em z = -8. O texto ocupa a parede do fundo,
	 * à direita: não ponha nada alto na frente dele.
	 */
	room: Group;
	content: ObjectOf<K>;
}

/** "tall" é celular em pé; "low" é celular deitado. */
export type SceneShape = "wide" | "tall" | "low";

/** De onde a câmera olha, e a área que precisa caber na tela. */
export interface View {
	from: Vec3;
	at: Vec3;
	width: number;
	height?: number;
}

export interface ObjectView {
	/** Vista de entrada própria, em tela larga. Sem ela, usa a padrão. */
	entrance?: { from: Vec3; at: Vec3 };
	view: View;
	/** Para quem tem outro arranjo no celular: troca e devolve a vista nova. */
	adapt?(shape: SceneShape): View;
	/**
	 * Mostra o estado pedido. Chamado ao montar (animated = false), a cada
	 * acionamento e na troca de idioma. Pode ser chamado no meio de uma
	 * animação: termina a anterior e parte para a nova.
	 */
	show(actions: number, locale: Locale, animated: boolean): void;
}

export type BuildObject<K extends ObjectKind> = (
	args: BuildArgs<K>,
) => ObjectView;

/** Esquecer de registrar um objeto novo é erro de compilação. */
export type ObjectRegistry = { [K in ObjectKind]: BuildObject<K> };

/** Marca uma peça que abre um link quando clicada. */
export const LINK = "href";
