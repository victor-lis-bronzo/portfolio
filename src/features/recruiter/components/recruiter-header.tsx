"use client";

import Link from "next/link";
import { profile } from "@/core/data/profile";
import { LocaleToggle } from "@/shared/components/locale-toggle";
import { useUiStrings } from "@/shared/i18n/use-ui-strings";

export function RecruiterHeader() {
	const ui = useUiStrings();

	return (
		<header className="sticky top-0 z-40 h-(--app-header-height) border-b bg-background px-safe pt-safe">
			<div className="flex h-full w-full items-center justify-between gap-2 px-3 sm:px-4">
				<span className="min-w-0 truncate font-semibold text-sm sm:text-base">
					{profile.name}
				</span>
				<div className="flex shrink-0 items-center gap-4">
					<Link
						href="/"
						className="font-medium text-sm underline underline-offset-4"
					>
						{ui.openMuseum}
					</Link>
					<LocaleToggle />
				</div>
			</div>
		</header>
	);
}
