import Image from "next/image";
import type { Profile } from "@/core/data/profile";
import type { Locale } from "@/shared/i18n/types";

export function HeroSection({
	profile,
	locale,
}: {
	profile: Profile;
	locale: Locale;
}) {
	return (
		<section aria-labelledby="about" className="mx-auto max-w-3xl px-6 py-10">
			{profile.photoHref ? (
				<Image
					src={profile.photoHref}
					alt={profile.name}
					width={112}
					height={112}
					priority
					className="mb-5 size-28 rounded-lg object-cover"
				/>
			) : null}
			<h1 id="about" className="text-3xl font-semibold tracking-tight">
				{profile.name}
			</h1>
			<p className="mt-1 text-lg text-muted-foreground">
				{profile.role[locale]}
			</p>
			<p className="mt-4 leading-relaxed">{profile.summary[locale]}</p>
			{profile.location ? (
				<p className="mt-2 text-sm text-muted-foreground">
					{profile.location[locale]}
				</p>
			) : null}
		</section>
	);
}
