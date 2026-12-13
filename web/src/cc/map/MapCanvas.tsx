// Harta centrului de comandă: satelitul real de la Nibiru (Costinești), întunecat pentru noapte, cu zonele, mulțimea,
// camerele, echipele, rutele și incidentele deasupra. Umple tot ecranul; camera se centrează în zona liberă dintre
// coloane (MAP_PADDING), iar controalele ei stau în CenterDock.
import "maplibre-gl/dist/maplibre-gl.css"
// MapLibre 6 e doar ESM: workerul se împachetează separat și îi dăm adresa (altfel nu se încarcă în Vite)
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import "./map.css"
import { useCallback, useEffect, useMemo, useRef } from "react"
import { Map, type ErrorEvent, type MapLayerMouseEvent, type MapRef, type MapSourceDataEvent } from "react-map-gl/maplibre"
import { MAP_PADDING } from "@/cc/layout"
import { useStore } from "@/lib/store"
import { MAX_BOUNDS, toLngLat, VENUE, venueCamera } from "./geo"
import { ConeLayer, CrowdLayer, RouteLayers, SiteLayers, ZoneLayers } from "./layers"
import { CamMarkers, IncidentMarkers, SiteLabels, TeamMarkers } from "./markers"
import { MapPopup } from "./MapPopup"
import { useMapUi } from "./mapStore"
import { newestOpenId } from "./model"
import { EvacLayer, ExitMarkers, RouteTags } from "./safety"
import { baseStyle } from "./style"

export function MapCanvas() {
  const ref = useRef<MapRef>(null)
  const dragging = useRef(false)
  const satFails = useRef(0)
  const ready = useStore((s) => !!s.graph)
  const style = useMemo(() => baseStyle(), [])
  const initial = useMemo(() => {
    const c = venueCamera(window.innerWidth || 1440, window.innerHeight || 900)
    return { longitude: c.center[0], latitude: c.center[1], zoom: c.zoom, bearing: c.bearing, pitch: 0, padding: c.padding }
  }, [])

  const fit = useCallback((animate: boolean) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const cam = venueCamera(el.clientWidth, el.clientHeight)
    if (animate) map.easeTo({ ...cam, duration: 500 })
    else map.jumpTo(cam)
  }, [])

  const flyTo = useCallback((x: number, y: number) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const base = venueCamera(el.clientWidth, el.clientHeight).zoom
    map.flyTo({ center: toLngLat(x, y), zoom: Math.min(18, Math.max(map.getZoom(), base + 0.8)), bearing: VENUE.bearing, padding: MAP_PADDING, duration: 1400, curve: 1.3 })
  }, [])

  const onLoad = useCallback(() => {
    const map = ref.current?.getMap()
    if (!map) return
    // schema are sus marea: rotația ar strica orientarea
    map.touchZoomRotate.disableRotation()
    map.keyboard.disableRotation()
    fit(false)
    useMapUi.getState().setCtl({
      zoomIn: () => map.zoomIn({ duration: 200 }),
      zoomOut: () => map.zoomOut({ duration: 200 }),
      recenter: () => fit(true),
      flyTo,
    })
  }, [fit, flyTo])

  useEffect(() => () => useMapUi.getState().setCtl(null), [])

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

  // clic pe hartă (nu pe un marker): închidem fereastra de sticlă
  const onClick = useCallback((e: MapLayerMouseEvent) => {
    const el = e.originalEvent?.target as HTMLElement | null
    if (el && el.tagName !== "CANVAS") return
    const m = useMapUi.getState()
    if (m.pick) m.setPick(null)
    else m.setQuiet(true)
  }, [])

  // incident nou → harta zboară la el, dacă operatorul nu trage chiar acum de hartă; fereastra arată echipa trimisă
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
    useMapUi.getState().setPick(null)
    if (!dragging.current) flyTo(inc.x, inc.y)
  }, [newest, flyTo])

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
        // atribuirea imaginilor (Esri, Maxar) e scrisă sub hartă, în CenterDock
        attributionControl={false}
        onLoad={onLoad}
        onClick={onClick}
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
            <EvacLayer />
            <RouteLayers />
            <SiteLabels />
            <ExitMarkers />
            <RouteTags />
            <CamMarkers />
            <TeamMarkers />
            <IncidentMarkers />
            <MapPopup />
          </>
        )}
      </Map>
    </div>
  )
}
