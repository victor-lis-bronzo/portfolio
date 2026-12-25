/** Sem barra no fim: os endereços são montados como SITE_URL + "/caminho". */
export const withoutTrailingSlash = (url: string) => url.replace(/\/+$/, "");

// The production address must come from the environment.
export const SITE_URL = withoutTrailingSlash(
	process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
);
