import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-sea text-sea-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <Logo light />
          <p className="mt-3 max-w-sm text-[14px] leading-6 text-sea-ink-2">Packaging made from kelp farmed off the coast of Cornwall.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-sea-ink-2">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-sea-ink">
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="hover:text-sea-ink">
            {site.email}
          </a>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-[13px] text-sea-ink-2 sm:px-8">
        &copy; 2026 {site.legalName}, {site.address}
      </p>
    </footer>
  );
}
