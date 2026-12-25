import type { Metadata } from "next";
import { Archivo, Jersey_10 } from "next/font/google";
import { Museum } from "@/features/museum/react/museum";

const text = Archivo({ variable: "--font-museum", subsets: ["latin"] });
const pixel = Jersey_10({
	weight: "400",
	variable: "--font-museum-pixel",
	subsets: ["latin"],
});

// Prévia: fora dos buscadores até substituir a página inicial.
export const metadata: Metadata = {
	title: "Museu",
	robots: { index: false },
};

export default function MuseumPage() {
	return (
		<div className={`${text.variable} ${pixel.variable}`}>
			<Museum />
		</div>
	);
}
