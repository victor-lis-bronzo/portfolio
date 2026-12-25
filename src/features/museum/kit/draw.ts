// Desenho em canvas que não depende de Three.js.

/** Quebra o texto em linhas que cabem em `width`, na fonte já escolhida. */
export function wrapLines(
	g: CanvasRenderingContext2D,
	text: string,
	width: number,
): string[] {
	const lines: string[] = [];
	let line = "";
	for (const word of text.split(" ")) {
		const next = line ? `${line} ${word}` : word;
		if (line && g.measureText(next).width > width) {
			lines.push(line);
			line = word;
		} else line = next;
	}
	return line ? [...lines, line] : lines;
}

/** Escreve em várias linhas e devolve o y da linha seguinte. */
export function drawText(
	g: CanvasRenderingContext2D,
	text: string,
	x: number,
	y: number,
	width: number,
	lineHeight: number,
): number {
	const lines = wrapLines(g, text, width);
	lines.forEach((line, i) => {
		g.fillText(line, x, y + i * lineHeight);
	});
	return y + lines.length * lineHeight;
}

/** Arte em pixels, sem borrar. */
export function drawPixelArt(
	g: CanvasRenderingContext2D,
	image: HTMLImageElement | null,
	x: number,
	y: number,
	size: number,
) {
	if (!image) return;
	g.imageSmoothingEnabled = false;
	g.drawImage(image, x, y, size, size);
	g.imageSmoothingEnabled = true;
}

/** Preenche a área recortando as sobras, a partir do topo da imagem. */
export function drawCover(
	g: CanvasRenderingContext2D,
	image: HTMLImageElement,
	x: number,
	y: number,
	width: number,
	height: number,
) {
	const scale = Math.max(width / image.width, height / image.height);
	const w = width / scale;
	const h = height / scale;
	g.drawImage(image, (image.width - w) / 2, 0, w, h, x, y, width, height);
}

/** Item dentro da moldura de progresso, como no README. */
export function drawEmblem(
	g: CanvasRenderingContext2D,
	getImage: (path: string) => HTMLImageElement | null,
	{ item, frame = "task" }: { item: string; frame?: string },
	x: number,
	y: number,
	size: number,
) {
	drawPixelArt(g, getImage(`textures/frame_${frame}.png`), x, y, size);
	const inner = (size * 16) / 26;
	const gap = (size - inner) / 2;
	drawPixelArt(g, getImage(`items/${item}.png`), x + gap, y + gap, inner);
}
