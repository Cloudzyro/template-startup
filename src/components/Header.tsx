"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Tidewell home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-[15px] text-ink-2 transition-colors duration-150 hover:bg-raised hover:text-ink">
              {item.label}
            </Link>
          ))}
          <Link href="/#contact" className="ml-3 rounded-lg bg-ink px-4 py-2 text-[15px] font-medium text-card transition-colors duration-150 hover:bg-black">
            Contact
          </Link>
        </nav>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-lg border border-line bg-card px-3 text-[15px] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-5 pb-4 md:hidden">
          {[...site.nav, { label: "Contact", href: "/#contact" }].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-[16px]">
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
