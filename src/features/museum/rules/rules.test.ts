// @vitest-environment node
import { describe, expect, it } from "vitest";
import type { GalleryItem, MuseumContent, Room } from "@/content/types";
import { contentProblems } from "./content-problems";
import { bookSpread } from "./objects";
import { describeRoom } from "./room-view";
import { createSession, type MuseumSession } from "./session";

// Conteúdo próprio do teste: editar o museu nunca quebra estas regras.
const both = (text: string) => ({ pt: `${text} pt`, en: `${text} en` });
const frame = (id: string): GalleryItem => ({
	id,
	name: id,
	text: both(id),
	photo: "projects/a.jpg",
	link: "https://example.com/a",
});
const room = (id: string, extra: Partial<Room> = {}): Room => ({
	id,
	name: both(id),
	item: "book",
	story: [both("um"), both("dois")],
	...extra,
});
const sample = (): MuseumContent => ({
	profile: {
		name: "Ana",
		role: both("cargo"),
		jobTitle: both("cargo"),
		cv: "/cv.pdf",
		github: "https://example.com/g",
		linkedin: "https://example.com/l",
		updatedAt: "2026-01-31",
	},
	rooms: [
		room("a", {
			object: {
				kind: "piston",
				action: both("acionar"),
				states: [both("desligado"), both("ligado")],
			},
		}),
		room("b", { gallery: [frame("f1"), frame("f2")] }),
		room("c", { object: { kind: "cap-toss", action: both("jogar") } }),
	],
});
const photos = new Set(["projects/a.jpg", "items/book.png"]);
const site = new Set(["cv.pdf"]);

describe("sessão", () => {
	it("anda sem sair dos limites e lembra das salas visitadas", () => {
		const session = createSession(sample());
		session.previous();
		expect(session.getState().roomId).toBe("a");
		session.next();
		session.previous();
		session.goTo("c");
		session.next();
		session.goTo("inexistente");
		expect(session.getState().roomId).toBe("c");
		expect(session.getState().visited).toEqual(["a", "b", "c"]);
	});

	it("trocar de sala volta a história ao começo e fecha o quadro", () => {
		const session = createSession(sample());
		session.goTo("b");
		session.readOn();
		session.readOn();
		session.select("f1");
		expect(session.getState()).toMatchObject({
			storyPage: 1,
			selectedId: "f1",
		});
		session.next();
		expect(session.getState()).toMatchObject({
			storyPage: 0,
			selectedId: null,
		});
	});

	/** Clica no botão principal e devolve onde a pessoa está. */
	const press = (session: MuseumSession, hasScene = true) => {
		session.advance(hasScene);
		const { roomId, storyPage, focus, demo } = session.getState();
		return `${roomId}${storyPage} ${focus}${demo ? ` ${demo}` : ""}`;
	};

	it("um só botão abre no exposto, conta a história e mostra cada sala", () => {
		const content = sample();
		content.rooms.push(room("d"));
		const session = createSession(content);
		expect(session.getState()).toMatchObject({
			focus: "exhibit",
			storyPage: 0,
		});
		// A: já abriu no exposto, então não se demonstra.
		expect(press(session)).toBe("a0 story");
		expect(press(session)).toBe("a1 story");
		expect(press(session)).toBe("b0 story");
		expect(press(session)).toBe("b1 story");
		// B: os quadros param; o clique seguinte anda.
		expect(press(session)).toBe("b1 exhibit");
		expect(press(session)).toBe("c0 story");
		expect(press(session)).toBe("c1 story");
		// C: a cena avisa a chegada, o objeto funciona uma vez e o passeio segue.
		expect(press(session)).toBe("c1 exhibit arriving");
		expect(session.getState().actions).toEqual({});
		session.play();
		session.play();
		expect(session.getState()).toMatchObject({
			demo: "playing",
			actions: { c: 1 },
		});
		session.next();
		expect(session.getState()).toMatchObject({ roomId: "d", demo: null });
	});

	it("clicar no meio da demonstração vai à próxima sala, sem pular texto", () => {
		const content = sample();
		content.rooms.push(room("d"));
		const session = createSession(content);
		session.goTo("c");
		press(session);
		press(session);
		expect(press(session)).toBe("d0 story");
	});

	it("não demonstra o que a pessoa já acionou, nem duas vezes", () => {
		const content = sample();
		content.rooms.push(room("d"));
		const session = createSession(content);
		session.goTo("c");
		session.act();
		expect(press(session)).toBe("c1 story");
		expect(press(session)).toBe("d0 story");
		session.previous();
		press(session);
		expect(press(session)).toBe("d0 story");
		expect(session.getState().actions).toEqual({ c: 1 });
	});

	it("mexer em algo cancela a saída; o próximo clique segue", () => {
		const content = sample();
		content.rooms.push(room("d"));
		const session = createSession(content);
		session.goTo("c");
		press(session);
		press(session);
		session.play();
		session.stay();
		expect(session.getState()).toMatchObject({ roomId: "c", demo: null });
		expect(press(session)).toBe("d0 story");
	});

	it("sem 3D, passa pela história e vai direto", () => {
		const session = createSession(sample());
		expect(press(session, false)).toBe("a1 story");
		expect(press(session, false)).toBe("b0 story");
		expect(press(session, false)).toBe("b1 story");
		expect(press(session, false)).toBe("c0 story");
	});

	it("ignora quadro de outra sala e só conta ação de objeto", () => {
		const session = createSession(sample());
		session.select("f1");
		expect(session.getState().selectedId).toBeNull();
		session.goTo("b");
		session.act();
		expect(session.getState()).toMatchObject({ focus: "exhibit", actions: {} });
	});

	it("avisa a cada mudança até a assinatura ser cancelada", () => {
		const session = createSession(sample());
		let calls = 0;
		const stop = session.subscribe(() => calls++);
		session.act();
		stop();
		session.act();
		expect(calls).toBe(1);
		expect(session.getState().actions).toEqual({ a: 2 });
	});
});

