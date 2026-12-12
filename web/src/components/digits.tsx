/** cifre de lățime egală pentru League Gothic: ceasul și ETA-ul nu tremură când se schimbă */
export function Digits({ s }: { s: string }) {
  return (
    <>
      {[...s].map((c, k) => (
        <span key={k} className={c === ":" ? "fd-digit colon" : /\d/.test(c) ? "fd-digit" : undefined}>
          {c}
        </span>
      ))}
    </>
  )
}
