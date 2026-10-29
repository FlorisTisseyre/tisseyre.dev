// English route; its twin src/app/(fr)/fr/work/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { WorkPage, workMetadata } from "@/views/lists";

export const metadata = workMetadata("en");

export default function Page() {
  return <WorkPage lang="en" />;
}
