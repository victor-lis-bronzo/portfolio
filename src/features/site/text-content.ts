import { museum } from "@/content";
import type { Text } from "@/content/types";
import { articles } from "@/core/data/articles";
import { projects } from "@/core/data/projects";
import type { Locale } from "@/shared/i18n/types";

export const localName = (text: Text, locale: Locale) =>
	typeof text === "string" ? text : text[locale];

export interface TextProject {
	id: string;
	title: string;
	summary: string;
	impact?: string;
	role?: string;
	stack: string[];
	href?: string;
	repoHref?: string;
	/** Caminho no site, a partir da raiz. */
	photo?: string;
}

export interface TextWriting {
	id: string;
	title: string;
	summary: string;
	href: string;
	/** AAAA-MM-DD. Post do museu não tem data exata, só a linha `note`. */
	publishedAt?: string;
	note?: string;
	tags: string[];
}

const galleryOf = (roomId: string) =>
	museum.rooms.find(({ id }) => id === roomId)?.gallery ?? [];
const sameLink = (a?: string, b?: string) =>
	a !== undefined && a.toLowerCase() === b?.toLowerCase();

/**
 * Os projetos detalhados de core/data e os do museu que não estão lá. Assim,
 * tudo que entra em src/content aparece também para os buscadores.
 */
export function textProjects(locale: Locale): TextProject[] {
	const frames = galleryOf("projects");
	const photoOf = (link?: string) => {
		const photo = frames.find((frame) => sameLink(frame.link, link))?.photo;
		return photo && `/museum/${photo}`;
	};
	const detailed = projects.map((project) => ({
		...project,
		photo: photoOf(project.repoHref),
		title: project.title[locale],
		summary: project.summary[locale],
		impact: project.impact?.[locale],
		role: project.role?.[locale],
	}));
	const others = frames
		.filter(({ link }) => !projects.some((p) => sameLink(p.repoHref, link)))
		.map(({ id, name, text, link }) => ({
			id,
			title: localName(name, locale),
			summary: text[locale],
			stack: [],
			repoHref: link,
			photo: photoOf(link),
		}));
	return [...detailed, ...others];
}

/** Os artigos de core/data e os posts do museu que não são um deles. */
export function textWriting(locale: Locale): TextWriting[] {
	const detailed = articles.map(({ tags = [], ...article }) => ({
		...article,
		title: article.title[locale],
		href: article.href[locale],
		publishedAt: localName(article.publishedAt, locale),
		summary: article.summary[locale],
		tags,
	}));
	const others = galleryOf("posts").flatMap(({ id, name, note, text, link }) =>
		!link ||
		articles.some(({ href }) =>
			Object.values(href).some((own) => sameLink(own, link)),
		)
			? []
			: [
					{
						id,
						title: localName(name, locale),
						summary: text[locale],
						href: link,
						note: note && localName(note, locale),
						tags: [],
					},
				],
	);
	return [...detailed, ...others];
}

/** Salas que contam um pedaço da carreira: as do meio, sem quadros. */
export function textStory(locale: Locale) {
	return museum.rooms
		.slice(1, -1)
		.filter(({ gallery, object }) => !gallery && object?.kind !== "event-book")
		.map(({ id, name, item, frame = "task", story, links = [] }) => ({
			id,
			item,
			frame,
			title: name[locale],
			paragraphs: story.map((paragraph) => paragraph[locale]),
			links: links.map(({ label, href }) => ({
				label: localName(label, locale),
				href,
			})),
		}));
}

export function textEvents(locale: Locale) {
	const room = museum.rooms.find(({ object }) => object?.kind === "event-book");
	const events = room?.object?.kind === "event-book" ? room.object.events : [];
	return {
		intro: room?.story.map((paragraph) => paragraph[locale]) ?? [],
		events: events.map(({ id, name, year, photo, link }) => ({
			id,
			photo: photo && `/museum/${photo}`,
			name: localName(name, locale),
			year,
			link,
		})),
	};
}
