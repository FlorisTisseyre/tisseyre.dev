// French route; its twin src/app/(en)/demos/atelier/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { AtelierDemoPage } from "@/demos/atelier/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("atelier", "fr");

export default function Page() {
  return <AtelierDemoPage lang="fr" />;
}
