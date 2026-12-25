import type { MuseumContent, Text } from "@/content/types";
import { LOCALES } from "@/shared/i18n/types";

/** O que cabe em sete linhas da parede. */
export const MAX_PARAGRAPH = 150;

/**
 * Lê o conteúdo e devolve os problemas em português, um por linha.
 * `photos` são os arquivos de public/museum, `siteFiles` os de public.
 */
export function contentProblems(
	{ profile, rooms, achievements = [] }: MuseumContent,
	photos: ReadonlySet<string>,
	siteFiles: ReadonlySet<string>,
): string[] {
	const problems: string[] = [];

	// Um campo apagado por engano conta como texto vazio, em vez de travar aqui.
	const text = (where: string, value: Text | undefined) => {
		if (typeof value === "string" && value.trim()) return;
		for (const locale of LOCALES)
			if (typeof value === "string" || !value?.[locale]?.trim())
				problems.push(`${where}: falta o texto em "${locale}".`);
	};
	const title = (name: Text | undefined, id: string) =>
		(typeof name === "string" ? name : name?.pt) || id;
	const photo = (where: string, path: string | undefined) => {
		if (path === undefined || photos.has(path)) return;
		const folder = path.split("/")[0];
		const options = [...photos].filter((file) => file.startsWith(`${folder}/`));
		problems.push(
			`${where}: a foto "${path}" não existe em public/museum/. ` +
				`Confira maiúsculas e extensão, ou apague a linha "photo". ` +
				`Fotos em "${folder}/": ${options.join(", ") || "nenhuma"}.`,
		);
	};
	const item = (where: string, name: string | undefined) => {
		if (name === undefined || photos.has(`items/${name}.png`)) return;
		const options = [...photos]
			.filter((file) => file.startsWith("items/"))
			.map((file) => file.slice("items/".length, -".png".length));
		problems.push(
			`${where}: o item "${name}" não existe em public/museum/items/. ` +
				`Itens disponíveis: ${options.join(", ") || "nenhum"}.`,
		);
	};
	const link = (where: string, href: string | undefined) => {
		if (href === undefined) return;
		if (href.startsWith("/")) {
			if (!siteFiles.has(href.slice(1)))
				problems.push(`${where}: o arquivo "${href}" não existe em public/.`);
			return;
		}
		if (/^mailto:[^@\s]+@[^@\s]+$/.test(href)) return;
		if (!/^https:\/\/\S+$/.test(href) || !URL.canParse(href))
			problems.push(
				`${where}: o link "${href}" é inválido. Use o endereço completo, começando com https://`,
			);
	};
	const unique = (where: string, ids: string[]) => {
		for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i)))
			problems.push(`${where}: o id "${id}" está repetido. Cada id é único.`);
	};

	text("Perfil, cargo", profile.role);
	text("Perfil, jobTitle", profile.jobTitle);
	photo("Perfil", profile.photo);
	link("Perfil, currículo", profile.cv);
	link("Perfil, GitHub", profile.github);
	link("Perfil, LinkedIn", profile.linkedin);
	for (const other of profile.elsewhere ?? []) link("Perfil, outros", other);
	if (
		!/^\d{4}-\d{2}-\d{2}$/.test(profile.updatedAt) ||
		Number.isNaN(Date.parse(profile.updatedAt))
	)
		problems.push(
			`Perfil, updatedAt: "${profile.updatedAt}" não é uma data. Use ano-mês-dia, como 2026-12-25.`,
		);

	if (rooms.length === 0)
		problems.push("O museu precisa de ao menos uma sala.");
	unique(
		"Salas",
		rooms.map((room) => room.id),
	);

	for (const [index, room] of rooms.entries()) {
		const where = `Sala "${room.id}"`;
		if (room.object && room.gallery?.length)
			problems.push(
				`${where}: use quadros (gallery) ou objeto 3D (object), não os dois.`,
			);
		if (room.object?.kind === "contact-signs" && index < rooms.length - 1)
			problems.push(
				`${where}: precisa ser a última da lista em content/index.ts.`,
			);
		text(`${where}, nome`, room.name);
		item(where, room.item);
		if (room.story.length === 0)
			problems.push(`${where}: a história precisa de ao menos um parágrafo.`);
		room.story.forEach((paragraph, i) => {
			const place = `${where}, parágrafo ${i + 1}`;
			text(place, paragraph);
			for (const locale of LOCALES)
				if ((paragraph[locale]?.length ?? 0) > MAX_PARAGRAPH)
					problems.push(
						`${place} ("${locale}"): ${paragraph[locale].length} letras, o limite é ${MAX_PARAGRAPH}. Divida em dois parágrafos.`,
					);
		});
		for (const { label, href } of room.links ?? []) {
			text(`${where}, link`, label);
			link(where, href);
		}

		const gallery = room.gallery ?? [];
		unique(
			`${where}, quadros`,
			gallery.map((item) => item.id),
		);
		for (const picture of gallery) {
			const place = `${where}, quadro "${title(picture.name, picture.id)}"`;
			text(`${place}, nome`, picture.name);
			text(`${place}, descrição`, picture.text);
			if (picture.note !== undefined) text(`${place}, note`, picture.note);
			photo(place, picture.photo);
			item(place, picture.item);
			if (!picture.photo && !picture.item)
				problems.push(
					`${place}: sem foto, escolha um item (linha "item") para o quadro.`,
				);
			link(place, picture.link);
		}

		const { object } = room;
		if (object) text(`${where}, botão (action)`, object.action);
		if (object?.kind === "piston" || object?.kind === "lockers")
			for (const state of object.states) text(`${where}, estado`, state);
		if (object?.kind === "broker")
			for (const screen of object.screens) {
				text(`${where}, tela, title`, screen.title);
				text(`${where}, tela, headline`, screen.headline);
				text(`${where}, tela, detail`, screen.detail);
			}
		if (object?.kind === "contact-signs")
			for (const { label, href } of object.signs) {
				text(`${where}, placa`, label);
				link(`${where}, placa`, href);
			}
		if (object?.kind === "chat") {
			text(`${where}, título da tela`, object.title);
			if (object.exchanges.length === 0)
				problems.push(`${where}: a tela precisa de ao menos uma conversa.`);
			for (const { question, answer, button } of object.exchanges) {
				text(`${where}, pergunta`, question);
				text(`${where}, resposta`, answer);
				text(`${where}, botão da conversa`, button);
			}
		}
		if (object?.kind === "career-wall") {
			for (const step of object.steps) {
				const place = `Trajetória, "${step.place}"`;
				text(`${place}, cargo`, step.role);
				text(`${place}, data`, step.date);
				item(place, step.item);
			}
			for (const { name, icon } of object.skills)
				if (!photos.has(`skills/${icon}.png`))
					problems.push(
						`Inventário, "${name}": o ícone "${icon}" não existe em public/museum/skills/.`,
					);
		}
		if (object?.kind === "event-book") {
			const { events } = object;
			if (events.length === 0)
				problems.push(`${where}: o livro precisa de ao menos um evento.`);
			unique(
				`${where}, eventos`,
				events.map((event) => event.id),
			);
			for (const event of events) {
				const place = `Evento "${title(event.name, event.id)}"`;
				text(`${place}, nome`, event.name);
				photo(place, event.photo);
				link(place, event.link);
			}
		}
	}

	unique(
		"Conquistas",
		achievements.map(({ id }) => id),
	);
	for (const { id, name, item: symbol, when } of achievements) {
		const where = `Conquista "${title(name, id)}"`;
		text(where, name);
		item(where, symbol);
		if (when.kind === "every-room") continue;
		const room = rooms.find((other) => other.id === when.room);
		if (!room) problems.push(`${where}: a sala "${when.room}" não existe.`);
		else if (when.kind === "actions" && !room.object)
			problems.push(`${where}: a sala "${when.room}" não tem objeto 3D.`);
		else if (when.kind === "every-frame" && !room.gallery?.length)
			problems.push(`${where}: a sala "${when.room}" não tem quadros.`);
	}
	return problems;
}
