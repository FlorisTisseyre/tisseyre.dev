// French route; its twin src/app/(en)/cv/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { CvPage, cvMetadata } from "@/views/cv";

export const metadata = cvMetadata("fr");

export default function Page() {
  return <CvPage lang="fr" />;
}
