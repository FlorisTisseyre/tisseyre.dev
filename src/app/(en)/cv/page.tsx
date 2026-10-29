// English route; its twin src/app/(fr)/fr/cv/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { CvPage, cvMetadata } from "@/views/cv";

export const metadata = cvMetadata("en");

export default function Page() {
  return <CvPage lang="en" />;
}
