import { useEffect, useRef, useState } from "react"
import { DeviceRotateIcon } from "@phosphor-icons/react"
import { ChevronDown, CircleAlert, SwitchCamera } from "lucide-react"
import { Wordmark } from "@/components/wordmark"

/** Telefonul ca și cameră: trimite cadre JPEG la laptop, prin Wi-Fi, ~15 pe secundă (WebSocket sau, pe iPhone, HTTPS). */

/** prin rețeaua locală 15 cadre/s; prin internet (tunel) 10, ca Wi-Fi-ul sălii să nu se sufoce cu mai multe telefoane */
const LOCAL = /^(localhost|127\.0\.0\.1|\d+\.\d+\.\d+\.\d+)$/.test(location.hostname)
const FPS = LOCAL ? 15 : 10
const WIDTH = 720 // detectorul lucrează oricum la 640 px; cadre mai mici = mai puține întârzieri pe Wi-Fi
const MAX_BUFFER = 200_000 // dacă rețeaua nu ține pasul, sărim cadre în loc să adunăm întârziere
type Facing = "environment" | "user"
const constraints = (f: Facing): MediaStreamConstraints => ({
  video: { facingMode: { ideal: f }, width: { ideal: 1280 }, height: { ideal: 720 }, aspectRatio: { ideal: 16 / 9 } },
  audio: false,
})

type Phase = "start" | "live" | "error"
/** cum stă telefonul fizic, după senzorul de orientare: vertical, rotit spre stânga (ccw) sau spre dreapta (cw) */
type Tilt = "unknown" | "portrait" | "ccw" | "cw"

/**
 * Direcția „sus” în coordonatele ecranului, din unghiurile beta/gamma (convenția ZXY din standard).
 * Merge și când rotirea ecranului e blocată: atunci pagina rămâne verticală, dar senzorul vede că telefonul e culcat.
 */
function tiltFrom(beta: number, gamma: number, prev: Tilt): Tilt {
  const b = (beta * Math.PI) / 180
  const g = (gamma * Math.PI) / 180
  const ux = -Math.sin(g) * Math.cos(b) // > 0: marginea dreaptă a ecranului e sus, telefonul e rotit spre stânga
  const uy = Math.sin(b) // > 0: partea de sus a telefonului e sus
  const ax = Math.abs(ux)
  const ay = Math.abs(uy)
  if (ax < 0.45 && ay < 0.45) return prev === "unknown" ? "portrait" : prev // aproape orizontal pe masă: păstrăm starea
  const side: Tilt = ux > 0 ? "ccw" : "cw"
  if (prev === "ccw" || prev === "cw") return ay > ax + 0.2 ? "portrait" : side
  return ax > ay + 0.2 ? side : "portrait"
}
interface Stats {
  persons: number
  count: number
  fps: number
  status: string
}

/** id scurt, ușor de citit pe hartă („TEL65”); dacă îl are deja alt telefon, serverul cere altul */
function newCamId() {
  const id = `tel${Math.floor(10 + Math.random() * 90)}`
  localStorage.setItem("4seen-cam-id", id)
  return id
}
const camId = () => localStorage.getItem("4seen-cam-id") || newCamId()

/** cheia telefonului: așa știe serverul că un id e al lui și nu al altui telefon */
function devKey() {
  const k = "4seen-dev"
  let v = localStorage.getItem(k)
  if (!v) {
    v = Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => b.toString(36).padStart(2, "0")).join("")
    localStorage.setItem(k, v)
  }
  return v
}

