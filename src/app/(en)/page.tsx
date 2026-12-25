import { HomePage } from "@/features/site/home-page";
import { pageMetadata } from "@/features/site/metadata";

export const metadata = pageMetadata("home", "en");

export default function Home() {
	return <HomePage locale="en" />;
}
