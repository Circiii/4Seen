import { useEffect, useRef } from "react"

/**
 * Imaginea live. Serverul trimite pe /ws/view/{id} cel mai nou cadru (cu detecțiile urmărite peste) și așteaptă
 * confirmarea noastră: cel mult două cadre pe drum, deci nu se adună întârziere nici prin tunel.
 *
 * Toate imaginile aceleiași camere folosesc o singură conexiune (card, hartă, alertă): cadrul se decodează o dată
 * (createImageBitmap, în afara firului principal) și se desenează la următorul cadru al ecranului (rAF), doar pe
 * pânzele vizibile. Cardurile primesc varianta mică (640 px); vederea mare primește cadrul întreg. Cât timp vederea
 * mare e deschisă, cardurile din spate merg la 10 cadre/s. O cameră pe care n-o vede nimeni (în afara ecranului,
 * tab ascuns) nu mai primește cadre. Dacă serverul nu are /ws/view, cerem cadre de la /snap.
 */

type Sub = { canvas: HTMLCanvasElement; visible: boolean; size?: (w: number, h: number) => void }

type Stream = {
  key: string
  id: string
  big: boolean
  subs: Set<Sub>
  ws: WebSocket | null
  polling: boolean
  fails: number
  bmp: ImageBitmap | null
  dirty: boolean
  decoding: boolean
  next: Blob | null
  lastAck: number
  closeTimer: number
  retryTimer: number
}

const streams = new Map<string, Stream>()
const byCanvas = new WeakMap<Element, Sub>()
const SMALL_W = 640
const BACKGROUND_FPS = 10 // carduri în spatele vederii mari
const LINGER_MS = 1500 // nu închidem imediat: un card care iese și revine pe ecran nu reconectează

let raf = 0

function bigOpen() {
  for (const s of streams.values()) if (s.big && wanted(s)) return true
  return false
}

function wanted(s: Stream) {
  if (document.hidden) return false
  for (const sub of s.subs) if (sub.visible) return true
  return false
}

function paint() {
  raf = 0
  for (const s of streams.values()) {
    if (!s.dirty || !s.bmp) continue
    s.dirty = false
    for (const sub of s.subs) if (sub.visible) draw(sub, s.bmp)
  }
}

function draw(sub: Sub, bmp: ImageBitmap, own = true) {
  const c = sub.canvas
  if (c.width !== bmp.width || c.height !== bmp.height) {
    c.width = bmp.width
    c.height = bmp.height
    if (own) sub.size?.(bmp.width, bmp.height)
  }
  c.getContext("2d")?.drawImage(bmp, 0, 0)
}

/** prima imagine pe o pânză nouă: cadrul ei, sau, la vederea mare, ultimul cadru al cardului (nu negru) */
function first(s: Stream, sub: Sub) {
  if (!sub.visible) return
  if (s.bmp) draw(sub, s.bmp)
  else {
    const card = s.big ? streams.get(`${s.id}|small`)?.bmp : null
    if (card) draw(sub, card, false)
  }
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(paint)
}

async function decode(s: Stream, b: Blob) {
  if (s.decoding) {
    s.next = b // îl decodăm după cel curent; cele dintre ele se sar
    return
  }
  s.decoding = true
  try {
    const bmp = await createImageBitmap(b)
    if (s.subs.size === 0) bmp.close()
    else {
      s.bmp?.close()
      s.bmp = bmp
      s.dirty = true
      schedule()
    }
  } catch {
    // cadru stricat: îl ignorăm
  }
  s.decoding = false
  if (s.next) {
    const n = s.next
    s.next = null
    decode(s, n)
  }
}

function ack(s: Stream, sock: WebSocket) {
  // cardurile din spatele vederii mari: confirmăm mai rar, deci serverul trimite mai rar
  const gap = !s.big && bigOpen() ? 1000 / BACKGROUND_FPS : 0
  const wait = Math.max(0, s.lastAck + gap - performance.now())
  const send = () => {
    s.lastAck = performance.now()
    if (sock.readyState === WebSocket.OPEN) sock.send("ok")
  }
  if (wait > 1) setTimeout(send, wait)
  else send()
}