export function CameraApp() {
  const params = new URLSearchParams(location.search)
  const [zone, setZone] = useState(params.get("zone") || "main")
  // cât teren cuprinde cadrul (m²), ales în centrul de comandă: din asta se calculează densitatea
  const area = params.get("area") || ""
  const [zones, setZones] = useState<Record<string, string>>({})
  const [phase, setPhase] = useState<Phase>("start")
  const [error, setError] = useState("")
  const [stats, setStats] = useState<Stats | null>(null)
  const [sent, setSent] = useState(0)
  const [connected, setConnected] = useState(false)
  // doar orizontal: cadru mai larg, se văd mai mulți oameni, la fel ca o cameră de supraveghere
  const [portrait, setPortrait] = useState(() => matchMedia("(orientation: portrait)").matches)
  const [tilt, setTiltState] = useState<Tilt>("unknown")
  const tiltRef = useRef<Tilt>("unknown")
  // fără senzor (permisiune refuzată) și cu rotirea blocată, utilizatorul poate trimite și vertical
  const [force, setForce] = useState(false)
  const forceRef = useRef(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const stopRef = useRef<() => void>(() => {})
  const [id, setId] = useState(camId)
  const idRef = useRef(id)
  const [dev] = useState(devKey)
  const [transport, setTransport] = useState<"ws" | "http">("ws")
  // camera din spate filmează mulțimea; cea din față rămâne la îndemână pentru test
  const [facing, setFacing] = useState<Facing>("environment")
  const facingRef = useRef<Facing>("environment")
  const flipRef = useRef<(f: Facing) => Promise<boolean>>(async () => false)
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    fetch("/api/init")
      .then((r) => r.json())
      .then((d) => setZones(Object.fromEntries(Object.entries(d.graph.zones as Record<string, { name: string }>).map(([k, z]) => [k, z.name]))))
      .catch(() => {})
    const mq = matchMedia("(orientation: portrait)")
    const on = () => setPortrait(mq.matches)
    mq.addEventListener("change", on)
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return // laptop sau senzor lipsă
      const t = tiltFrom(e.beta, e.gamma, tiltRef.current)
      if (t !== tiltRef.current) {
        tiltRef.current = t
        setTiltState(t)
      }
    }
    window.addEventListener("deviceorientation", onTilt)
    return () => {
      mq.removeEventListener("change", on)
      window.removeEventListener("deviceorientation", onTilt)
      stopRef.current()
    }
  }, [])

  async function start() {
    // iPhone: senzorul de orientare cere permisiune, și doar dintr-o apăsare; o cerem înainte de orice await
    const DOE = (typeof DeviceOrientationEvent !== "undefined" ? DeviceOrientationEvent : undefined) as
      | { requestPermission?: () => Promise<string> }
      | undefined
    DOE?.requestPermission?.().catch(() => {})
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setError("Camera merge doar pe o pagină https. Deschideți linkul https:// din aplicație (codul QR din „Adaugă cameră”).")
      setPhase("error")
      return
    }
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints(facingRef.current))
    } catch {
      setError("Telefonul nu a dat acces la cameră. Permiteți camera pentru această pagină și încercați din nou.")
      setPhase("error")
      return
    }
    // Android: ecran complet și blocat pe orizontal; iPhone nu permite blocarea, acolo rămâne mesajul de rotire
    // nu așteptăm la nesfârșit: unele browsere lasă cererile astea fără răspuns, iar camera trebuie să pornească oricum
    try {
      const fs = document.documentElement.requestFullscreen?.({ navigationUI: "hide" })
      if (fs) await Promise.race([fs.catch(() => {}), new Promise((r) => setTimeout(r, 1200))])
      ;(screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.("landscape").catch(() => {})
    } catch {
      // nesuportat: nu e o problemă
    }
    const video = videoRef.current!
    video.srcObject = stream
    await video.play().catch(() => {})
    setPhase("live")

    let alive = true
    let ws: WebSocket | null = null
    // „ws” întâi; dacă nu se deschide de două ori la rând (iPhone: Safari nu acceptă wss către certificatul
    // propriu al laptopului, chiar dacă pagina a fost acceptată), trimitem cadrele prin cereri HTTPS obișnuite
    let mode: "ws" | "http" = "ws"
    let wsFails = 0
    let busy = false
    let frames = 0
    let refused = ""
    let lock: { release: () => Promise<void> } | null = null
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } }
    const keepAwake = () =>
      nav.wakeLock
        ?.request("screen")
        .then((l) => (lock = l))
        .catch(() => {})
    keepAwake()

    const vertical = matchMedia("(orientation: portrait)")
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")!
    const query = () =>
      `zone=${encodeURIComponent(zone)}&label=Telefon&dev=${dev}${area ? `&area=${encodeURIComponent(area)}` : ""}`

    const fail = (msg: string) => {
      stopRef.current()
      stopRef.current = () => {}
      setError(msg)
      setPhase("error")
    }
    // id ocupat de alt telefon: ne alegem altul și continuăm
    const renew = () => {
      idRef.current = newCamId()
      setId(idRef.current)
    }

    const open = () => {
      if (!alive || mode !== "ws") return
      const proto = location.protocol === "https:" ? "wss" : "ws"
      let opened = false
      const sock = new WebSocket(`${proto}://${location.host}/ws/cam/${idRef.current}?${query()}`)
      ws = sock
      sock.binaryType = "arraybuffer"
      const guard = setTimeout(() => {
        if (!opened) sock.close()
      }, 5000)
      sock.onopen = () => {
        opened = true
        wsFails = 0
        clearTimeout(guard)
        setConnected(true)
        setTransport("ws")
      }
      sock.onmessage = (m) => {
        if (typeof m.data === "string") {
          try {
            const j = JSON.parse(m.data)
            if (j.error) refused = j.error
            else setStats(j)
          } catch {
            // mesaj necunoscut
          }
        }
      }
      sock.onclose = (e) => {
        clearTimeout(guard)
        if (ws === sock) ws = null
        setConnected(false)
        if (!alive) return
        if (e.code === 4001) {
          renew()
          setTimeout(open, 200)
          return
        }
        // 4000 = serverul nu mai vrea această cameră (refuzată, ștearsă sau deschisă pe alt telefon)
        if (e.code === 4000) {
          fail(
            refused ||
              (e.reason === "camera ștearsă"
                ? "Camera a fost scoasă din centrul de comandă."
                : e.reason === "conexiune nouă"
                  ? "Camera s-a deschis pe alt telefon sau în alt tab."
                  : "Centrul de comandă a refuzat camera.")
          )
          return
        }
        if (!opened && ++wsFails >= 2) {
          mode = "http"
          setTransport("http")
          return
        }
        setTimeout(open, 1000)
      }
    }
    open()

    // HTTP: o singură cerere pe drum; dacă rețeaua e lentă, se trimit pur și simplu mai puține cadre
    const post = (b: Blob) =>
      // o cerere blocată de Wi-Fi nu ține pe loc toate cadrele următoare: renunțăm după 5 s
      fetch(`/api/phone/${idRef.current}/frame?${query()}`, {
        method: "POST",
        body: b,
        headers: { "Content-Type": "image/jpeg" },
        signal: AbortSignal.timeout?.(5000),
      })
        .then(async (r) => {
          const j = await r.json().catch(() => ({}))
          if (r.ok) {
            frames++
            setConnected(true)
            setStats(j)
          } else if (r.status === 409) renew()
          else if (r.status === 410) fail(j.error || "Centrul de comandă a refuzat camera.")
          else setConnected(false)
        })
        .catch(() => setConnected(false))
        .finally(() => {
          busy = false
        })

    const tick = setInterval(() => {
      if (busy) return
      if (mode === "ws" && (!ws || ws.readyState !== WebSocket.OPEN || ws.bufferedAmount > MAX_BUFFER)) return
      // senzorul are întâietate; fără el ne luăm după orientarea paginii
      const t = tiltRef.current
      const upright = t === "unknown" ? !vertical.matches : t !== "portrait"
      if (!upright && !forceRef.current) return // vertical: nu trimitem, așteptăm rotirea
      const vw = video.videoWidth
      const vh = video.videoHeight
      if (!vw || !vh) return
      const s = Math.min(1, WIDTH / Math.max(vw, vh))
      const w = Math.round(vw * s)
      const h = Math.round(vh * s)
      // rotirea ecranului blocată: telefonul e culcat, dar camera dă cadre verticale cu imaginea pe o parte; le îndreptăm
      const turn = (t === "ccw" || t === "cw") && vh > vw ? t : null
      canvas.width = turn ? h : w
      canvas.height = turn ? w : h
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      if (turn === "ccw") {
        ctx.translate(0, canvas.height)
        ctx.rotate(-Math.PI / 2)
      } else if (turn === "cw") {
        ctx.translate(canvas.width, 0)
        ctx.rotate(Math.PI / 2)
      }
      ctx.drawImage(video, 0, 0, w, h)
      busy = true
      canvas.toBlob(
        (b) => {
          if (!b || !alive) {
            busy = false
            return
          }
          if (mode === "http") {
            post(b)
            return
          }
          busy = false
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(b)
            frames++
          }
        },
        "image/jpeg",
        0.65
      )
    }, 1000 / FPS)
    const rate = setInterval(() => {
      setSent(frames)
      frames = 0
    }, 1000)

    // înapoi în pagină (ecran stins, alt app): ecranul se ține din nou aprins, iar camera oprită de sistem repornește
    const onVisible = async () => {
      if (document.visibilityState !== "visible" || !alive) return
      keepAwake()
      const track = stream.getVideoTracks()[0]
      if (track && track.readyState === "live") return
      try {
        stream = await navigator.mediaDevices.getUserMedia(constraints(facingRef.current))
        video.srcObject = stream
        await video.play().catch(() => {})
      } catch {
        // camera nu mai e disponibilă: rămâne ultima stare, utilizatorul poate apăsa „Oprește” și porni din nou
      }
    }
    document.addEventListener("visibilitychange", onVisible)

    // comutare față/spate fără să închidem conexiunea: doar sursa video se schimbă
    flipRef.current = async (f: Facing) => {
      if (!alive) return false
      try {
        const next = await navigator.mediaDevices.getUserMedia(constraints(f))
        stream.getTracks().forEach((t) => t.stop())
        stream = next
        video.srcObject = next
        await video.play().catch(() => {})
        return true
      } catch {
        return false
      }
    }

    stopRef.current = () => {
      alive = false
      clearInterval(tick)
      clearInterval(rate)
      document.removeEventListener("visibilitychange", onVisible)
      ws?.close()
      stream.getTracks().forEach((t) => t.stop())
      lock?.release().catch(() => {})
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
      try {
        screen.orientation?.unlock?.()
      } catch {
        // nesuportat
      }
      setConnected(false)
      setStats(null)
      flipRef.current = async () => false
    }
  }

  function pickFacing(f: Facing) {
    facingRef.current = f
    setFacing(f)
  }

  async function flip() {
    if (flipping) return
    const f: Facing = facingRef.current === "environment" ? "user" : "environment"
    setFlipping(true)
    if (await flipRef.current(f)) pickFacing(f)
    setFlipping(false)
  }

  function stop() {
    stopRef.current()
    stopRef.current = () => {}
    setPhase("start")
  }

  const zoneName = zones[zone] || zone
  const n = stats ? stats.count || stats.persons : null
  const needsTurn = !force && (tilt === "unknown" ? portrait : tilt === "portrait")
  const state = !connected ? "conn" : needsTurn ? "pause" : "live"

  return (
    <div className="team-app relative h-dvh overflow-hidden bg-bp-bg text-ink">
      <video
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 size-full object-cover ${phase === "live" ? "" : "hidden"} ${facing === "user" ? "-scale-x-100" : ""}`}
      />

      {phase !== "live" && (
        <main className="flex h-full flex-col gap-5 overflow-y-auto px-[max(20px,env(safe-area-inset-left))] pt-[max(16px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))]">
          <header className="flex h-11 shrink-0 items-center justify-between">
            <Wordmark />
            <span className="flex h-8 items-center gap-2 rounded-full border border-edge-2 bg-s1 px-3 text-[13px] font-semibold tnum">
              <span className="size-1.5 rounded-full bg-ink-3" />
              {id.toUpperCase()}
            </span>
          </header>

          <div className="flex w-full flex-1 flex-col justify-end gap-5 md:mx-auto md:max-w-[560px]">
            {/* vizorul: arată cum se ține telefonul, înainte să pornească ceva */}
            <figure
              className={`relative aspect-video w-full shrink-0 overflow-hidden rounded-[16px] border border-edge-2 bg-s1 landscape:hidden ${phase === "error" ? "hidden" : ""}`}
            >
              <div className="absolute inset-5 rounded-[6px] border border-dashed border-edge" />
              {[
                "top-3 left-3 border-t-2 border-l-2 rounded-tl-[10px]",
                "top-3 right-3 border-t-2 border-r-2 rounded-tr-[10px]",
                "bottom-3 left-3 border-b-2 border-l-2 rounded-bl-[10px]",
                "bottom-3 right-3 border-b-2 border-r-2 rounded-br-[10px]",
              ].map((c) => (
                <span key={c} className={`absolute size-5 border-go ${c}`} />
              ))}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                <DeviceRotateIcon className="size-9 text-go" aria-hidden />
                <span className="text-[13px] font-semibold text-ink-2">Orizontal, nemișcat, cât mai sus</span>
              </div>
              <figcaption className="absolute bottom-7 left-7 max-w-[60%] truncate text-[12px] font-semibold text-ink-3">{zoneName}</figcaption>
              {area && <span className="absolute right-7 bottom-7 text-[12px] font-semibold text-ink-3 tnum">{area} m²</span>}
            </figure>

            <div>
              <h1 className="team-title text-[52px] leading-[0.88] landscape:text-[40px]">Camera pentru 4seen</h1>
              <p className="mt-2.5 text-[15px] leading-snug text-ink-2">
                Telefonul trimite imaginea la centrul de comandă. Acolo apar oamenii din cadru, densitatea și alertele.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-[16px] border border-edge bg-s1 p-4">
              <div>
                <label className="block text-[13px] font-semibold text-ink-2" htmlFor="zone">
                  Ce filmează telefonul
                </label>
                <div className="relative mt-2">
                  <select
                    id="zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className="h-12 w-full appearance-none rounded-[12px] border border-edge-2 bg-s2 pr-11 pl-3.5 text-[16px] font-medium text-ink outline-none focus-visible:border-go"
                  >
                    {Object.keys(zones).length === 0 && <option value={zone}>{zone}</option>}
                    {Object.entries(zones).map(([k, name]) => (
                      <option key={k} value={k}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-ink-2" />
                </div>
              </div>
              <div>
                <span className="block text-[13px] font-semibold text-ink-2" id="facing">
                  Camera folosită
                </span>
                <div role="radiogroup" aria-labelledby="facing" className="mt-2 grid h-12 grid-cols-2 gap-1 rounded-[12px] border border-edge-2 bg-s2 p-1">
                  {(
                    [
                      ["environment", "Spate"],
                      ["user", "Față"],
                    ] as const
                  ).map(([f, label]) => (
                    <button
                      key={f}
                      role="radio"
                      aria-checked={facing === f}
                      onClick={() => pickFacing(f)}
                      className={`rounded-[9px] text-[15px] font-semibold transition-colors ${
                        facing === f ? "bg-ink text-bp-bg" : "text-ink-2 active:bg-s3"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {phase === "error" && (
              <p role="alert" className="flex items-start gap-2.5 rounded-[12px] border border-crit/40 bg-alert px-3.5 py-3 text-[14px] leading-snug text-ink">
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-crit" aria-hidden />
                {error}
              </p>
            )}

            <button
              onClick={start}
              className="h-14 w-full shrink-0 rounded-[12px] bg-go text-[18px] font-bold text-black transition-transform active:scale-[0.98]"
            >
              {phase === "error" ? "Încearcă din nou" : "Pornește camera"}
            </button>
          </div>
        </main>
      )}

      {phase === "live" && (
        <>
          {needsTurn && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/85 px-8 text-center">
              <DeviceRotateIcon className="size-14 text-go" aria-hidden />
              <h2 className="team-title text-[44px] leading-[0.9]">Întoarceți telefonul orizontal</h2>
              <p className="text-[15px] leading-snug text-ink-2">
                Imaginea pleacă doar pe orizontală: cadrul e mai larg și se văd mai mulți oameni. Până atunci nu se trimite nimic.
              </p>
              {tilt === "unknown" && (
                <>
                  <p className="text-[13px] leading-snug text-ink-3">
                    Dacă ecranul nu se rotește, deblocați rotirea din Centrul de control sau trimiteți imaginea verticală.
                  </p>
                  <button
                    onClick={() => {
                      forceRef.current = true
                      setForce(true)
                    }}
                    className="h-12 rounded-[12px] border border-edge-2 bg-s2 px-5 text-[15px] font-semibold active:bg-s3"
                  >
                    Trimite vertical
                  </button>
                </>
              )}
            </div>
          )}

          {/* comenzile stau deasupra mesajului de rotire, ca „Oprește” să meargă și pe vertical */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 px-[max(12px,env(safe-area-inset-left))] pt-[max(10px,env(safe-area-inset-top))]">
            <div className="flex h-10 min-w-0 items-center gap-2 rounded-full border border-edge bg-black/70 px-3.5 text-[13px] backdrop-blur-md">
              <span
                className={`size-2 shrink-0 rounded-full ${state === "live" ? "animate-pulse bg-crit" : state === "conn" ? "bg-warn" : "bg-ink-3"}`}
              />
              <span className="shrink-0 font-semibold">{state === "live" ? "Live" : state === "conn" ? "Se conectează…" : "Pauză"}</span>
              <span className="truncate text-ink-2">
                {id.toUpperCase()} · {zoneName}
                {transport === "http" ? " · HTTPS" : ""}
              </span>
            </div>
            <button
              onClick={flip}
              disabled={flipping}
              aria-label={facing === "environment" ? "Treci pe camera din față" : "Treci pe camera din spate"}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-edge-2 bg-black/70 backdrop-blur-md transition-transform active:scale-95 disabled:opacity-50"
            >
              <SwitchCamera className="size-5" />
            </button>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 px-[max(12px,env(safe-area-inset-left))] pb-[max(12px,env(safe-area-inset-bottom))]">
            <div className="flex items-end gap-3 rounded-[14px] border border-edge bg-black/70 px-3.5 py-2.5 backdrop-blur-md">
              <div>
                <div className="text-[11px] font-semibold whitespace-nowrap text-ink-3">Oameni în cadru</div>
                <div className="team-title text-[38px] leading-none tnum">{n ?? "—"}</div>
              </div>
              <div className="pb-1 text-[11px] leading-snug whitespace-nowrap text-ink-2">
                Trimite <span className="font-semibold text-ink tnum">{sent}</span> cadre/s
                <br />
                Analizează <span className="font-semibold text-ink tnum">{stats ? stats.fps.toFixed(1) : "—"}</span> cadre/s
              </div>
            </div>
            <button
              onClick={stop}
              className="flex h-12 shrink-0 items-center gap-2 rounded-[12px] border border-edge-2 bg-black/70 px-4 text-[15px] font-semibold backdrop-blur-md transition-transform active:scale-[0.97]"
            >
              <span className="size-3 rounded-[3px] bg-crit" aria-hidden />
              Oprește
            </button>
          </div>
        </>
      )}
    </div>
  )
}
