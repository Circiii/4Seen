import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { camMount, SiteMap, type MapRoute } from "@/lib/sitemap"
import { useStore } from "@/lib/store"
import { addMin, now } from "@/lib/format"
import { useNow } from "@/lib/hooks"
import type { Pt } from "@/lib/types"
import { assignSlots, CamFeed, feedBox, MAP_VIEWBOX } from "./Cameras"

const VB = `${MAP_VIEWBOX.x} ${MAP_VIEWBOX.y} ${MAP_VIEWBOX.w} ${MAP_VIEWBOX.h}`

export function MapView() {
  const boxRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const mapRef = useRef<SiteMap | null>(null)
  const graph = useStore((s) => s.graph!)
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const cams = useStore((s) => s.cams)
  const camIds = useStore((s) => s.camIds)
  const risk = useStore((s) => s.risk)
  const focus = useStore((s) => s.focus)
  const fcStep = useStore((s) => s.fcStep)
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const clock = useStore((s) => s.clock)
  const mode = useStore((s) => s.mode)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useNow(1000)

  useEffect(() => {
    const m = new SiteMap(svgRef.current!, graph, { viewBox: VB })
    mapRef.current = m
    return () => m.destroy()
  }, [graph])

  useLayoutEffect(() => {
    const el = boxRef.current!
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const list = useMemo(
    () => Object.values(incidents).sort((a, b) => Number(a.status === "rezolvat") - Number(b.status === "rezolvat") || b.ts - a.ts),
    [incidents]
  )
  const f = focus ? incidents[focus] : undefined
  const active = f && f.status !== "rezolvat" ? f : list.find((i) => i.status !== "rezolvat")

  // imaginile live: fiecare cameră în colțul cel mai apropiat de locul ei; cea cu incident se mărește
  const camKey = camIds.slice(0, 4).map((id) => `${id}:${cams[id]?.zone ?? ""}`).join(",")
  const mounts = useMemo(() => {
    const out: Record<string, Pt> = {}
    for (const part of camKey.split(",")) {
      const [id, zone] = part.split(":")
      if (id && zone) out[id] = camMount(graph, zone)
    }
    return out
  }, [camKey, graph])
  const slots = useMemo(() => assignSlots(mounts), [mounts])
  const feeds = Object.keys(slots).map((id) => {
    const alert = list.find((i) => i.camera === id && i.status !== "rezolvat" && (i.id === active?.id || now() - i.ts < 30))
    return { id, alert, box: feedBox(slots[id], !!alert) }
  })

  useEffect(() => {
    mapRef.current?.setRisk(risk?.zones)
  }, [risk])

  const steps = risk?.steps ?? []
  const mins = steps[fcStep] ?? fcStep * 5
  useEffect(() => {
    if (!risk || view !== "next" || fcStep === 0) return mapRef.current?.setFuture(null)
    const lams: Record<string, number> = {}
    for (const [z, v] of Object.entries(risk.forecast)) lams[z] = v[fcStep] ?? 0
    mapRef.current?.setFuture(lams)
  }, [risk, fcStep, view])

  const leaderKey = feeds.map((x) => `${x.id}:${x.box.end.join(",")}:${x.alert ? 1 : 0}`).join("|")
  useEffect(() => {
    const lines = leaderKey
      ? leaderKey.split("|").map((k) => {
          const [id, end, hot] = k.split(":")
          const [ex, ey] = end.split(",").map(Number)
          return { from: mounts[id], to: [ex, ey] as Pt, hot: hot === "1" }
        })
      : []
    mapRef.current?.setLeaders(lines)
  }, [leaderKey, mounts])

  useEffect(() => {
    const m = mapRef.current
    if (!m) return
    m.setTeams(teams, active?.team ?? null)
    m.setIncidents(list, active?.id ?? null)
    const hot = new Set<string>()
    for (const id of Object.keys(cams)) if (list.some((i) => i.camera === id && i.status !== "rezolvat" && now() - i.ts < 30)) hot.add(id)
    m.setCams(cams, hot)

    const routes: MapRoute[] = []
    for (const t of Object.values(teams)) {
      if (!t.path || t.status === "la fața locului") continue
      const inc = t.incident ? incidents[t.incident] : undefined
      if (inc && active && inc.id !== active.id) continue // o singură rută de incident pe ecran: cea activă
      const moving = t.status === "în drum" || t.status === "repoziționare"
      routes.push({
        path: moving ? t.path.slice((t.leg_i || 0) + 1) : t.path.slice(1),
        start: [t.x, t.y],
        end: inc ? [inc.x, inc.y] : null,
      })
    }
    if (active?.naive_path && active.status === "alocat" && (active.naive_eta ?? 0) - (active.eta ?? 0) > 10)
      routes.push({ path: active.naive_path, cls: "naive", end: [active.x, active.y] })
    m.setRoutes(routes)
  }, [teams, list, incidents, cams, active])

  // din coordonate hartă în pixeli (preserveAspectRatio: xMidYMid meet)
  const s = Math.min(size.w / MAP_VIEWBOX.w, size.h / MAP_VIEWBOX.h) || 0
  const ox = (size.w - MAP_VIEWBOX.w * s) / 2 - MAP_VIEWBOX.x * s
  const oy = (size.h - MAP_VIEWBOX.h * s) / 2 - MAP_VIEWBOX.y * s
  const future = view === "next" && fcStep > 0

  return (
    <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden bg-bp-bg">
      <svg ref={svgRef} className="absolute inset-0 size-full" role="img" aria-label="Harta festivalului cu camerele, echipele și incidentele" />

      {s > 0 &&
        feeds.map(({ id, alert, box }) => (
          <CamFeed key={id} id={id} alert={alert} box={{ left: ox + box.x * s, top: oy + box.y * s, width: box.w * s, height: box.h * s }} />
        ))}

      <AnimatePresence>
        {future && (
          <motion.div
            key="fc"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-next/50 bg-bp-bg py-1.5 pr-1.5 pl-4"
          >
            <span className="size-2 rounded-full bg-next" />
            <span className="text-[13px] whitespace-nowrap">
              Prognoză pentru <b className="font-mono font-semibold tnum">{addMin(clock, mins)}</b>
              <span className="text-ink-3"> · peste {mins} min</span>
            </span>
            <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setView("now")}>
              <Undo2 />
              Acum
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {mode === "live" && camIds.length === 0 && <LiveEmpty />}

      <Legend future={future} />
    </div>
  )
}

/** modul live fără camere: codul pentru telefon direct pe hartă */
function LiveEmpty() {
  const lan = useStore((s) => s.lan)
  const httpsPort = useStore((s) => s.httpsPort)
  return (
    <div className="absolute top-1/2 left-1/2 flex w-[420px] -translate-x-1/2 -translate-y-1/2 items-center gap-5 rounded-[12px] border border-edge-2 bg-bp-bg p-5">
      <img src="/qr.svg?cam=main" alt="Cod QR pentru camera telefonului" width={132} height={132} className="size-[132px] shrink-0 rounded-md bg-white p-1.5" />
      <div className="min-w-0">
        <h2 className="font-display text-[28px] leading-none uppercase">Nicio cameră live</h2>
        <p className="mt-2 text-[13px] leading-snug text-ink-2">
          Scanați codul cu telefonul și îndreptați-l spre mulțime. Pentru altă zonă, camera laptopului sau un link: „Adaugă cameră”.
        </p>
        {httpsPort && <p className="mt-2 font-mono text-[11px] break-all text-ink-3">https://{lan}:{httpsPort}/camera</p>}
      </div>
    </div>
  )
}

function Legend({ future }: { future: boolean }) {
  return (
    <div className="pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 flex-col gap-2 text-[12px] text-ink-2">
      {future ? (
        <Key c="bg-next" t="Risc prognozat" />
      ) : (
        <>
          <Key c="bg-warn" t="Risc ridicat" />
          <Key c="bg-crit" t="Critic" />
        </>
      )}
      <Key c="bg-go" t="Echipă în misiune" />
      <span className="mt-1 text-[11px] leading-snug text-ink-3">
        Schemă orientativă
        <br />
        Date simulate
      </span>
    </div>
  )
}

function Key({ c, t }: { c: string; t: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`size-2 rounded-full ${c}`} />
      {t}
    </span>
  )
}
