// French route; its twin src/app/(en)/not-found.tsx is the same file in English (next.config.ts checks the two trees match).
import { NotFoundPage, notFoundMetadata } from "@/views/not-found";

export const metadata = notFoundMetadata("fr");

export default function NotFound() {
  return <NotFoundPage lang="fr" />;
}
