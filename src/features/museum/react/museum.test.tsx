import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { museum } from "@/content";
import { Museum } from "./museum";

const engine = vi.hoisted(() => ({ mountMuseum: vi.fn() }));
vi.mock("../engine", () => engine);

beforeEach(() => {
	engine.mountMuseum.mockReset().mockReturnValue(null);
	window.history.replaceState(null, "", "/pt");
	// Cada consulta avança um segundo: ninguém aqui dá clique duplo.
	let now = 0;
	vi.spyOn(Date, "now").mockImplementation(() => {
		now += 1000;
		return now;
	});
});
afterEach(cleanup);

it("sem 3D, um só botão leva da primeira à última sala", async () => {
	const user = userEvent.setup();
	const { container } = render(<Museum initialLocale="pt" />);
	await screen.findByText(/não abriu o 3D/);
	expect((await axe(container)).violations).toEqual([]);

	for (const room of museum.rooms) {
		expect(
			screen.getByRole("heading", { level: 2, name: room.name.pt }),
		).toBeInTheDocument();
		for (const [i, paragraph] of room.story.entries()) {
			expect(screen.getByText(paragraph.pt)).toBeInTheDocument();
			const isEnd = room === museum.rooms.at(-1) && i === room.story.length - 1;
			if (!isEnd)
				await user.click(
					screen.getByRole("button", { name: /^(Continuar|Ir para)/ }),
				);
		}
	}
	expect(screen.getByRole("status")).toHaveTextContent(
		"Desafio concluído!Museu completo",
	);
	// O fim destaca o currículo, e quem usa teclado chega nele.
	expect(screen.getByRole("link", { name: "Abrir o currículo" })).toHaveFocus();
});

it("clique duplo não pula o primeiro parágrafo da sala nova", async () => {
	const user = userEvent.setup();
	render(<Museum initialLocale="pt" />);
	await screen.findByText(/não abriu o 3D/);
	const [first, second] = museum.rooms;
	for (let i = 1; i < first.story.length; i++)
		await user.click(screen.getByRole("button", { name: "Continuar" }));
	vi.spyOn(Date, "now").mockReturnValue(1e9);
	await user.dblClick(screen.getByRole("button", { name: /^Ir para/ }));
	expect(screen.getByText(second.story[0].pt)).toBeInTheDocument();
});

it("fechar um quadro devolve o foco ao nome dele", async () => {
	const user = userEvent.setup();
	render(<Museum initialLocale="pt" />);
	const room = museum.rooms.find(({ gallery }) => gallery?.length);
	if (!room) return;
	await user.click(screen.getByRole("button", { name: room.name.pt }));
	const [first] = document.querySelectorAll<HTMLElement>("[data-item]");
	await user.click(first);
	await user.click(screen.getByRole("button", { name: "Fechar" }));
	expect(first).toHaveFocus();
});

it("troca de idioma chega ao texto e ao 3D; sair da página desmonta o 3D", async () => {
	const handle = { setLocale: vi.fn(), destroy: vi.fn() };
	engine.mountMuseum.mockReturnValue(handle);
	const user = userEvent.setup();
	const { unmount } = render(
		<Museum initialLocale="pt" titles={{ pt: "Museu", en: "Museum" }} />,
	);
	await waitFor(() => expect(engine.mountMuseum).toHaveBeenCalledOnce());

	await user.click(screen.getByRole("link", { name: "EN" }));
	expect(screen.getByText(museum.rooms[0].story[0].en)).toBeInTheDocument();
	expect(handle.setLocale).toHaveBeenLastCalledWith("en");
	expect(window.location.pathname).toBe("/");
	expect(document.documentElement.lang).toBe("en");
	expect(document.title).toBe("Museum");

	unmount();
	expect(handle.destroy).toHaveBeenCalledOnce();
});

it("a escolha do idioma fica guardada para a próxima visita", async () => {
	const user = userEvent.setup();
	render(<Museum initialLocale="en" />);
	await user.click(screen.getByRole("link", { name: "PT" }));
	expect(localStorage.getItem("portfolio:language")).toBe("pt");
});
