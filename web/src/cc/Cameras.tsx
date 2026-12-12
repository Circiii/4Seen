import { useEffect, useRef, useState } from "react"
import { SlidersHorizontal, UsersRound } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { post, useStore } from "@/lib/store"
import { ago, TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import type { Incident, Pt } from "@/lib/types"

// ---------- așezarea imaginilor live în colțurile hărții (coordonate hartă) ----------
/** zona hărții: situl (0..716 × 0..426) plus benzi în jur pentru imaginile camerelor */
export const MAP_VIEWBOX = { x: -180, y: -210, w: 1080, h: 860 }
const SIZE = { normal: [260, 146], hot: [380, 214] } as const
type Slot = "tl" | "tr" | "bl" | "br"
const SLOTS: Slot[] = ["tl", "tr", "bl", "br"]
const L = MAP_VIEWBOX.x + 8
const R = MAP_VIEWBOX.x + MAP_VIEWBOX.w - 8
const T = MAP_VIEWBOX.y + 6
const B = MAP_VIEWBOX.y + MAP_VIEWBOX.h - 6

export interface FeedBox { x: number; y: number; w: number; h: number; end: Pt }

export function feedBox(slot: Slot, hot: boolean): FeedBox {
  const [w, h] = hot ? SIZE.hot : SIZE.normal
  const x = slot[1] === "l" ? L : R - w
  const y = slot[0] === "t" ? T : B - h
  return { x, y, w, h, end: [x + w / 2, slot[0] === "t" ? y + h : y] }
}

/** fiecare cameră primește un colț; alegem așezarea cu liniile cele mai scurte (fără încrucișări) */
export function assignSlots(mounts: Record<string, Pt>): Record<string, Slot> {
  const ids = Object.keys(mounts).slice(0, 4)
  let best: Slot[] = []
  let bestCost = Infinity
  const walk = (pick: Slot[]) => {
    if (pick.length === ids.length) {
      const cost = pick.reduce((c, s, k) => {
        const e = feedBox(s, false).end, m = mounts[ids[k]]
        return c + Math.hypot(e[0] - m[0], e[1] - m[1])
      }, 0)
      if (cost < bestCost) [bestCost, best] = [cost, pick]
      return
    }
    for (const s of SLOTS) if (!pick.includes(s)) walk([...pick, s])
  }
  walk([])
  return Object.fromEntries(ids.map((id, k) => [id, best[k]]))
}

// ---------- o imagine live ----------
export function CamFeed({ id, box, alert }: { id: string; box: { left: number; top: number; width: number; height: number }; alert?: Incident }) {
  const c = useStore((s) => s.cams[id])
  const zones = useStore((s) => s.graph!.zones)
  const setFocus = useStore((s) => s.setFocus)
  const setCamFocus = useStore((s) => s.setCamFocus)
  const open = useStore((s) => s.camFocus === id)
  const live = c?.status === "live"
  const crit = alert && TYPE_TONE[alert.type] === "crit"
  const n = c?.count || c?.persons

  return (
    <figure
      className={`group absolute overflow-hidden rounded-[10px] bg-s2 transition-[left,top,width,height,box-shadow] duration-500 ease-out-expo ${
        alert ? (crit ? "ring-2 ring-crit" : "ring-2 ring-warn") : open ? "ring-2 ring-ink" : "ring-1 ring-edge-2 hover:ring-ink/50"
      }`}
      style={box}
    >
      <LiveImg id={id} alt={`Camera ${id.toUpperCase()}, ${c ? zones[c.zone]?.name : ""}`} className={`size-full object-cover ${live ? "" : "invisible"}`} />
      {!live && <div className="absolute inset-0 grid place-items-center text-[12px] text-ink-3">{c?.status === "pauză" ? "Pauză" : "Fără semnal"}</div>}
      <button
        className="absolute inset-0 cursor-pointer"
        onClick={() => setCamFocus(open ? null : id)}
        aria-label={`Datele camerei ${id.toUpperCase()}`}
        aria-pressed={open}
      />

      <figcaption className="pointer-events-none absolute inset-x-0 top-0 flex items-start gap-1.5 p-1.5 text-[12px]">
        {alert ? (
          <button
            onClick={() => setFocus(alert.id)}
            className={`pointer-events-auto flex h-6 items-center gap-1.5 rounded-md px-2 font-semibold text-black ${crit ? "bg-crit" : "bg-warn"}`}
          >
            {id.toUpperCase()} · {TYPE_LABEL[alert.type]}
            <span className="font-mono font-medium tnum opacity-70">{ago(alert.ts)}</span>
          </button>
        ) : (
          <span className="flex h-6 min-w-0 items-center gap-1.5 rounded-md bg-black/75 px-2">
            <span className={`size-1.5 shrink-0 rounded-full ${live ? "bg-go" : "bg-ink-3"}`} />
            <span className="font-mono font-medium">{id.toUpperCase()}</span>
            <span className="truncate text-ink-2">{c ? zones[c.zone]?.name : ""}</span>
          </span>
        )}
        {live && n != null && (
          <span className="ml-auto flex h-6 shrink-0 items-center gap-1 rounded-md bg-black/75 px-2 font-mono text-ink-2 tnum" title="Persoane urmărite în cadru">
            <UsersRound className="size-3" />
            {n}
          </span>
        )}
      </figcaption>
      {c && <CamSettings id={id} direction={c.direction} />}
    </figure>
  )
}

/**
 * Imaginea live. Serverul trimite pe /ws/view/{id}?ack=1 cel mai nou cadru (cu detecțiile ultimei analize desenate
 * peste) și așteaptă confirmarea noastră înainte de următorul: un singur cadru pe drum, deci nu se adună întârziere.
 * Confirmăm imediat ce cadrul a sosit, iar decodarea merge în paralel cu următorul transfer; dacă decodarea rămâne în
 * urmă, desenăm doar cel mai nou cadru. Dacă serverul nu are /ws/view, cerem cadre de la /snap.
 */
export function LiveImg({ id, alt, className }: { id: string; alt: string; className: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let alive = true
    let ws: WebSocket | null = null
    let fails = 0
    let busy = false
    let next: Blob | null = null

    const show = async (b: Blob) => {
      if (busy) {
        next = b // îl desenăm după cel curent; cele dintre ele se sar
        return
      }
      busy = true
      await draw(b)
      busy = false
      if (next) {
        const n = next
        next = null
        show(n)
      }
    }

    const draw = async (b: Blob) => {
      try {
        const bmp = await createImageBitmap(b)
        const c = ref.current
        if (c && alive) {
          if (c.width !== bmp.width || c.height !== bmp.height) {
            c.width = bmp.width
            c.height = bmp.height
          }
          c.getContext("2d")!.drawImage(bmp, 0, 0)
        }
        bmp.close()
      } catch {
        // cadru stricat: îl ignorăm
      }
    }

    const poll = async () => {
      while (alive) {
        const t0 = performance.now()
        try {
          const r = await fetch(`/snap/${id}`, { cache: "no-store" })
          if (r.status === 200 && alive) await draw(await r.blob())
        } catch {
          // serverul repornește: încercăm din nou
        }
        await new Promise((res) => setTimeout(res, Math.max(20, 70 - (performance.now() - t0))))
      }
    }

    const open = () => {
      const proto = location.protocol === "https:" ? "wss" : "ws"
      let got = false
      const sock = new WebSocket(`${proto}://${location.host}/ws/view/${id}?ack=1`)
      ws = sock
      sock.binaryType = "blob"
      sock.onmessage = (m) => {
        got = true
        fails = 0
        if (sock.readyState === WebSocket.OPEN) sock.send("ok")
        if (m.data instanceof Blob) show(m.data)
      }
      sock.onclose = (e) => {
        if (!alive) return
        if (e.code === 4004) {
          setTimeout(open, 2000) // camera încă nu are imagine sau a fost scoasă
          return
        }
        if (!got) fails++
        if (fails >= 3) poll() // server fără /ws/view
        else setTimeout(open, 800)
      }
    }
    open()

    return () => {
      alive = false
      ws?.close()
    }
  }, [id])
  return <canvas ref={ref} role="img" aria-label={alt} className={className} />
}

