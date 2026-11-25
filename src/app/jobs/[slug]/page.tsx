import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { jobs, site } from "@/content/site";

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);
  if (!job) return {};
  return { title: job.title, description: job.summary, alternates: { canonical: `/jobs/${job.slug}/` } };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();

  const subject = encodeURIComponent(`Application: ${job.title}`);
  return (
    <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1fr_300px] md:gap-16 md:py-24">
      <div>
        <Link href="/jobs/" className="text-[15px] text-ink-2 underline underline-offset-4 hover:text-ink">
          All jobs
        </Link>
        <h1 className="mt-6 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[52px]">{job.title}</h1>
        <p className="mt-5 max-w-2xl text-[19px] leading-[1.55] text-ink-2">{job.summary}</p>

        <h2 className="mt-12 text-[22px] font-medium">What you'll do</h2>
        <ul className="mt-4 grid gap-3">
          {job.youll.map((line) => (
            <li key={line} className="grid grid-cols-[20px_1fr] text-[17px] leading-[1.6] text-ink-2">
              <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 rounded-full bg-kelp" />
              {line}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-[22px] font-medium">You might be a fit if you have</h2>
        <ul className="mt-4 grid gap-3">
          {job.youHave.map((line) => (
            <li key={line} className="grid grid-cols-[20px_1fr] text-[17px] leading-[1.6] text-ink-2">
              <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 rounded-full bg-kelp" />
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-[16px] leading-[1.6] text-ink-2">
          Missing one of these? Apply anyway and tell us what you'd bring instead.
        </p>
      </div>

      <aside className="h-fit rounded-2xl border border-line bg-card p-6 md:sticky md:top-24">
        <dl className="grid gap-4 text-[15px]">
          <div>
            <dt className="text-[13px] text-ink-3">Team</dt>
            <dd className="mt-1">{job.team}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-3">Location</dt>
            <dd className="mt-1">{job.location}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-3">Type</dt>
            <dd className="mt-1">{job.type}</dd>
          </div>
        </dl>
        <a
          href={`mailto:${site.email}?subject=${subject}`}
          className="mt-6 flex h-12 items-center justify-center rounded-lg bg-accent px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
        >
          Apply by email
        </a>
        <p className="mt-3 text-[13px] leading-5 text-ink-3">Send a CV or a few lines about your work. We reply to everyone.</p>
      </aside>
    </article>
  );
}
