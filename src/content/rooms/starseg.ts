import type { Room } from "../types";

export const starseg: Room = {
	id: "starseg",
	name: { pt: "StarSeg", en: "StarSeg" },
	item: "redstone",
	frame: "goal",
	story: [
		{
			pt: "Desde março de 2025 trabalho na StarSeg, com controle de acesso para condomínios. É código que abre portas de verdade, todos os dias.",
			en: "Since March 2025 I have worked at StarSeg, on access control for residential buildings. It is code that opens real doors, every day.",
		},
		{
			pt: "Integrei leitores faciais com uma fila de comandos: se o aparelho cai, o comando espera e tenta de novo.",
			en: "I integrated facial readers through a command queue: if the device goes down, the command waits and retries.",
		},
		{
			pt: "Também criei o sistema de armários inteligentes. Um ESP32 aciona a porta, o MQTT leva a ordem e o morador recebe o aviso no celular.",
			en: "I also created the smart locker system. An ESP32 drives the door, MQTT carries the order and the resident gets a message on their phone.",
		},
	],
	object: {
		kind: "lockers",
		action: { pt: "Reconhecer rosto e abrir", en: "Recognize face and open" },
		states: [
			{
				pt: "Armário fechado, esperando o morador.",
				en: "Locker closed, waiting for the resident.",
			},
			{
				pt: "Rosto reconhecido. A porta abriu e a encomenda está ali.",
				en: "Face recognized. The door opened and the parcel is there.",
			},
		],
	},
};
