export function BrandMark() {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 whitespace-nowrap text-2xl font-bold tracking-[-0.05em] text-[var(--ink)]"
      aria-label="All in One"
    >
      <span
        aria-hidden="true"
        className="flex h-[34px] items-end gap-[3px] rounded-[9px] bg-[var(--blue-ink)] p-2"
      >
        <span className="h-[10px] w-1 rounded-[2px] bg-white" />
        <span className="h-[15px] w-1 rounded-[2px] bg-white" />
        <span className="h-[19px] w-1 rounded-[2px] bg-white" />
      </span>
      All in One
    </a>
  )
}
