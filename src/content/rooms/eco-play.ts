import type { Room } from "../types";

export const ecoPlay: Room = {
	id: "eco-play",
	name: { pt: "Eco-Play", en: "Eco-Play" },
	item: "target",
	story: [
		{
			pt: "Em 2023, uma conversa de corredor na Etec virou o Eco-Play: reciclar tampinhas com o placar de um jogo de basquete.",
			en: "In 2023, a hallway conversation at Etec became Eco-Play: recycling bottle caps with the scoreboard of a basketball game.",
		},
		{
			pt: "Sensores contavam cada acerto e mandavam os dados por MQTT. O protótipo era de verdade: Arduino, ESP32 e peças impressas em 3D.",
			en: "Sensors counted every score and sent the data over MQTT. The prototype was real: Arduino, ESP32 and 3D-printed parts.",
		},
		{
			pt: "Passamos por duas seleções da FETEPS e o TCC terminou com nota máxima.",
			en: "We went through two FETEPS selection rounds, and the capstone finished with the top grade.",
		},
	],
	links: [
		{
			label: { pt: "Como o Eco-Play funciona", en: "How Eco-Play works" },
			href: "https://www.linkedin.com/posts/victor-lis-bronzo_eco-play-activity-7266495833804558336-cO3f-",
		},
	],
	object: {
		kind: "cap-toss",
		action: { pt: "Arremessar uma tampinha", en: "Toss a cap" },
	},
};
