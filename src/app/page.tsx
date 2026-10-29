import Link from "next/link";
import { listCases } from "@/lib/cases";

export default async function Home() {
  const cases = await listCases();
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Floris Tisseyre</h1>
      <p className="mt-2 text-lg text-accent">Software Craft Engineer</p>
      <p className="mt-8 text-lg text-muted">
        Engineering, augmented by AI, pushes boundaries to tackle tomorrow&apos;s
        challenges.
      </p>

      <section className="mt-16">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted">
          Case studies
        </h2>
        {cases.length === 0 ? (
          <p className="mt-4 text-muted">Coming soon.</p>
        ) : (
          <ul className="mt-4 space-y-6">
            {cases.map((c) => (
              <li key={c.slug}>
                <Link href={`/cases/${c.slug}`} className="group block">
                  <span className="font-medium group-hover:text-accent">
                    {c.title}
                  </span>
                  {c.draft && <span className="ml-2 text-xs text-muted">draft</span>}
                  <span className="mt-1 block text-muted">{c.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-24 text-sm text-muted">
        <a href="https://github.com/FlorisTisseyre" className="hover:text-accent">
          GitHub
        </a>
      </footer>
    </main>
  );
}
