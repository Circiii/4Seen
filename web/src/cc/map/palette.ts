// Culorile hărții vin din tokenurile CSS (index.css). MapLibre nu înțelege var(--…), așa că le citim o dată
// și le transformăm în rgb printr-un pixel de canvas (merge pentru orice format: hex, rgb, oklch, color-mix).
export type RGB = [number, number, number]

const TOKENS = {
  bg: "--bp-bg",
  s1: "--bp-s1",
  s2: "--bp-s2",
  s3: "--bp-s3",
  ink: "--bp-ink",
  go: "--bp-green",
  warn: "--bp-gold",
  crit: "--bp-red",
  next: "--bp-magenta", // teal-ul prognozei (numele tokenului e vechi)
} as const

export type Palette = Record<keyof typeof TOKENS, RGB> & { sea: RGB; land: RGB }

let cache: Palette | null = null

function read(name: string, ctx: CanvasRenderingContext2D | null): RGB {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  if (!ctx || !v) return [128, 128, 128]
  ctx.clearRect(0, 0, 1, 1)
  ctx.fillStyle = "#808080"
  ctx.fillStyle = v
  ctx.fillRect(0, 0, 1, 1)
  const d = ctx.getImageData(0, 0, 1, 1).data
  return [d[0], d[1], d[2]]
}

export const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => Math.round(a[i] * (1 - t) + b[i] * t)) as RGB

export function palette(): Palette {
  if (cache) return cache
  const c = document.createElement("canvas")
  c.width = c.height = 1
  const ctx = c.getContext("2d", { willReadFrequently: true })
  const p = Object.fromEntries(Object.entries(TOKENS).map(([k, v]) => [k, read(v, ctx)])) as Record<keyof typeof TOKENS, RGB>
  // marea și uscatul pentru fundalul fără imagini: uscat gri-verzui închis, marea negru-albăstrui
  cache = { ...p, land: mix(p.bg, [30, 34, 30], 0.7), sea: mix(p.bg, [10, 20, 28], 0.8) }
  return cache
}

export const rgba = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
