// French route; its twin src/app/(en)/work/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { WorkPage, workMetadata } from "@/views/lists";

export const metadata = workMetadata("fr");

export default function Page() {
  return <WorkPage lang="fr" />;
}
