// English route; its twin src/app/(fr)/fr/not-found.tsx is the same file in French (next.config.ts checks the two trees match).
import { NotFoundPage, notFoundMetadata } from "@/views/not-found";

export const metadata = notFoundMetadata("en");

export default function NotFound() {
  return <NotFoundPage lang="en" />;
}
