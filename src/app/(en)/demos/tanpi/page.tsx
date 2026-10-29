// English route; its twin src/app/(fr)/fr/demos/tanpi/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { TanpiDemoPage } from "@/demos/tanpi/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("tanpi", "en");

export default function Page() {
  return <TanpiDemoPage lang="en" />;
}
