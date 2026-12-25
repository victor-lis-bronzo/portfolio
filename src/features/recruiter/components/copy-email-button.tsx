"use client";

import { useState } from "react";
import type { Locale } from "@/shared/i18n/types";
import { UI_STRINGS } from "@/shared/i18n/ui-strings";

interface CopyEmailButtonProps {
	email: string;
	locale: Locale;
}

export function CopyEmailButton({ email, locale }: CopyEmailButtonProps) {
	const [copied, setCopied] = useState(false);
	const ui = UI_STRINGS[locale];

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	}

	return (
		<>
			<button type="button" onClick={handleCopy}>
				{ui.copyEmail}
			</button>
			<span role="status">{copied ? ui.emailCopied : ""}</span>
		</>
	);
}
