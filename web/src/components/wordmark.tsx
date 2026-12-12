/** 4seen: cifra în verde, restul în alb, cu fontul de titluri BP. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center font-display text-[30px] leading-none tracking-[0.01em] ${className}`}>
      <span className="text-go">4</span>
      <span>seen</span>
    </span>
  )
}