function open(s: Stream) {
  clearTimeout(s.retryTimer)
  const proto = location.protocol === "https:" ? "wss" : "ws"
  let got = false
  const sock = new WebSocket(`${proto}://${location.host}/ws/view/${s.id}?ack=2${s.big ? "" : `&w=${SMALL_W}`}`)
  s.ws = sock
  sock.binaryType = "blob"
  sock.onmessage = (m) => {
    got = true
    s.fails = 0
    ack(s, sock)
    if (m.data instanceof Blob) decode(s, m.data)
  }
  sock.onerror = () => {} // urmează onclose, unde reîncercăm
  sock.onclose = (e) => {
    if (s.ws !== sock) return // închis de noi
    s.ws = null
    if (!wanted(s)) return
    if (e.code === 4004) {
      retry(s, 2000) // camera încă nu are imagine sau a fost scoasă
      return
    }
    if (!got) s.fails++
    if (s.fails >= 3) poll(s) // server fără /ws/view
    else retry(s, 800)
  }
}

async function poll(s: Stream) {
  if (s.polling) return
  s.polling = true
  while (wanted(s)) {
    const t0 = performance.now()
    try {
      const r = await fetch(`/snap/${s.id}`, { cache: "no-store" })
      if (r.status === 200) await decode(s, await r.blob())
    } catch {
      // serverul repornește: încercăm din nou
    }
    await new Promise((res) => setTimeout(res, Math.max(20, 70 - (performance.now() - t0))))
  }
  s.polling = false
}

function close(s: Stream) {
  const ws = s.ws
  s.ws = null
  ws?.close()
}

/** Pornește sau oprește conexiunea camerei după cine o vede acum. */
function update(s: Stream) {
  if (wanted(s)) {
    clearTimeout(s.closeTimer)
    s.closeTimer = 0
    if (!s.ws && !s.polling && !s.retryTimer) open(s)
    return
  }
  if (s.closeTimer) return
  s.closeTimer = window.setTimeout(() => {
    s.closeTimer = 0
    if (wanted(s)) return
    close(s)
    clearTimeout(s.retryTimer)
    s.retryTimer = 0
    if (s.subs.size === 0) {
      s.bmp?.close()
      s.bmp = null
      streams.delete(s.key)
    }
  }, LINGER_MS)
}

function retry(s: Stream, ms: number) {
  s.retryTimer = window.setTimeout(() => {
    s.retryTimer = 0
    if (wanted(s) && !s.ws) open(s)
  }, ms)
}

const io =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver((entries) => {
        for (const e of entries) {
          const sub = byCanvas.get(e.target)
          if (!sub) continue
          sub.visible = e.isIntersecting
          for (const s of streams.values()) {
            if (!s.subs.has(sub)) continue
            first(s, sub) // imaginea apare imediat, nu la cadrul următor
            update(s)
          }
        }
      })

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    for (const s of streams.values()) update(s)
  })
}

function subscribe(id: string, big: boolean, sub: Sub) {
  const key = `${id}|${big ? "big" : "small"}`
  let s = streams.get(key)
  if (!s) {
    s = {
      key,
      id,
      big,
      subs: new Set(),
      ws: null,
      polling: false,
      fails: 0,
      bmp: null,
      dirty: false,
      decoding: false,
      next: null,
      lastAck: 0,
      closeTimer: 0,
      retryTimer: 0,
    }
    streams.set(key, s)
  }
  s.subs.add(sub)
  byCanvas.set(sub.canvas, sub)
  first(s, sub)
  io?.observe(sub.canvas)
  update(s)
  const stream = s
  return () => {
    io?.unobserve(sub.canvas)
    byCanvas.delete(sub.canvas)
    stream.subs.delete(sub)
    update(stream)
  }
}

export function LiveImg({
  id,
  alt,
  className,
  onSize,
  big = false,
}: {
  id: string
  alt: string
  className: string
  /** dimensiunea cadrului, la prima imagine și când se schimbă */
  onSize?: (w: number, h: number) => void
  /** vederea mare: cadrul întreg, la viteza plină */
  big?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sizeRef = useRef(onSize)
  useEffect(() => {
    sizeRef.current = onSize
  })
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    // fără IntersectionObserver o considerăm mereu vizibilă
    const sub: Sub = { canvas, visible: io === null, size: (w, h) => sizeRef.current?.(w, h) }
    return subscribe(id, big, sub)
  }, [id, big])
  return <canvas ref={ref} role="img" aria-label={alt} className={className} />
}
