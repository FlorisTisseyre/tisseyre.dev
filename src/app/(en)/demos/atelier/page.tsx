// English route; its twin src/app/(fr)/fr/demos/atelier/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { AtelierDemoPage } from "@/demos/atelier/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("atelier", "en");

export default function Page() {
  return <AtelierDemoPage lang="en" />;
}
