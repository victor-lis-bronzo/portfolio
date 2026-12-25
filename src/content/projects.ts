import type { Project } from "./types";

// Os quadros da sala Projetos. Para trocar um projeto, edite só este arquivo.
//
// - Trocar: mude name, text, photo e link.
// - Acrescentar: copie um bloco { ... }, e mude o id. A parede se ajusta.
// - Remover: apague o bloco.
// - Foto: ponha o arquivo em public/museum/projects/ e escreva o caminho.
// - Sem foto: apague a linha photo e escolha um item de public/museum/items/.
//
// Depois rode: pnpm check:content
export const projects: Project[] = [
	{
		id: "langclips",
		name: "LangClips",
		text: {
			pt: "Transforma vídeos curtos em aulas de inglês: fila de tarefas, transcrição com Whisper e progresso ao vivo.",
			en: "Turns short videos into English lessons: job queue, Whisper transcription and live progress.",
		},
		photo: "projects/langclips.jpg",
		link: "https://github.com/victor-lis-bronzo/langclips",
	},
	{
		id: "facial-emulator",
		name: "Facial Emulator",
		text: {
			pt: "Testa integrações com leitores faciais Control iD sem ter o aparelho. Código aberto, roda em Docker.",
			en: "Tests Control iD facial reader integrations without the device. Open source, runs in Docker.",
		},
		photo: "projects/emulador.jpg",
		link: "https://github.com/victor-lis-bronzo/controlid-facial-emulator",
	},
	{
		id: "iot-stressbed",
		name: "IoT StressBed",
		text: {
			pt: "Laboratório da minha pesquisa: ataca um broker MQTT aberto e compara com um protegido por mTLS.",
			en: "My research lab: it attacks an open MQTT broker and compares it with one protected by mTLS.",
		},
		item: "redstone_torch",
		link: "https://github.com/victor-lis-bronzo/iot-stressbed",
	},
	{
		id: "codeup",
		name: "CodeUp",
		text: {
			pt: "Desafios de Python corrigidos automaticamente. O código roda em contêiner isolado e sem rede.",
			en: "Python challenges graded automatically. The code runs in an isolated container with no network.",
		},
		photo: "projects/codeup.jpg",
		link: "https://github.com/victor-lis-bronzo/CodeUp",
	},
	{
		id: "gitassets",
		name: "Git Assets",
		text: {
			pt: "Cartões em SVG para o perfil do GitHub, com editor visual e pagamento por Mercado Pago.",
			en: "SVG cards for GitHub profiles, with a visual editor and Mercado Pago payments.",
		},
		photo: "projects/gitassets.jpg",
		link: "https://github.com/victor-lis-bronzo/gitassets",
	},
	{
		id: "rws",
		name: "RWS",
		text: {
			pt: "Uma skill que faz o agente de IA manter a base de conhecimento do projeto.",
			en: "A skill that makes the AI agent maintain the project's knowledge base.",
		},
		item: "writable_book",
		link: "https://github.com/victor-lis-bronzo/rws-skill",
	},
];
