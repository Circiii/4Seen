// Harta centrului de comandă: satelit real al Costineștiului, întunecat pentru noapte, cu zonele, mulțimea,
// camerele, echipele, rutele și incidentele deasupra. Umple tot containerul părinte.
import "maplibre-gl/dist/maplibre-gl.css"
// MapLibre 6 e doar ESM: workerul se împachetează separat și îi dăm adresa (altfel nu se încarcă în Vite)
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import "./map.css"
import { useCallback, useEffect, useMemo, useRef } from "react"
import { Map, ScaleControl, type ErrorEvent, type MapRef, type MapSourceDataEvent } from "react-map-gl/maplibre"
import { AnimatePresence, motion } from "motion/react"
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store"
import { addMin } from "@/lib/format"
import { MAX_BOUNDS, toLngLat, VENUE, venueCamera } from "./geo"
import { ConeLayer, CrowdLayer, RouteLayers, SiteLayers, ZoneLayers } from "./layers"
import { CamMarkers, IncidentMarkers, SiteLabels, TeamMarkers } from "./markers"
import { MapControls } from "./MapControls"
import { useMapUi } from "./mapStore"
import { isFuture, newestOpenId } from "./model"
import { baseStyle } from "./style"

export function MapCanvas() {
  const ref = useRef<MapRef>(null)
  const dragging = useRef(false)
  const satFails = useRef(0)
  const ready = useStore((s) => !!s.graph)
  const style = useMemo(() => baseStyle(), [])
  const initial = useMemo(() => {
    const c = venueCamera(1040, 840)
    return { longitude: c.center[0], latitude: c.center[1], zoom: c.zoom, bearing: c.bearing, pitch: 0 }
  }, [])

  const fit = useCallback((animate: boolean) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const cam = venueCamera(el.clientWidth, el.clientHeight)
    if (animate) map.easeTo({ ...cam, duration: 500 })
    else map.jumpTo(cam)
  }, [])

  const onLoad = useCallback(() => {
    const map = ref.current?.getMap()
    if (!map) return
    // schema are sus marea: rotația ar strica orientarea
    map.touchZoomRotate.disableRotation()
    map.keyboard.disableRotation()
    fit(false)
  }, [fit])

  // imaginile satelitare: dacă nu vine nicio dală, spunem în legendă că harta e fără fundal real
  const onSourceData = useCallback((e: MapSourceDataEvent) => {
    if (e.sourceId === "sat" && e.tile) useMapUi.getState().setSatOk(true)
  }, [])
  const onError = useCallback((e: ErrorEvent) => {
    const sid = (e as { sourceId?: string }).sourceId
    if (sid === "sat") {
      if (++satFails.current >= 4 && useMapUi.getState().satOk !== true) useMapUi.getState().setSatOk(false)
      return // fără internet: suprapunerile rămân pe fundalul desenat de noi
    }
    console.warn("hartă:", e.error?.message)
  }, [])

  // incident nou → harta zboară la el (ca în CommandCentral), dacă operatorul nu trage chiar acum de hartă
  const newest = useStore((s) => newestOpenId(s.incidents))
  const lastTs = useRef<number | null>(null)
  useEffect(() => {
    const inc = newest ? useStore.getState().incidents[newest] : undefined
    if (lastTs.current === null) {
      lastTs.current = inc?.ts ?? 0 // la pornire nu zburăm
      return
    }
    if (!inc || inc.ts <= lastTs.current) return
    lastTs.current = inc.ts
    const map = ref.current?.getMap()
    if (!map || dragging.current) return
    const el = map.getContainer()
    const base = venueCamera(el.clientWidth, el.clientHeight).zoom
    map.flyTo({ center: toLngLat(inc.x, inc.y), zoom: Math.min(18, Math.max(map.getZoom(), base + 0.8)), bearing: VENUE.bearing, duration: 1400, curve: 1.3 })
  }, [newest])

  return (
    <div className="fs-map relative size-full overflow-hidden bg-bp-bg font-sans">
      <Map
        ref={ref}
        workerUrl={workerUrl}
        mapStyle={style}
        initialViewState={initial}
        style={{ position: "absolute", inset: 0 }}
        minZoom={14.5}
        maxZoom={18.6}
        maxBounds={MAX_BOUNDS}
        maxPitch={0}
        dragRotate={false}
        pitchWithRotate={false}
        touchPitch={false}
        renderWorldCopies={false}
        attributionControl={{ compact: true }}
        onLoad={onLoad}
        onDragStart={() => (dragging.current = true)}
        onDragEnd={() => (dragging.current = false)}
        onSourceData={onSourceData}
        onError={onError}
      >
        {ready && (
          <>
            <ZoneLayers />
            <CrowdLayer />
            <SiteLayers />
            <ConeLayer />
            <RouteLayers />
            <SiteLabels />
            <CamMarkers />
            <TeamMarkers />
            <IncidentMarkers />
          </>
        )}
        <ScaleControl position="bottom-right" unit="metric" maxWidth={96} />
      </Map>

      <ForecastBanner />
      <MapControls
        onZoomIn={() => ref.current?.getMap().zoomIn({ duration: 200 })}
        onZoomOut={() => ref.current?.getMap().zoomOut({ duration: 200 })}
        onRecenter={() => fit(true)}
      />
    </div>
  )
}

/** în prognoză harta arată alt moment decât acum: spunem clar care și cum revii */
function ForecastBanner() {
  const future = useStore((s) => isFuture(s.view, s.fcStep, s.risk))
  const clock = useStore((s) => s.clock)
  const mins = useStore((s) => s.risk?.steps?.[s.fcStep] ?? s.fcStep * 5)
  const setView = useStore((s) => s.setView)
  return (
    <AnimatePresence>
      {future && (
        <motion.div
          key="fc"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-lg border border-next/50 bg-s1 py-1 pr-1 pl-3 text-[13px]"
        >
          <span className="size-2 rounded-[2px] bg-next" aria-hidden />
          <span className="whitespace-nowrap">
            Prognoză pentru <b className="font-semibold tnum">{addMin(clock, mins)}</b>
            <span className="text-ink-3"> · peste {mins} min</span>
          </span>
          <Button size="sm" variant="ghost" className="h-7 rounded-md" onClick={() => setView("now")}>
            <ArrowCounterClockwiseIcon weight="bold" />
            Acum
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
