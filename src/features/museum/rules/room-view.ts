import type {
	GalleryItem,
	MuseumContent,
	Room,
	RoomLink,
} from "@/content/types";
import type { Locale } from "@/shared/i18n/types";
import { bookSpread, objectStatus } from "./objects";
import { type MuseumState, nextStep, type Step } from "./session";
import { inLocale } from "./text";

/** Tudo que uma interface precisa para mostrar a sala atual, já no idioma. */
export interface RoomView {
	title: string;
	paragraph: string;
	/** O que o botão principal faz agora. */
	step: Step;
	links: { label: string; href: RoomLink["href"] }[];
	gallery: { id: string; name: string }[];
	selected: { name: string; text: string; link?: string } | null;
	/** O botão do que está exposto. `status` descreve o objeto em texto. */
	action: { label: string; status: string } | null;
	/** Nome da próxima sala, ou null na última. */
	nextRoom: string | null;
	isFirst: boolean;
	isLast: boolean;
}

export function describeRoom(
	{ rooms }: MuseumContent,
	state: MuseumState,
	locale: Locale,
	hasScene: boolean,
): RoomView {
	const index = rooms.findIndex((room) => room.id === state.roomId);
	const room = rooms[index];
	const gallery: GalleryItem[] = room.gallery ?? [];
	const selected = gallery.find((item) => item.id === state.selectedId);
	return {
		title: room.name[locale],
		paragraph: room.story[state.storyPage][locale],
		step: nextStep(rooms, state, hasScene),
		links: [...(room.links ?? []), ...openEvents(room, state)].map(
			({ label, href }) => ({ label: inLocale(label, locale), href }),
		),
		gallery: gallery.map(({ id, name }) => ({
			id,
			name: inLocale(name, locale),
		})),
		selected: selected
			? {
					name: inLocale(selected.name, locale),
					text: selected.text[locale],
					link: selected.link,
				}
			: null,
		action: room.object
			? {
					label: room.object.action[locale],
					status: objectStatus(
						room.object,
						state.actions[room.id] ?? 0,
						locale,
					),
				}
			: gallery.length > 0
				? {
						label: locale === "pt" ? "Ver os quadros" : "See the frames",
						status: "",
					}
				: null,
		nextRoom: rooms[index + 1]?.name[locale] ?? null,
		isFirst: index === 0,
		isLast: index === rooms.length - 1,
	};
}

/** Os eventos das páginas abertas do livro viram links. */
function openEvents({ id, object }: Room, { actions }: MuseumState) {
	if (object?.kind !== "event-book") return [];
	const { left, right } = bookSpread(object.events, actions[id] ?? 0);
	return [left, right].flatMap((event) =>
		event?.link ? { label: event.name, href: event.link } : [],
	);
}
