// French route; its twin src/app/(en)/writing/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { WritingPage, writingMetadata } from "@/views/lists";

export const metadata = writingMetadata("fr");

export default function Page() {
  return <WritingPage lang="fr" />;
}
