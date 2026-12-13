// Festivalul în 3D peste satelit: scenele, gardul, barurile, mulțimea și rutele echipelor ca panglici de lumină.
// Ascultă aceeași stare ca straturile plate (densitatea pe zone, riscul, rutele de la server) și o trimite scenei.
// Motorul (three.js și modelele) e un pachet separat: se descarcă și se construiește abia la prima vedere 3D,
// în bucăți, după ce restul paginii s-a desenat.
import { useEffect, useMemo, useState } from "react"
import { useMap } from "react-map-gl/maplibre"
import { useStore } from "@/lib/store"
import type { Pt } from "@/lib/types"
import { useMapUi } from "./mapStore"
import { activeIncident, DEF_DENS, isFuture, isOpen, routeLines, zoneRisk } from "./model"
import { SLOT } from "./style"
import type { Engine } from "./three/engine"

export function Layer3D() {
  const { current: ref } = useMap()
  const graph = useStore((s) => s.graph)
  const view3d = useMapUi((s) => s.view3d)
  // odată construită, lumea rămâne (ascunsă în 2D): a doua comutare e instantanee
  const [armed, setArmed] = useState(view3d)
  if (view3d && !armed) setArmed(true)
  const [eng, setEng] = useState<Engine | null>(null)

  useEffect(() => {
    const map = ref?.getMap()
    if (!map || !graph || !armed) return
    let dead = false
    let e: Engine | null = null
    const add = () => {
      if (!e || !map.isStyleLoaded()) return
      if (!map.getLayer(e.ground.id)) map.addLayer(e.ground, SLOT.zones)
      if (!map.getLayer(e.top.id)) map.addLayer(e.top)
      map.off("styledata", add)
      map.off("idle", add)
    }
    void (async () => {
      const { createEngine } = await import("./three/engine")
      if (dead) return
      let built: Engine
      try {
        built = await createEngine(map, graph, () => dead)
      } catch (err) {
        if (dead) return
        throw err
      }
      if (dead) return built.dispose()
      e = built
      // doar în dev: harta și motorul 3D, la îndemână din consolă
      if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__dbg3d = { map, e }
      e.setVisible(useMapUi.getState().view3d)
      setEng(e)
      add()
      map.on("styledata", add)
      map.on("idle", add)
    })()
    return () => {
      dead = true
      map.off("styledata", add)
      map.off("idle", add)
      if (!e) return
      if (map.getStyle()) {
        if (map.getLayer(e.top.id)) map.removeLayer(e.top.id)
        if (map.getLayer(e.ground.id)) map.removeLayer(e.ground.id)
      }
      e.dispose()
      setEng(null)
    }
  }, [ref, graph, armed])

  useEffect(() => eng?.setVisible(view3d), [eng, view3d])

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
  useEffect(() => eng?.setCrowd(crowd, crowdOn), [eng, crowd, crowdOn])

  // ---- rutele: aceleași linii ca stratul plat (go / move / naive) ----
  const teams = useStore((s) => s.teams)
  const incidents = useStore((s) => s.incidents)
  const focus = useStore((s) => s.focus)
  const teamsOn = useMapUi((s) => s.layers.teams)
  useEffect(() => {
    if (!eng || !graph) return
    const active = activeIncident(incidents, focus)
    const lines = routeLines(graph, teams, incidents, active)
    const t = active?.team ? teams[active.team] : undefined
    const team: Pt | null = t && teamsOn && t.status !== "la fața locului" ? [t.x, t.y] : null
    const others: Pt[] = Object.values(incidents)
      .filter((i) => isOpen(i) && i.id !== active?.id)
      .map((i) => [i.x, i.y])
    eng.setRoutes(lines, active ? { x: active.x, y: active.y } : null, team, others)
  }, [eng, graph, teams, incidents, focus, teamsOn])

  return null
}
