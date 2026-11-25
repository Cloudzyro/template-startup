export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[18px] font-semibold leading-none ${light ? "text-sea-ink" : "text-ink"}`}>
      <svg viewBox="0 0 20 24" aria-hidden="true" className="h-5 w-4 fill-kelp">
        <path d="M8 0c-3 5 3 8 0 13s2 7 0 11h3c2-4-3-7 0-11s-3-8 0-13z" />
      </svg>
      Tidewell
    </span>
  );
}
