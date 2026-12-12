/**
 * Semnul 4seen: un cerc subțire cu cifra 4 desenată dintr-o linie. Bara lui 4 trece de tijă și
 * merge până la cerc, ca linia prognozei care ajunge la orizont: vedem ce urmează, înainte să se întâmple.
 * Desenat pe o grilă de 32, cu `currentColor`, ca să ia culoarea textului din jur.
 */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <circle cx="16" cy="16" r="14.25" strokeWidth="1.5" />
      <path d="M15.5 23.5V8.5L7 19H29.9" strokeWidth="1.75" />
    </svg>
  )
}
