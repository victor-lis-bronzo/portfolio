import { useCallback, useEffect, useState } from "react";
import { HTML_LANG, ROUTES } from "@/shared/i18n/routes";
import type { Locale, Localized } from "@/shared/i18n/types";

const STORAGE_KEY = "portfolio:language";

/**
 * O idioma vem do endereço. Trocar muda o texto e o endereço sem recarregar,
 * para a pessoa continuar na mesma sala.
 */
export function useMuseumLocale(initial: Locale, titles?: Localized) {
	const [locale, show] = useState(initial);

	const change = useCallback(
		(next: Locale) => {
			show(next);
			document.documentElement.lang = HTML_LANG[next];
			if (titles) document.title = titles[next];
			window.history.replaceState(null, "", ROUTES.home[next]);
		},
		[titles],
	);

	// A raiz é o endereço geral: quem já escolheu português volta para ele.
	// Abre a página de verdade: trocado aqui, o título voltaria ao inglês.
	useEffect(() => {
		if (initial === "en" && read() === "pt")
			window.location.replace(ROUTES.home.pt);
	}, [initial]);

	const choose = useCallback(
		(next: Locale) => {
			change(next);
			write(next);
		},
		[change],
	);
	return [locale, choose] as const;
}

// Navegação privada pode bloquear o localStorage: só se perde a preferência.
function read() {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

function write(locale: Locale) {
	try {
		localStorage.setItem(STORAGE_KEY, locale);
	} catch {}
}
