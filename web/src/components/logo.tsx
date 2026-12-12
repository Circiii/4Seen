/**
 * Semnul 4seen: un cerc subțire cu o curbă și un punct. Curba e valul mării și, în același timp,
 * vârful mulțimii din grafic; punctul de deasupra e momentul prevăzut, înainte să vină vârful.
 * Împreună se citesc și ca un om cu brațele deschise. Desenat pe o grilă de 32, cu `currentColor`.
 */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="16" cy="16" r="14.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 21.5C11.5 21.5 12 13 16 13S20.5 21.5 25 21.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="16" cy="8.6" r="1.6" fill="currentColor" />
    </svg>
  )
}
