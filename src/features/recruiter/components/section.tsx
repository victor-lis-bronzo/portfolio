/** Uma seção com título: a mesma largura e o mesmo respiro em toda a página. */
export function Section({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children: React.ReactNode;
}) {
	return (
		<section aria-labelledby={id} className="mx-auto max-w-3xl px-6 py-10">
			<h2 id={id} className="text-2xl font-semibold tracking-tight">
				{title}
			</h2>
			<div className="mt-4 space-y-4">{children}</div>
		</section>
	);
}

export const linkStyle =
	"font-medium text-foreground underline underline-offset-4 hover:no-underline";
