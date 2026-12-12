import { useMemo } from "react"
import { AnimatePresence, motion } from "motion/react"
import { PlusIcon, SecurityCameraIcon, UsersIcon } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { useStore } from "@/lib/store"
import { useNow } from "@/lib/hooks"
import { TYPE_LABEL, TYPE_TONE } from "@/lib/format"
import type { CamState, Incident } from "@/lib/types"
import { LiveImg } from "@/cc/LiveImg"
import { Scroll, SectionLabel } from "./bits"
import { CameraDetail } from "./CameraDetail"
import { byQueue, EASE, elapsed, isOpen, openCamera } from "./lib"

/** tabul Camere: peretele de imagini sau, dacă e aleasă una, detaliul ei */
export function CamerasTab() {
  const camFocus = useStore((s) => s.camFocus)
  const exists = useStore((s) => (s.camFocus ? !!s.cams[s.camFocus] : false))
  return (
    <AnimatePresence mode="wait" initial={false}>
      {camFocus && exists ? (
        <motion.div
          key={camFocus}
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 14, transition: { duration: 0.12 } }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          <CameraDetail id={camFocus} />
        </motion.div>
      ) : (
        <motion.div
          key="wall"
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14, transition: { duration: 0.12 } }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          <VideoWall />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** alerta deschisă cea mai gravă, pentru fiecare cameră */
export function useCamAlerts() {
  const incidents = useStore((s) => s.incidents)
  return useMemo(() => {
    const m: Record<string, Incident> = {}
    for (const i of Object.values(incidents).filter(isOpen).sort(byQueue)) if (i.camera && !m[i.camera]) m[i.camera] = i
    return m
  }, [incidents])
}

function VideoWall() {
  const camIds = useStore((s) => s.camIds)
  const cams = useStore((s) => s.cams)
  const mode = useStore((s) => s.mode)
  const alerts = useCamAlerts()
  const nowS = useNow(1000)
  const ids = camIds.filter((id) => cams[id])
  const live = ids.filter((id) => cams[id].status === "live").length

  if (!ids.length) return <WallEmpty live={mode === "live"} />

  return (
    <Scroll>
      <SectionLabel right={`${live} din ${ids.length} live`}>{mode === "live" ? "Camere live" : "Camere demo"}</SectionLabel>
      <ul className="grid grid-cols-2 gap-2 px-3 pb-3">
        {ids.map((id) => (
          <CamTile key={id} id={id} c={cams[id]} alert={alerts[id]} nowS={nowS} />
        ))}
      </ul>
    </Scroll>
  )
}

function CamTile({ id, c, alert, nowS }: { id: string; c: CamState; alert?: Incident; nowS: number }) {
  const zone = useStore((s) => s.graph?.zones[c.zone]?.name)
  const live = c.status === "live"
  const crit = alert && TYPE_TONE[alert.type] === "crit"
  const n = c.count || c.persons

  return (
    <li>
      <button
        type="button"
        onClick={() => openCamera(id)}
        aria-label={`Camera ${id.toUpperCase()}, ${zone ?? ""}${alert ? `, alertă ${TYPE_LABEL[alert.type]}` : ""}`}
        className={cn(
          "group relative block aspect-video w-full overflow-hidden rounded-[8px] bg-s2 text-left ring-1 transition-shadow duration-200",
          alert ? (crit ? "ring-2 ring-crit" : "ring-2 ring-warn") : "ring-edge hover:ring-edge-2"
        )}
      >
        {live ? (
          <LiveImg id={id} alt={`Camera ${id.toUpperCase()}`} className="size-full object-cover transition-opacity duration-200 group-hover:opacity-90" />
        ) : (
          <span className="grid size-full place-items-center text-[12px] text-ink-3">{c.status === "pauză" ? "Pauză" : "Fără semnal"}</span>
        )}

        {alert && (
          <span
            className={cn(
              "absolute top-1.5 left-1.5 flex h-5 items-center gap-1 rounded-[4px] px-1.5 text-[11px] font-semibold text-bp-bg",
              crit ? "bg-crit" : "bg-warn"
            )}
          >
            {TYPE_LABEL[alert.type]}
            <span className="font-medium opacity-70 tnum">{elapsed(nowS - alert.t_detect)}</span>
          </span>
        )}

        <span className="absolute inset-x-0 bottom-0 flex h-6 items-center gap-1.5 bg-bp-bg/80 px-2 text-[11px]">
          <span className={cn("size-1.5 shrink-0 rounded-[2px]", live ? "bg-go" : "bg-ink-3")} />
          <span className="font-semibold">{id.toUpperCase()}</span>
          <span className="min-w-0 flex-1 truncate text-ink-3">{zone}</span>
          {live && (
            <span className="flex shrink-0 items-center gap-0.5 text-ink-2 tnum">
              <UsersIcon weight="bold" className="size-3" />
              {n}
            </span>
          )}
        </span>
      </button>
    </li>
  )
}

function WallEmpty({ live }: { live: boolean }) {
  return (
    <div className="flex flex-col items-start gap-3 px-4 pt-6">
      <SecurityCameraIcon weight="bold" className="size-6 text-ink-3" />
      <div>
        <div className="text-[15px] font-semibold">{live ? "Nicio cameră live" : "Nicio cameră conectată"}</div>
        <p className="mt-1 text-[13px] leading-snug text-ink-2">
          {live ? (
            <>
              Folosește{" "}
              <span className="inline-flex items-center gap-1 rounded-[4px] border border-edge-2 px-1.5 text-[12px] font-semibold text-ink">
                <PlusIcon weight="bold" className="size-3" />
                Adaugă cameră
              </span>{" "}
              din bara de sus: telefon, laptop sau link RTSP. Imaginea apare aici și pe hartă.
            </>
          ) : (
            "Camerele demo pornesc odată cu serverul."
          )}
        </p>
      </div>
    </div>
  )
}