const DIRS: [string, string][] = [
  ["right", "Spre dreapta"],
  ["left", "Spre stânga"],
  ["up", "În sus"],
  ["down", "În jos"],
  ["auto", "Automat"],
  ["off", "Oprit"],
]

function CamSettings({ id, direction }: { id: string; direction: string }) {
  const [turb, setTurb] = useState(3)
  const [down, setDown] = useState(3)
  const send = (k: string, v: string | number) => post(`/api/cam/${id}`, { [k]: v })
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon-sm"
          variant="secondary"
          className="absolute right-1.5 bottom-1.5 bg-black/75 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
          aria-label={`Setări ${id.toUpperCase()}`}
        >
          <SlidersHorizontal />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" className="w-64">
        <div className="grid gap-4">
          <div className="text-[13px] font-semibold">Setări {id.toUpperCase()}</div>
          <div className="grid gap-2">
            <Label>Sensul normal de mers</Label>
            <Select defaultValue={direction} onValueChange={(v) => send("direction", v)}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DIRS.map(([v, l]) => (
                  <SelectItem key={v} value={v}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label className="justify-between">
              Prag turbulență <span className="font-mono text-ink-2">×{turb}</span>
            </Label>
            <Slider min={1.5} max={8} step={0.5} value={[turb]} onValueChange={([v]) => setTurb(v)} onValueCommit={([v]) => send("turb_sens", v)} />
          </div>
          <div className="grid gap-2">
            <Label className="justify-between">
              Secunde la sol până la alertă <span className="font-mono text-ink-2">{down} s</span>
            </Label>
            <Slider min={1} max={6} step={0.5} value={[down]} onValueChange={([v]) => setDown(v)} onValueCommit={([v]) => send("down_secs", v)} />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
