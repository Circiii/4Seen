/** 4seen: cifra în verde, restul în alb. Barlow Condensed, ca titlurile BP. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center font-display text-[26px] leading-none font-bold tracking-[-0.01em] ${className}`}>
      <span className="text-go">4</span>
      <span>seen</span>
    </span>
  )
}
