// French route; its twin src/app/(en)/demos/tanpi/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { TanpiDemoPage } from "@/demos/tanpi/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("tanpi", "fr");

export default function Page() {
  return <TanpiDemoPage lang="fr" />;
}
