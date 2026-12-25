import { RecruiterPage } from "@/features/recruiter/recruiter-page";
import { pageMetadata } from "@/features/site/metadata";

export const metadata = pageMetadata("text", "en");

export default function Recruiter() {
	return <RecruiterPage locale="en" />;
}
