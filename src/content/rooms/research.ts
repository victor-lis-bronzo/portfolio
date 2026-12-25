import type { Room } from "../types";

export const research: Room = {
	id: "research",
	name: { pt: "Pesquisa", en: "Research" },
	item: "enchanted_book",
	story: [
		{
			pt: "Os sensores do Eco-Play falavam MQTT. No IFSP, voltei ao mesmo protocolo com outra pergunta: ele é seguro?",
			en: "The Eco-Play sensors spoke MQTT. At IFSP I went back to the same protocol with another question: is it safe?",
		},
		{
			pt: "Montei um laboratório que ataca dois brokers iguais. Um é aberto, o outro exige certificado de cada aparelho.",
			en: "I built a lab that attacks two identical brokers. One is open, the other requires a certificate from every device.",
		},
		{
			pt: "Os números na tela são dos testes que validaram o laboratório. A análise final da pesquisa ainda está em andamento.",
			en: "The numbers on the screen come from the tests that validated the lab. The final analysis is still in progress.",
		},
	],
	links: [
		{
			label: { pt: "Ver o laboratório", en: "See the lab" },
			href: "https://github.com/victor-lis-bronzo/iot-stressbed",
		},
	],
	object: {
		kind: "broker",
		action: { pt: "Trocar de broker", en: "Switch broker" },
		screens: [
			{
				title: { pt: "Broker aberto", en: "Open broker" },
				headline: { pt: "1.000", en: "1,000" },
				detail: {
					pt: "de 1.000 mensagens lidas por um estranho, sem senha",
					en: "of 1,000 messages read by a stranger, no password",
				},
			},
			{
				title: { pt: "Broker com mTLS", en: "Broker with mTLS" },
				headline: { pt: "Recusada", en: "Refused" },
				detail: {
					pt: "leitura falsa enviada sem certificado",
					en: "forged reading sent without a certificate",
				},
			},
		],
	},
};
