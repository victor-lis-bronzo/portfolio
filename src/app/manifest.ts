import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: profile.name,
		short_name: "Victor",
		description: profile.role.en,
		start_url: "/",
		display: "browser",
		background_color: "#f4f1ec",
		theme_color: "#f4f1ec",
		icons: [192, 512].map((size) => ({
			src: `/icon-${size}.png`,
			sizes: `${size}x${size}`,
			type: "image/png",
		})),
	};
}
