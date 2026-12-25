import { HomePage } from "@/features/site/home-page";
import { pageMetadata } from "@/features/site/metadata";

export const metadata = pageMetadata("home", "pt");

export default function Home() {
	return <HomePage locale="pt" />;
}
