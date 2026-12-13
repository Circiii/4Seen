// Festivalul în 3D peste satelit: scenele, gardul, barurile, mulțimea și rutele echipelor ca panglici de lumină.
// Ascultă aceeași stare ca straturile plate (densitatea pe zone, riscul, rutele de la server) și o trimite scenei.
import { useEffect, useMemo, useRef } from "react"
import { useMap } from "react-map-gl/maplibre"
import { useStore } from "@/lib/store"
import type { Pt } from "@/lib/types"
import { useMapUi } from "./mapStore"
import { activeIncident, isFuture, isOpen, routeLines, zoneRisk } from "./model"
import { SLOT } from "./style"
import { DEF_DENS } from "./three/crowd"
import { createEngine, type Engine } from "./three/engine"

export function Layer3D() {
  const { current: ref } = useMap()
  const graph = useStore((s) => s.graph)
  const view3d = useMapUi((s) => s.view3d)
  const eng = useRef<Engine | null>(null)

  // scena se construiește o dată pe graf; straturile intră în stil când e gata
  useEffect(() => {
    const map = ref?.getMap()
    if (!map || !graph) return
    const e = createEngine(map, graph)
    eng.current = e
    // doar în dev: harta și motorul 3D, la îndemână din consolă
    if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__dbg3d = { map, e }
    e.setVisible(useMapUi.getState().view3d)
    let added = false
    const add = () => {
      if (added || !map.isStyleLoaded()) return
      added = true
      if (!map.getLayer(e.ground.id)) map.addLayer(e.ground, SLOT.zones)
      if (!map.getLayer(e.top.id)) map.addLayer(e.top)
      map.off("styledata", add)
      map.off("idle", add)
    }
    add()
    map.on("styledata", add)
    map.on("idle", add)
    return () => {
      map.off("styledata", add)
      map.off("idle", add)
      if (map.getStyle()) {
        if (map.getLayer(e.top.id)) map.removeLayer(e.top.id)
        if (map.getLayer(e.ground.id)) map.removeLayer(e.ground.id)
      }
      e.dispose()
      eng.current = null
    }
  }, [ref, graph])

  useEffect(() => eng.current?.setVisible(view3d), [view3d])

  // ---- mulțimea: densitatea pe zone, ca în harta de căldură ----
  const risk = useStore((s) => s.risk)
  const mode = useStore((s) => s.mode)
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const crowdOn = useMapUi((s) => s.layers.crowd)
  const crowd = useMemo(() => {
    const out: Record<string, { dens: number | null; lvl: number }> = {}
    if (!graph) return out
    for (const [id, z] of Object.entries(graph.zones)) {
      const r = risk?.zones[id]
      // în live arătăm oameni doar unde îi măsoară o cameră; în demo, densitatea scenariului simulat
      const known = mode === "live" ? !!(r?.covered && r.dens != null) : true
      const dens = known ? (r?.dens ?? DEF_DENS[z.type] ?? 0.5) : null
      out[id] = { dens, lvl: future ? 0 : (zoneRisk(risk, id, false, 0).lv ?? 0) }
    }
    return out
  }, [graph, risk, mode, future])
  useEffect(() => eng.current?.setCrowd(crowd, crowdOn), [crowd, crowdOn, graph])

  // ---- rutele: aceleași linii ca stratul plat (go / move / naive) ----
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const teamsOn = useMapUi((s) => s.layers.teams)
  useEffect(() => {
    const e = eng.current
    if (!e || !graph) return
    const active = activeIncident(incidents, focus)
    const lines = routeLines(graph, teams, incidents, active)
    const t = active?.team ? teams[active.team] : undefined
    const team: Pt | null = t && teamsOn && t.status !== "la fața locului" ? [t.x, t.y] : null
    const others: Pt[] = Object.values(incidents)
      .filter((i) => isOpen(i) && i.id !== active?.id)
      .map((i) => [i.x, i.y])
    e.setRoutes(lines, active ? { x: active.x, y: active.y } : null, team, others)
  }, [graph, teams, incidents, focus, teamsOn])

  return null
}
