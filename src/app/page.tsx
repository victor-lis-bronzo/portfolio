import type { Metadata } from "next";
import { Archivo, Jersey_10 } from "next/font/google";
import { profile } from "@/content/profile";
import { Museum } from "@/features/museum/react/museum";
import { SITE_URL } from "@/shared/lib/site-config";

const text = Archivo({ variable: "--font-museum", subsets: ["latin"] });
const pixel = Jersey_10({
	weight: "400",
	variable: "--font-museum-pixel",
	subsets: ["latin"],
});

const description = `${profile.role.en}. An interactive 3D museum with my career, projects, writing and events.`;

// O servidor não sabe o idioma escolhido no navegador: aqui vale o inglês.
export const metadata: Metadata = {
	title: { absolute: `${profile.name} | ${profile.role.en}` },
	description,
	alternates: { canonical: "/" },
};

const person = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: profile.name,
	jobTitle: profile.role.en,
	description,
	url: SITE_URL,
	sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
	return (
		<main className={`${text.variable} ${pixel.variable}`}>
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD de dados estáticos, com `<` escapado
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(person).replace(/</g, "\\u003c"),
				}}
			/>
			<Museum />
		</main>
	);
}
