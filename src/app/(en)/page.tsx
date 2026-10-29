// English route; its twin src/app/(fr)/fr/page.tsx is the same file in French (next.config.ts checks the two trees match).
import { HomePage, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage lang="en" />;
}
