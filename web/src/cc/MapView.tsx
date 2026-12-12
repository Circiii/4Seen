import { useEffect, useMemo, useRef } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteMap, type MapRoute } from "@/lib/sitemap"
import { useStore } from "@/lib/store"
import { addMin, now } from "@/lib/format"

export function MapView() {
  const svgRef = useRef<SVGSVGElement>(null)
  const mapRef = useRef<SiteMap | null>(null)
  const graph = useStore((s) => s.graph!)
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const cams = useStore((s) => s.cams)
  const risk = useStore((s) => s.risk)
  const focus = useStore((s) => s.focus)
  const fcStep = useStore((s) => s.fcStep)
  const setFcStep = useStore((s) => s.setFcStep)
  const clock = useStore((s) => s.clock)

  useEffect(() => {
    const m = new SiteMap(svgRef.current!, graph, { viewBox: "-30 -60 770 520" })
    mapRef.current = m
    return () => m.destroy()
  }, [graph])

  const list = useMemo(
    () => Object.values(incidents).sort((a, b) => Number(a.status === "rezolvat") - Number(b.status === "rezolvat") || b.ts - a.ts),
    [incidents]
  )
  const f = focus ? incidents[focus] : undefined
  const active = f && f.status !== "rezolvat" ? f : list.find((i) => i.status !== "rezolvat")

  useEffect(() => {
    mapRef.current?.setRisk(risk?.zones)
  }, [risk])

  const steps = risk?.steps ?? []
  const mins = steps[fcStep] ?? fcStep * 5
  useEffect(() => {
    if (!risk || fcStep === 0) return mapRef.current?.setFuture(null)
    const lams: Record<string, number> = {}
    for (const [z, v] of Object.entries(risk.forecast)) lams[z] = v[fcStep] ?? 0
    mapRef.current?.setFuture(lams)
  }, [risk, fcStep])

  useEffect(() => {
    const m = mapRef.current
    if (!m) return
    m.setTeams(teams, active?.team ?? null)
    m.setIncidents(list, active?.id ?? null)
    const hot = new Set<string>()
    for (const [id] of Object.entries(cams)) {
      if (list.some((i) => i.camera === id && i.status !== "rezolvat" && now() - i.ts < 20)) hot.add(id)
    }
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

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-bp-bg">
      <svg ref={svgRef} className="absolute inset-0 size-full" role="img" aria-label="Harta festivalului" />

      <AnimatePresence>
        {fcStep > 0 && (
          <motion.div
            key="fc"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-next/40 bg-bp-bg/90 py-1.5 pr-1.5 pl-4 backdrop-blur"
          >
            <span className="size-2 rounded-full bg-next" />
            <span className="text-[13px]">
              Prognoză pentru <b className="font-mono font-semibold tnum">{addMin(clock, mins)}</b>
              <span className="text-ink-3"> · peste {mins} min</span>
            </span>
            <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setFcStep(0)}>
              <Undo2 />
              Acum
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Legend future={fcStep > 0} />
    </div>
  )
}

function Legend({ future }: { future: boolean }) {
  return (
    <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-4 rounded-md bg-bp-bg/80 px-3 py-2 text-[12px] text-ink-2 backdrop-blur">
      {future ? (
        <Key c="bg-next" t="Risc prognozat" />
      ) : (
        <>
          <Key c="bg-warn" t="Risc ridicat" />
          <Key c="bg-crit" t="Critic" />
        </>
      )}
      <Key c="bg-go" t="Echipă în misiune" />
      <span className="text-ink-3">Schemă orientativă · date simulate</span>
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
