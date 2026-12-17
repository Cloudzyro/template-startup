import type { Metadata } from "next";
import Link from "next/link";
import { jobs } from "@/content/site";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Open roles at Tidewell: manufacturing, research and sales, mostly in Penryn, Cornwall.",
  alternates: { canonical: "/jobs/" },
};

export default function JobsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[52px]">Jobs at Tidewell</h1>
      <p className="mt-5 max-w-2xl text-[18px] leading-[1.6] text-ink-2">
        We're a small team making a new material from scratch, so everyone does a bit of everything. Salaries are listed in the interview, health cover starts on day one, and the kelp farms are a short boat ride away.
      </p>
      <ul className="mt-12 grid gap-4">
        {jobs.map((job) => (
          <li key={job.slug}>
            <Link
              href={`/jobs/${job.slug}/`}
              className="grid gap-3 rounded-2xl border border-line bg-card p-6 transition-colors duration-150 hover:border-ink/25 md:grid-cols-[1fr_auto] md:items-center md:gap-8"
            >
              <div>
                <h2 className="text-[22px] font-medium">{job.title}</h2>
                <p className="mt-2 max-w-2xl text-[16px] leading-[1.55] text-ink-2">{job.summary}</p>
              </div>
              <dl className="grid gap-1 text-[14px] text-ink-3 md:text-right">
                <div><dt className="sr-only">Team</dt><dd>{job.team}</dd></div>
                <div><dt className="sr-only">Location</dt><dd>{job.location}</dd></div>
                <div><dt className="sr-only">Type</dt><dd>{job.type}</dd></div>
              </dl>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
