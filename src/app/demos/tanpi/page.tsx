import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoCleared } from "@/lib/clearance";
import { TanpiDemo } from "./_demo/Demo";

export const metadata: Metadata = {
  title: "tanpi demo",
  description: "Try tanpi, an AI maths tutor for middle-school students: real exercises, a tutor that won't give the answer, a four-level grader, and the teacher's class view. AI outputs recorded from the real prompts.",
  openGraph: { images: ["/demos/tanpi/media/poster.png"] },
};

export default function TanpiDemoPage() {
  if (!demoCleared("tanpi")) notFound();
  return <TanpiDemo />;
}
