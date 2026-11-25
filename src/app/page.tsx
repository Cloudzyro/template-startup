import Link from "next/link";
import { contact, hero, investors, jobs, problem, product, site, team, traction } from "@/content/site";
import { KelpScene } from "@/components/KelpScene";
import { ContactForm } from "@/components/ContactForm";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

const sectionTitle = "text-[32px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[40px]";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 md:min-h-[calc(100svh-64px)] md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:py-12">
        <div>
          <h1 className="text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-[56px] text-balance">{hero.headline}</h1>
          <p className="mt-6 max-w-xl text-[19px] leading-[1.55] text-ink-2">{hero.lede}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={hero.primary.href}
              className="inline-flex h-12 items-center rounded-lg bg-accent px-5 text-[16px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98]"
            >
              {hero.primary.label}
            </Link>
            <Link
              href={hero.secondary.href}
              className="inline-flex h-12 items-center rounded-lg border border-line bg-card px-5 text-[16px] font-medium text-ink transition-colors duration-150 hover:bg-raised"
            >
              {hero.secondary.label}
            </Link>
          </div>
          <p className="mt-6 max-w-md text-[14px] leading-6 text-ink-3">{hero.note}</p>
        </div>
        <div className="mx-auto w-full max-w-[520px]">
          <KelpScene />
        </div>
      </section>

      <div className="tide" aria-hidden="true" />

      {/* Problem */}
      <section id="problem" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <h2 className={sectionTitle}>{problem.title}</h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-ink-2">{problem.lede}</p>
          </div>
          <ol className="grid gap-0">
            {problem.points.map((point, i) => (
              <li key={point.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-line py-6 first:border-t-0 first:pt-0">
                <span className="font-mono text-[13px] text-ink-3 tabular-nums">0{i + 1}</span>
                <div>
                  <h3 className="text-[19px] font-medium leading-snug">{point.title}</h3>
                  <p className="mt-2 text-[16px] leading-[1.6] text-ink-2">{point.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Product */}
      <section id="product" className="bg-sea text-sea-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="max-w-2xl">
            <h2 className={sectionTitle}>{product.title}</h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-sea-ink-2">{product.lede}</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {product.items.map((item) => (
              <article key={item.name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-[20px] font-medium">{item.name}</h3>
                <p className="mt-1 text-[15px] text-sea-ink-2">{item.use}</p>
                <dl className="mt-6 grid gap-0 text-[14px]">
                  {item.specs.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-t border-white/10 py-3">
                      <dt className="text-sea-ink-2">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <h3 className="mt-20 text-[20px] font-medium">From the farm line to the shelf</h3>
          <ol className="mt-6 grid gap-8 md:grid-cols-3">
            {product.process.map((p, i) => (
              <li key={p.step} className="border-t border-white/20 pt-5">
                <p className="font-mono text-[13px] text-sea-ink-2">Step {i + 1}</p>
                <h4 className="mt-2 text-[18px] font-medium">{p.step}</h4>
                <p className="mt-2 text-[15px] leading-[1.6] text-sea-ink-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Traction */}
      <section id="traction" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className={sectionTitle}>{traction.title}</h2>
          <p className="text-[14px] text-ink-3">{traction.note}</p>
        </div>
        <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {traction.stats.map((s) => (
            <div key={s.label} className="border-t-2 border-ink pt-5">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-mono text-[40px] leading-none tracking-[-0.02em] tabular-nums sm:text-[48px]">{s.value}</span>
                <span className="mt-4 block text-[16px] leading-[1.55] text-ink-2">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <figure className="mt-16 max-w-3xl border-l-2 border-kelp pl-6">
          <blockquote className="text-[22px] leading-[1.45] sm:text-[26px]">{traction.quote.text}</blockquote>
          <figcaption className="mt-4 text-[14px] text-ink-3">{traction.quote.who}</figcaption>
        </figure>
      </section>

      <div className="tide" aria-hidden="true" />

      {/* Team and investors */}
      <section id="team" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className={sectionTitle}>{team.title}</h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-ink-2">{team.lede}</p>
          </div>
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {team.people.map((person) => (
              <li key={person.name} className="flex gap-4">
                <span aria-hidden="true" className="grid h-12 w-12 flex-none place-items-center rounded-full bg-raised font-mono text-[13px] text-ink-2">
                  {initials(person.name)}
                </span>
                <div>
                  <h3 className="text-[17px] font-medium">{person.name}</h3>
                  <p className="text-[14px] text-ink-3">{person.role}</p>
                  <p className="mt-2 text-[15px] leading-[1.55] text-ink-2">{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-20 rounded-2xl border border-line bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[20px] font-medium">{investors.title}</h2>
            <p className="text-[14px] text-ink-3">{investors.note}</p>
          </div>
          <ul className="mt-6 grid gap-3 text-[16px] text-ink-2 sm:grid-cols-2 lg:grid-cols-4">
            {investors.names.map((name) => (
              <li key={name} className="border-t border-line pt-3">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Jobs */}
      <section id="jobs" className="bg-raised/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className={sectionTitle}>Jobs</h2>
              <p className="mt-4 text-[18px] text-ink-2">{jobs.length} open roles. All in or near Portland unless it says otherwise.</p>
            </div>
            <Link href="/jobs/" className="text-[15px] font-medium text-accent underline underline-offset-4 hover:text-accent-hover">
              All jobs
            </Link>
          </div>
          <ul className="mt-10 border-t border-line">
            {jobs.map((job) => (
              <li key={job.slug} className="border-b border-line">
                <Link href={`/jobs/${job.slug}/`} className="grid gap-1 py-5 transition-colors duration-150 hover:bg-paper/60 sm:grid-cols-[1.2fr_1fr_1fr] sm:items-center sm:gap-6 sm:px-3">
                  <span className="text-[18px] font-medium">{job.title}</span>
                  <span className="text-[15px] text-ink-2">{job.team}</span>
                  <span className="text-[15px] text-ink-3 sm:text-right">{job.location}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className={sectionTitle}>{contact.title}</h2>
            <p className="mt-4 text-[18px] leading-[1.6] text-ink-2">{contact.lede}</p>
            <p className="mt-6 text-[15px] leading-6 text-ink-2">
              <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
                {site.email}
              </a>
              <br />
              {site.address}
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
