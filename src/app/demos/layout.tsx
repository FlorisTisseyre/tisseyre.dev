import { DemoBar } from "@/components/DemoBar";
import { listCases } from "@/lib/cases";

// Every demo sits under a 44px bar and fills calc(100dvh - 44px) below it.
export default async function DemosLayout({ children }: LayoutProps<"/demos">) {
  const cases = await listCases();
  return (
    <>
      <DemoBar caseSlugs={cases.map((c) => c.slug)} />
      <div className="demo-stage">{children}</div>
    </>
  );
}
