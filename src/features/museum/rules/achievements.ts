import type { Achievement, Room } from "@/content/types";
import type { MuseumState } from "./session";

export function isEarned(
	{ when }: Achievement,
	rooms: readonly Room[],
	{
		visited,
		actions,
		opened,
	}: Pick<MuseumState, "visited" | "actions" | "opened">,
): boolean {
	switch (when.kind) {
		case "every-room":
			return visited.length === rooms.length;
		case "actions":
			return (actions[when.room] ?? 0) >= when.count;
		case "every-frame": {
			const gallery = rooms.find(({ id }) => id === when.room)?.gallery ?? [];
			return (
				gallery.length > 0 &&
				gallery.every(({ id }) => opened.includes(`${when.room}/${id}`))
			);
		}
	}
}
