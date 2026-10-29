// English route; its twin src/app/(fr)/fr/writing/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { WritingPage, writingMetadata } from "@/views/lists";

export const metadata = writingMetadata("en");

export default function Page() {
  return <WritingPage lang="en" />;
}
