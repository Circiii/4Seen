// Harta centrului de comandă: satelitul real de la Nibiru (Costinești), întunecat pentru noapte, cu zonele, mulțimea,
// camerele, echipele, rutele și incidentele deasupra. Implicit în 3D (festivalul real, orașul și mulțimea, din Layer3D),
// cu vederea de sus păstrată. Umple tot ecranul; camera se centrează în zona liberă dintre coloane (MAP_PADDING),
// iar controalele ei stau în CenterDock.
import "maplibre-gl/dist/maplibre-gl.css"
// MapLibre 6 e doar ESM: workerul se împachetează separat și îi dăm adresa (altfel nu se încarcă în Vite)
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import "./map.css"
import { useCallback, useEffect, useMemo, useRef } from "react"
import { Map, type ErrorEvent, type MapLayerMouseEvent, type MapRef, type MapSourceDataEvent } from "react-map-gl/maplibre"
import type { Map as MlMap } from "maplibre-gl"
import { MAP_PADDING, useTier } from "@/cc/layout"
import { useStore } from "@/lib/store"
import { MAX_BOUNDS, toLngLat, VENUE, venueCamera } from "./geo"
import { ConeLayer, CrowdLayer, RouteLayers, SiteLayers, ZoneLayers } from "./layers"
import { Layer3D } from "./Layer3D"
import { CamMarkers, IncidentMarkers, SiteLabels, TeamMarkers } from "./markers"
import { MapPopup } from "./MapPopup"
import { useMapUi } from "./mapStore"
import { newestOpenId } from "./model"
import { EvacLayer, ExitMarkers, RouteTags } from "./safety"
import { baseStyle } from "./style"

/** cât se poate roti harta în 3D față de orientarea schemei (grade) */
const SWING = 55

export function MapCanvas() {
  const ref = useRef<MapRef>(null)
  const dragging = useRef(false)
  const satFails = useRef(0)
  const ready = useStore((s) => !!s.graph)
  const view3d = useMapUi((s) => s.view3d)
  const style = useMemo(() => baseStyle(), [])
  const initial = useMemo(() => {
    const c = venueCamera(window.innerWidth || 1440, window.innerHeight || 900, useMapUi.getState().view3d)
    return { longitude: c.center[0], latitude: c.center[1], zoom: c.zoom, bearing: c.bearing, pitch: c.pitch, padding: c.padding }
  }, [])

  const fit = useCallback((animate: boolean) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const cam = venueCamera(el.clientWidth, el.clientHeight, useMapUi.getState().view3d)
    if (animate) map.easeTo({ ...cam, duration: 700 })
    else map.jumpTo(cam)
  }, [])

  const flyTo = useCallback((x: number, y: number) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const base = venueCamera(el.clientWidth, el.clientHeight, useMapUi.getState().view3d).zoom
    // în relief păstrăm unghiul ales de operator; de sus, marea rămâne sus
    const turn = useMapUi.getState().view3d ? {} : { bearing: VENUE.bearing, pitch: 0 }
    map.flyTo({ center: toLngLat(x, y), zoom: Math.min(18, Math.max(map.getZoom(), base + 0.8)), ...turn, padding: MAP_PADDING, duration: 1400, curve: 1.3 })
  }, [])

  const onLoad = useCallback(() => {
    const map = ref.current?.getMap()
    if (!map) return
    gestures(map, useMapUi.getState().view3d)
    // în 3D harta se poate roti, dar nu atât cât să pierzi orientarea schemei
    map.on("rotate", () => {
      const d = ((map.getBearing() - VENUE.bearing + 540) % 360) - 180
      if (Math.abs(d) > SWING) map.setBearing(VENUE.bearing + Math.sign(d) * SWING)
    })
    fit(false)
    useMapUi.getState().setBearing(map.getBearing())
    useMapUi.getState().setCtl({
      zoomIn: () => map.zoomIn({ duration: 200 }),
      zoomOut: () => map.zoomOut({ duration: 200 }),
      recenter: () => fit(true),
      flyTo,
    })
  }, [fit, flyTo])

  useEffect(() => () => useMapUi.getState().setCtl(null), [])

  // trecerea între relief și vederea de sus: gesturile se schimbă, camera alunecă în noua încadrare
  const firstView = useRef(true)
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false
      return
    }
    const map = ref.current?.getMap()
    if (!map) return
    gestures(map, view3d)
    fit(true)
  }, [view3d, fit])

  // altă treaptă a paginii (coloane mai înguste, sau harta singură sus): zona liberă s-a mutat, reîncadrăm o dată
  const tier = useTier()
  const firstTier = useRef(true)
  useEffect(() => {
    if (firstTier.current) {
      firstTier.current = false
      return
    }
    const map = ref.current?.getMap()
    if (!map) return
    map.resize() // containerul tocmai și-a schimbat mărimea; camera trebuie să o știe înainte de încadrare
    fit(true)
  }, [tier, fit])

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
        maxPitch={72}
        // în relief: clic dreapta / Ctrl + tragere rotește și înclină; de sus, harta rămâne fixă, cu marea sus
        dragRotate={view3d}
        pitchWithRotate={view3d}
        touchPitch={view3d}
        renderWorldCopies={false}
        // pe telefoanele cu ecran 3× desenăm la 2×: diferența nu se vede, placa video lucrează cu jumătate mai puțin
        pixelRatio={Math.min(window.devicePixelRatio || 1, 2)}
        // atribuirea imaginilor (Esri, Maxar) e scrisă sub hartă, în CenterDock
        attributionControl={false}
        onLoad={onLoad}
        onClick={onClick}
        onDragStart={() => (dragging.current = true)}
        onDragEnd={() => (dragging.current = false)}
        onRotate={(e) => useMapUi.getState().setBearing(e.viewState.bearing)}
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
            <Layer3D />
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

/** de sus, schema are marea sus: rotația și înclinarea ar strica orientarea; în relief, operatorul se poate roti */
function gestures(map: MlMap, view3d: boolean) {
  if (view3d) {
    map.touchZoomRotate.enableRotation()
    map.keyboard.enableRotation()
  } else {
    map.touchZoomRotate.disableRotation()
    map.keyboard.disableRotation()
  }
}
