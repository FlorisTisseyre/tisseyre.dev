// English route; its twin src/app/(fr)/fr/demos/jarvis/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { JarvisDemoPage } from "@/demos/jarvis/Page";
import { demoMetadata } from "@/views/demos";

export const metadata = demoMetadata("jarvis", "en");

export default function Page() {
  return <JarvisDemoPage lang="en" />;
}
