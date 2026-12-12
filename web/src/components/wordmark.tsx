import { LogoMark } from "./logo"

/** semnul și numele 4seen, pentru paginile telefonului */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[22px] leading-none font-medium tracking-[-0.01em] text-ink ${className}`}>
      <LogoMark className="size-8" />
      4seen
    </span>
  )
}
