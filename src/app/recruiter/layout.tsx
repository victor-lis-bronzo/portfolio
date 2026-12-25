import { RecruiterHeader } from "@/features/recruiter/components/recruiter-header";

export default function RecruiterLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-dvh w-full flex-col">
			<RecruiterHeader />
			<main className="w-full flex-1">{children}</main>
		</div>
	);
}