describe("parede de quadros", () => {
	const atWall = (share: number) => {
		const session = createSession(sample());
		session.goTo("b");
		session.act();
		session.fitWall(share);
		return session;
	};
	const at = (session: MuseumSession) => session.getState().wallAt;

	it("rola pela largura da tela e para nas duas pontas", () => {
		const session = atWall(0.5);
		session.scrollBy(0.5);
		expect(at(session)).toBe(0.5);
		session.scrollBy(9);
		expect(at(session)).toBe(1);
		session.scrollBy(-9);
		expect(at(session)).toBe(0);
	});

	it("não rola se cabe na tela, nem com a história ou um quadro à vista", () => {
		const fits = atWall(1);
		fits.scrollTo(1);
		expect(at(fits)).toBe(0);
		const session = atWall(0.5);
		session.select("f1");
		session.scrollTo(1);
		session.readOn();
		session.scrollTo(1);
		expect(at(session)).toBe(0);
	});

	it("fechar um quadro volta ao mesmo lugar; sair da sala recomeça", () => {
		const session = atWall(0.5);
		session.scrollTo(0.7);
		session.select("f2");
		session.select(null);
		expect(at(session)).toBe(0.7);
		session.next();
		session.previous();
		expect(at(session)).toBe(0);
	});
});

describe("conquistas", () => {
	it("cada uma sai uma vez só, na hora certa", () => {
		const session = createSession({
			...sample(),
			achievements: [
				{
					id: "all",
					name: both("a"),
					item: "book",
					when: { kind: "every-room" },
				},
				{
					id: "caps",
					name: both("c"),
					item: "book",
					when: { kind: "actions", room: "c", count: 3 },
				},
				{
					id: "frames",
					name: both("f"),
					item: "book",
					when: { kind: "every-frame", room: "b" },
				},
			],
		});
		const earned = () => session.getState().earned;
		session.goTo("b");
		session.select("f1");
		session.select("f1");
		expect(earned()).toEqual([]);
		session.select("f2");
		expect(earned()).toEqual(["frames"]);
		session.goTo("c");
		expect(earned()).toEqual(["frames", "all"]);
		for (let i = 0; i < 5; i++) session.act();
		expect(earned()).toEqual(["frames", "all", "caps"]);
	});

	it("aponta sala que não existe ou que não combina com a regra", () => {
		const achievement = (kind: "actions" | "every-frame", room: string) => ({
			id: kind + room,
			name: both("x"),
			item: "book",
			when: { kind, room, count: 1 },
		});
		const problems = contentProblems(
			{
				...sample(),
				achievements: [
					achievement("actions", "z"),
					achievement("actions", "b"),
					achievement("every-frame", "a"),
				],
			},
			photos,
			site,
		);
		expect(problems).toHaveLength(3);
	});
});

