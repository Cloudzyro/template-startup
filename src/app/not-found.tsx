import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 sm:px-8">
      <h1 className="text-[40px] font-medium leading-tight tracking-[-0.02em]">This page washed out</h1>
      <p className="mt-4 text-[18px] text-ink-2">The address may be old or mistyped.</p>
      <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-lg bg-accent px-5 font-medium text-white hover:bg-accent-hover">
        Back to the home page
      </Link>
    </section>
  );
}
