import { profile } from "@/core/data/profile";
import { ROUTES } from "@/shared/i18n/routes";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";
import { LocaleLinks } from "./locale-links";

export function RecruiterHeader({ locale }: { locale: Locale }) {
	return (
		<header className="sticky top-0 z-40 h-(--app-header-height) border-b bg-background px-safe pt-safe">
			<div className="flex h-full w-full items-center justify-between gap-2 px-3 sm:px-4">
				<span className="min-w-0 truncate font-semibold text-sm sm:text-base">
					{profile.name}
				</span>
				<div className="flex shrink-0 items-center gap-4">
					{/* <a>, e não Link: o museu muda o endereço e o idioma da página por
					    conta própria, e o "voltar" do navegador precisa recarregá-la. */}
					<a
						href={ROUTES.home[locale]}
						className="font-medium text-sm underline underline-offset-4"
					>
						{UI_STRINGS[locale].openMuseum}
					</a>
					<LocaleLinks locale={locale} />
				</div>
			</div>
		</header>
	);
}
