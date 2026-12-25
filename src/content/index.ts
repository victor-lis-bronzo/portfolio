import { achievements } from "./achievements";
import { profile } from "./profile";
import { contact } from "./rooms/contact";
import { ecoPlay } from "./rooms/eco-play";
import { eventsRoom } from "./rooms/events-room";
import { origins } from "./rooms/origins";
import { postsRoom } from "./rooms/posts-room";
import { projectsRoom } from "./rooms/projects-room";
import { reception } from "./rooms/reception";
import { research } from "./rooms/research";
import { starseg } from "./rooms/starseg";
import { waywize } from "./rooms/waywize";
import type { MuseumContent } from "./types";

// A ordem desta lista é a ordem do passeio. Contato é sempre a última sala.
export const museum: MuseumContent = {
	profile,
	rooms: [
		reception,
		origins,
		ecoPlay,
		research,
		starseg,
		waywize,
		projectsRoom,
		postsRoom,
		eventsRoom,
		contact,
	],
	achievements,
};
