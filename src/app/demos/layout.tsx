import { DemoBar } from "@/components/DemoBar";
import { publishedCases } from "@/lib/published";

// Every demo sits under a 44px bar and fills calc(100dvh - 44px) below it.
export default async function DemosLayout({ children }: LayoutProps<"/demos">) {
  const cases = await publishedCases();
  return (
    <>
      <DemoBar caseSlugs={cases.map((c) => c.slug)} />
      <div className="demo-stage">{children}</div>
    </>
  );
}
