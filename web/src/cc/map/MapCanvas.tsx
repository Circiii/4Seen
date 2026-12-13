// Harta centrului de comandă: satelitul real de la Nibiru (Costinești), întunecat pentru noapte, cu zonele, mulțimea,
// camerele, echipele, rutele și incidentele deasupra. Umple tot ecranul; camera se centrează în zona liberă dintre
// coloane (MAP_PADDING), iar controalele ei stau în CenterDock.
import "maplibre-gl/dist/maplibre-gl.css"
// MapLibre 6 e doar ESM: workerul se împachetează separat și îi dăm adresa (altfel nu se încarcă în Vite)
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import "./map.css"
import { useCallback, useEffect, useMemo, useRef } from "react"
import { CubeIcon } from "@phosphor-icons/react"
import { Map, type ErrorEvent, type MapLayerMouseEvent, type MapRef, type MapSourceDataEvent } from "react-map-gl/maplibre"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { DOCK_H, GAP, MAP_PADDING, RAIL_L } from "@/cc/layout"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { MAX_BOUNDS, toLngLat, VENUE, venueCamera } from "./geo"
import { ConeLayer, CrowdLayer, RouteLayers, SiteLayers, ZoneLayers } from "./layers"
import { Layer3D } from "./Layer3D"
import { CamMarkers, GLASS_DOT, IncidentMarkers, SiteLabels, TeamMarkers } from "./markers"
import { MapPopup } from "./MapPopup"
import { useMapUi } from "./mapStore"
import { newestOpenId } from "./model"
import { baseStyle } from "./style"

/** înclinarea hărții în 3D și cât se poate roti față de orientarea schemei (marea sus) */
const PITCH_3D = 56
const SWING = 55
/** în 3D încadrăm puțin mai larg: marginea apropiată a gardului iese mai mare din cauza perspectivei */
const ZOOM_3D = -0.1

/** camera de încadrare, cu înclinarea modului curent */
function frame(w: number, h: number) {
  const cam = venueCamera(w, h)
  const on = useMapUi.getState().is3d
  return { ...cam, zoom: cam.zoom + (on ? ZOOM_3D : 0), pitch: on ? PITCH_3D : 0 }
}

export function MapCanvas() {
  const ref = useRef<MapRef>(null)
  const dragging = useRef(false)
  const satFails = useRef(0)
  const ready = useStore((s) => !!s.graph)
  const style = useMemo(() => baseStyle(), [])
  const is3d = useMapUi((s) => s.is3d)
  const initial = useMemo(() => {
    const c = frame(window.innerWidth || 1440, window.innerHeight || 900)
    return { longitude: c.center[0], latitude: c.center[1], zoom: c.zoom, bearing: c.bearing, pitch: c.pitch, padding: c.padding }
  }, [])

  const fit = useCallback((animate: boolean) => {
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const cam = frame(el.clientWidth, el.clientHeight)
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
    // în 3D harta se poate roti (clic dreapta + tras), dar nu atât cât să pierzi marea de sus
    map.on("rotate", () => {
      const d = ((map.getBearing() - VENUE.bearing + 540) % 360) - 180
      if (Math.abs(d) > SWING) map.setBearing(VENUE.bearing + Math.sign(d) * SWING)
    })
    fit(false)
    useMapUi.getState().setCtl({
      zoomIn: () => map.zoomIn({ duration: 200 }),
      zoomOut: () => map.zoomOut({ duration: 200 }),
      recenter: () => fit(true),
      flyTo,
    })
  }, [fit, flyTo])

  useEffect(() => () => useMapUi.getState().setCtl(null), [])

  // 2D ↔ 3D: harta se înclină sau revine la schema de sus, pe același centru
  const first3d = useRef(true)
  useEffect(() => {
    if (first3d.current) {
      first3d.current = false
      return
    }
    const map = ref.current?.getMap()
    if (!map) return
    const el = map.getContainer()
    const cam = frame(el.clientWidth, el.clientHeight)
    map.easeTo({ pitch: cam.pitch, bearing: is3d ? map.getBearing() : VENUE.bearing, zoom: map.getZoom() + (is3d ? ZOOM_3D : -ZOOM_3D), duration: 900 })
  }, [is3d])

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
        maxPitch={70}
        dragRotate={is3d}
        pitchWithRotate={is3d}
        touchPitch={is3d}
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
            <RouteLayers />
            <Layer3D />
            <SiteLabels />
            <CamMarkers />
            <TeamMarkers />
            <IncidentMarkers />
            <MapPopup />
          </>
        )}
      </Map>
      <Toggle3D />
    </div>
  )
}

// butonul 2D / 3D, în rândul butoanelor rotunde ale hărții (după zoom și recentrare), cu aceeași sticlă
function Toggle3D() {
  const is3d = useMapUi((s) => s.is3d)
  const label = is3d ? "Vedere de sus (2D)" : "Festivalul în 3D"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => useMapUi.getState().setIs3d(!is3d)}
          aria-label={label}
          aria-pressed={is3d}
          className={cn(
            "absolute z-10 grid size-9 place-items-center rounded-full text-ink transition-colors hover:border-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
            GLASS_DOT,
            is3d ? "pill-on" : "text-ink-3"
          )}
          style={{ left: GAP + RAIL_L + GAP + 3 * 44, bottom: GAP + DOCK_H + 12 }}
        >
          <CubeIcon className="size-4" weight={is3d ? "fill" : "regular"} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  )
}
