// French route; its twin src/app/(en)/page.tsx is the same file in English (next.config.ts checks the two trees match).
import { HomePage, homeMetadata } from "@/views/home";

export const metadata = homeMetadata("fr");

export default function Page() {
  return <HomePage lang="fr" />;
}
