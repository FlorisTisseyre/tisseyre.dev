import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Shell>
      <section className="wrap pt-16 pb-32 md:pt-28">
        <p className="label">404</p>
        <h1 className="display mt-5 text-[clamp(48px,7vw,96px)]">
          No receipt <em className="text-ink-2">for this one.</em>
        </h1>
        <p className="lede mt-8 max-w-[40ch]">This page doesn&apos;t exist, or isn&apos;t public yet.</p>
        <p className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">
            Back to the start <ArrowRight className="arrow" />
          </Link>
          <Link href="/cv" className="btn">
            Read the CV
          </Link>
        </p>
      </section>
    </Shell>
  );
}
