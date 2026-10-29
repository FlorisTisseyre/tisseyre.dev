// French route; its twin src/app/(en)/demos/jarvis/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { JarvisDemoPage } from "@/demos/jarvis/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("jarvis", "fr");

export default function Page() {
  return <JarvisDemoPage lang="fr" />;
}
