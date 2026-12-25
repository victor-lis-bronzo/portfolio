import type { Room } from "../types";

export const waywize: Room = {
	id: "waywize",
	name: { pt: "Waywize", en: "Waywize" },
	item: "compass",
	frame: "challenge",
	story: [
		{
			pt: "De outubro a dezembro de 2026 trabalhei com um time da Austrália, a distância e todo em inglês.",
			en: "From October to December 2026 I worked with a team in Australia, remotely and entirely in English.",
		},
		{
			pt: "A plataforma cuida de estúdios fitness. A ideia central: o que o dono faz na tela, ele também pode pedir ao assistente de IA.",
			en: "The platform runs fitness studios. The core idea: whatever the owner does on screen, they can also ask the AI assistant to do.",
		},
		{
			pt: "Escrevi especificações antes do código e entreguei em partes pequenas, com Python, FastAPI e React. As conversas ao lado são exemplos.",
			en: "I wrote specs before code and shipped in small parts, with Python, FastAPI and React. The conversations beside you are examples.",
		},
	],
	object: {
		kind: "chat",
		action: { pt: "Fazer outro pedido", en: "Ask something else" },
		title: { pt: "Assistente do estúdio", en: "Studio assistant" },
		exchanges: [
			{
				question: {
					pt: "A gerente de sexta não pode vir. Quem cobre?",
					en: "Friday's manager can't come. Who can cover?",
				},
				answer: {
					pt: "Duas pessoas estão livres nesse turno. Convido a primeira?",
					en: "Two people are free for that shift. Should I invite the first one?",
				},
				button: { pt: "Convidar", en: "Invite" },
			},
			{
				question: {
					pt: "Reserva minha aula de quinta às 18h.",
					en: "Book my Thursday 6 pm class.",
				},
				answer: {
					pt: "Reservada. Aviso você uma hora antes.",
					en: "Booked. I'll remind you an hour before.",
				},
				button: { pt: "Ver reserva", en: "See booking" },
			},
			{
				question: {
					pt: "Quem não aparece há um mês?",
					en: "Who hasn't shown up for a month?",
				},
				answer: {
					pt: "Encontrei a lista. Preparo uma mensagem com um cupom?",
					en: "I found the list. Should I draft a message with a coupon?",
				},
				button: { pt: "Preparar", en: "Draft it" },
			},
		],
	},
};
