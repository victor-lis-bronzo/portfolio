import type { Metadata, Viewport } from "next";
import { RootDocument } from "@/features/site/root-document";
import { SITE_URL } from "@/shared/lib/site-config";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
};

export default function PortugueseLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <RootDocument locale="pt">{children}</RootDocument>;
}
