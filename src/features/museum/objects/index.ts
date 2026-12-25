import type { ObjectContent } from "@/content/types";
import { buildBroker } from "./broker";
import { buildCapToss } from "./cap-toss";
import { buildCareerWall } from "./career-wall";
import { buildContactSigns } from "./contact-signs";
import type {
	BuildArgs,
	BuildObject,
	ObjectRegistry,
	ObjectView,
} from "./contract";
import { buildEventBook } from "./event-book";
import { buildLockers } from "./lockers";
import { buildPiston } from "./piston";
import { buildStudio } from "./studio";

const registry: ObjectRegistry = {
	"career-wall": buildCareerWall,
	piston: buildPiston,
	"cap-toss": buildCapToss,
	broker: buildBroker,
	lockers: buildLockers,
	chat: buildStudio,
	"event-book": buildEventBook,
	"contact-signs": buildContactSigns,
};

export function buildObject(
	args: Omit<BuildArgs<never>, "content"> & { content: ObjectContent },
): ObjectView {
	// O registro garante o par; o TypeScript não acompanha a união até aqui.
	const build = registry[args.content.kind] as unknown as BuildObject<never>;
	return build(args as BuildArgs<never>);
}
