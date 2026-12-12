import { useEffect, useRef, useState } from "react"

/** secunda curentă (epoch), reîmprospătată periodic — pentru „acum 12 s” și numărători */
export function useNow(ms = 1000) {
  const [t, setT] = useState(() => Date.now() / 1000)
  useEffect(() => {
    const id = setInterval(() => setT(Date.now() / 1000), ms)
    return () => clearInterval(id)
  }, [ms])
  return t
}

/** valoarea afișată se schimbă cel mult o dată la `ms`: starea vine de 4 ori pe secundă, iar cifrele
 *  animate ar sta mereu în mișcare */
export function useSteady<T>(value: T, ms = 2000): T {
  const [shown, setShown] = useState(value)
  const latest = useRef(value)
  useEffect(() => {
    latest.current = value
  }, [value])
  useEffect(() => {
    const id = setInterval(() => setShown(latest.current), ms)
    return () => clearInterval(id)
  }, [ms])
  return shown
}

let ctx: AudioContext | null = null
/** sunet scurt la alertă nouă; browserul îl permite după prima interacțiune */
export function beep(times = 1, freq = 880) {
  try {
    ctx = ctx || new AudioContext()
    for (let k = 0; k < times; k++) {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.type = "sine"
      o.frequency.value = freq
      o.connect(g)
      g.connect(ctx.destination)
      const t0 = ctx.currentTime + k * 0.32
      g.gain.setValueAtTime(0.12, t0)
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28)
      o.start(t0)
      o.stop(t0 + 0.3)
    }
  } catch {
    /* fără sunet */
  }
}