describe("visão da sala", () => {
	it("mostra texto, estado do objeto e limites no idioma pedido", () => {
		const content = sample();
		const session = createSession(content);
		session.act();
		expect(describeRoom(content, session.getState(), "en", true)).toMatchObject(
			{
				title: "a en",
				paragraph: "um en",
				step: "story",
				action: { label: "acionar en", status: "ligado en" },
				isFirst: true,
				isLast: false,
			},
		);
		session.goTo("c");
		session.act();
		expect(describeRoom(content, session.getState(), "pt", true)).toMatchObject(
			{
				action: { status: "Placar: 1" },
				isLast: true,
			},
		);
	});
});

describe("livro de eventos", () => {
	it("oferece os links das páginas abertas, no idioma pedido", () => {
		const content = sample();
		content.rooms[0].object = {
			kind: "event-book",
			action: both("virar"),
			events: [
				{ id: "x", name: "X" },
				{ id: "y", name: both("Y"), link: "https://example.com/y" },
				{ id: "z", name: "Z", link: "https://example.com/z" },
			],
		};
		const session = createSession(content);
		const links = () =>
			describeRoom(content, session.getState(), "en", true).links;
		expect(links()).toEqual([{ label: "Y en", href: "https://example.com/y" }]);
		session.act();
		expect(links()).toEqual([{ label: "Z", href: "https://example.com/z" }]);
	});

	it("aceita número ímpar de eventos e volta ao começo", () => {
		const events = ["x", "y", "z"].map((id) => ({ id, name: id }));
		expect(bookSpread(events, 1)).toMatchObject({
			left: { id: "z" },
			right: undefined,
			number: 2,
			total: 2,
		});
		expect(bookSpread(events, 2).left.id).toBe("x");
	});
});

describe("validação do conteúdo", () => {
	const problemsAfter = (change: (content: MuseumContent) => void) => {
		const content = sample();
		change(content);
		return contentProblems(content, photos, site);
	};

	it("não acusa conteúdo correto", () => {
		expect(problemsAfter(() => {})).toEqual([]);
	});

	it.each<[string, (content: MuseumContent) => void]>([
		[
			'a foto "projects/b.jpg" não existe',
			({ rooms }) => {
				rooms[1].gallery = [{ ...frame("f1"), photo: "projects/b.jpg" }];
			},
		],
		[
			"sem foto, escolha um item",
			({ rooms }) => {
				rooms[1].gallery = [{ ...frame("f1"), photo: undefined }];
			},
		],
		[
			'o item "espada" não existe',
			({ rooms }) => {
				rooms[0].item = "espada";
			},
		],
		[
			"começando com https://",
			({ rooms }) => {
				rooms[1].gallery = [{ ...frame("f1"), link: "example.com" }];
			},
		],
		[
			'o id "f1" está repetido',
			({ rooms }) => {
				rooms[1].gallery = [frame("f1"), frame("f1")];
			},
		],
		[
			'falta o texto em "en"',
			({ rooms }) => {
				rooms[0].story[0].en = " ";
			},
		],
		[
			'descrição: falta o texto em "en"',
			({ rooms }) => {
				rooms[1].gallery = [
					{ ...frame("f1"), text: { pt: "só pt" } as GalleryItem["text"] },
				];
			},
		],
		[
			"não os dois",
			({ rooms }) => {
				rooms[0].gallery = [frame("f1")];
			},
		],
		[
			"precisa ser a última",
			({ profile, rooms }) => {
				rooms[0].object = {
					kind: "contact-signs",
					action: both("ver"),
					profile,
					signs: [],
				};
			},
		],
		[
			"Divida em dois parágrafos",
			({ rooms }) => {
				rooms[0].story[0].pt = "a".repeat(151);
			},
		],
		[
			'"/outro.pdf" não existe',
			({ profile }) => {
				profile.cv = "/outro.pdf";
			},
		],
	])("explica: %s", (message, change) => {
		const problems = problemsAfter(change);
		expect(problems).toHaveLength(1);
		expect(problems[0]).toContain(message);
	});
});
