import { useEffect, useState } from "react"

/** secunda curentă (epoch), reîmprospătată periodic — pentru „acum 12 s” și numărători */
export function useNow(ms = 1000) {
  const [t, setT] = useState(() => Date.now() / 1000)
  useEffect(() => {
    const id = setInterval(() => setT(Date.now() / 1000), ms)
    return () => clearInterval(id)
  }, [ms])
  return t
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
