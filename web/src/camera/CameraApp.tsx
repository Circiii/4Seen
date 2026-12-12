import { useEffect, useRef, useState } from "react"
import { DeviceRotateIcon } from "@phosphor-icons/react"
import { Wordmark } from "@/components/wordmark"

/** Telefonul ca și cameră: trimite cadre JPEG pe WebSocket la laptop, prin Wi-Fi, ~15 pe secundă. */

const FPS = 15
const WIDTH = 720 // detectorul lucrează oricum la 640 px; cadre mai mici = mai puține întârzieri pe Wi-Fi
const MAX_BUFFER = 200_000 // dacă rețeaua nu ține pasul, sărim cadre în loc să adunăm întârziere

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

function camId() {
  const k = "4seen-cam-id"
  let id = localStorage.getItem(k)
  if (!id) {
    id = `tel${Math.floor(10 + Math.random() * 90)}`
    localStorage.setItem(k, id)
  }
  return id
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
  const [id] = useState(camId)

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
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 }, aspectRatio: { ideal: 16 / 9 } },
        audio: false,
      })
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
    let busy = false
    let frames = 0
    let refused = ""
    let lock: { release: () => Promise<void> } | null = null
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } }
    nav.wakeLock
      ?.request("screen")
      .then((l) => (lock = l))
      .catch(() => {})

    const vertical = matchMedia("(orientation: portrait)")
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")!

    const open = () => {
      const proto = location.protocol === "https:" ? "wss" : "ws"
      ws = new WebSocket(`${proto}://${location.host}/ws/cam/${id}?zone=${encodeURIComponent(zone)}&label=Telefon${area ? `&area=${encodeURIComponent(area)}` : ""}`)
      ws.binaryType = "arraybuffer"
      ws.onopen = () => setConnected(true)
      ws.onmessage = (m) => {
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
      ws.onclose = (e) => {
        setConnected(false)
        // 4000 = serverul nu mai vrea această cameră (refuzată, ștearsă sau deschisă pe alt telefon)
        if (e.code === 4000) {
          stopRef.current()
          stopRef.current = () => {}
          setError(
            refused ||
              (e.reason === "camera ștearsă"
                ? "Camera a fost scoasă din centrul de comandă."
                : e.reason === "conexiune nouă"
                  ? "Camera s-a deschis pe alt telefon sau în alt tab."
                  : "Centrul de comandă a refuzat camera.")
          )
          setPhase("error")
          return
        }
        if (alive) setTimeout(open, 1000)
      }
    }
    open()

    const tick = setInterval(() => {
      if (!ws || ws.readyState !== WebSocket.OPEN || busy || ws.bufferedAmount > MAX_BUFFER) return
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
          busy = false
          if (b && ws && ws.readyState === WebSocket.OPEN) {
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

    stopRef.current = () => {
      alive = false
      clearInterval(tick)
      clearInterval(rate)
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
    }
  }

  function stop() {
    stopRef.current()
    stopRef.current = () => {}
    setPhase("start")
  }

  const zoneName = zones[zone] || zone
  const n = stats ? stats.count || stats.persons : null

  return (
    <div className="team-app relative h-dvh overflow-hidden bg-bp-bg text-ink">
      <video ref={videoRef} playsInline muted className={`absolute inset-0 size-full object-cover ${phase === "live" ? "" : "hidden"}`} />

      {phase !== "live" && (
        <main className="flex h-full flex-col overflow-y-auto px-[max(20px,env(safe-area-inset-left))] pt-[max(20px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))]">
          <Wordmark />
          <div className="mt-auto">
            <h1 className="team-title text-[56px] leading-[0.9] landscape:text-[40px]">Camera pentru 4seen</h1>
            <p className="mt-3 text-[15px] leading-snug text-ink-2">
              Telefonul trimite imaginea la centrul de comandă. Acolo apar oamenii din cadru, densitatea, sensul de mers și alertele.
            </p>
            <label className="mt-6 block text-[13px] text-ink-3" htmlFor="zone">
              Ce filmează telefonul
            </label>
            <select
              id="zone"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="mt-1.5 h-12 w-full rounded-[10px] border border-edge-2 bg-s2 px-3 text-[16px]"
            >
              {Object.keys(zones).length === 0 && <option value={zone}>{zone}</option>}
              {Object.entries(zones).map(([k, name]) => (
                <option key={k} value={k}>
                  {name}
                </option>
              ))}
            </select>
            {phase === "error" && <p className="mt-4 text-[14px] leading-snug text-crit">{error}</p>}
            <p className="mt-4 flex items-start gap-2 text-[14px] leading-snug text-ink-2">
              <DeviceRotateIcon className="mt-0.5 size-4 shrink-0 text-go" aria-hidden />
              Țineți telefonul orizontal, nemișcat și cât mai sus, cu mulțimea în cadru. Merge și cu rotirea ecranului blocată.
            </p>
            <button onClick={start} className="mt-4 h-16 w-full rounded-[12px] bg-go text-[18px] font-bold text-black active:bg-go/80">
              Pornește camera
            </button>
          </div>
        </main>
      )}

      {phase === "live" && (
        <>
          {/* orizontal: etichete mici în colțuri, ca imaginea să rămână cât mai mare */}
          <div className="absolute top-[max(10px,env(safe-area-inset-top))] left-[max(12px,env(safe-area-inset-left))] flex items-center gap-2 rounded-[8px] bg-black/70 px-3 py-1.5 text-[13px]">
            <span className={`size-2 rounded-[2px] ${connected ? "bg-crit" : "bg-warn"}`} />
            <span className="font-semibold">{connected ? "Live" : "Se conectează…"}</span>
            <span className="text-ink-2">
              {id.toUpperCase()} · {zoneName}
            </span>
          </div>
          <div className="absolute bottom-[max(10px,env(safe-area-inset-bottom))] left-[max(12px,env(safe-area-inset-left))] flex items-end gap-3 rounded-[8px] bg-black/70 px-3 py-2">
            <div>
              <div className="text-[11px] text-ink-3">Oameni în cadru</div>
              <div className="team-title text-[36px] leading-none">{n ?? "—"}</div>
            </div>
            <div className="pb-0.5 text-[11px] leading-snug text-ink-3">
              Trimite {sent} cadre/s
              <br />
              Analizează {stats ? stats.fps.toFixed(1) : "—"} cadre/s
            </div>
          </div>
          <button
            onClick={stop}
            className="absolute right-[max(12px,env(safe-area-inset-right))] bottom-[max(10px,env(safe-area-inset-bottom))] h-11 rounded-[10px] border border-edge-2 bg-black/70 px-5 text-[15px] font-semibold active:bg-s2"
          >
            Oprește
          </button>

          {!force && (tilt === "unknown" ? portrait : tilt === "portrait") && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/85 px-8 text-center">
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
                    className="h-11 rounded-[10px] border border-edge-2 bg-black/70 px-5 text-[15px] font-semibold active:bg-s2"
                  >
                    Trimite vertical
                  </button>
                </>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}
