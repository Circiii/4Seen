import { create } from "zustand"
import {
  ArrowsLeftRightIcon,
  FirstAidIcon,
  FirstAidKitIcon,
  HandFistIcon,
  IdentificationBadgeIcon,
  ShieldIcon,
  TornadoIcon,
  UsersThreeIcon,
  type Icon,
} from "@phosphor-icons/react"
import { post, useStore } from "@/lib/store"
import { mmss } from "@/lib/format"
import type { AuditEntry, IncType, Incident, Team, TeamStatus, TeamType } from "@/lib/types"

export const EASE = [0.16, 1, 0.3, 1] as const

// ---------- starea panoului ----------
export type PanelTab = "inc" | "cam" | "team"

/** tabul deschis în panou; urmează și harta (o cameră sau un incident ales acolo) */
export const usePanel = create<{ tab: PanelTab }>(() => ({ tab: "inc" }))

useStore.subscribe((s, p) => {
  if (s.camFocus && s.camFocus !== p.camFocus) usePanel.setState({ tab: "cam" })
  else if (s.focus && s.focus !== p.focus) usePanel.setState({ tab: "inc" })
})

export function setTab(tab: PanelTab) {
  const s = useStore.getState()
  // camera deschisă rămâne doar cât stăm pe tabul Camere
  if (tab !== "cam" && s.camFocus) s.setCamFocus(null)
  usePanel.setState({ tab })
}

export function openIncident(id: string) {
  const s = useStore.getState()
  if (s.camFocus) s.setCamFocus(null)
  s.setFocus(id)
  usePanel.setState({ tab: "inc" })
}

export function openCamera(id: string) {
  useStore.getState().setCamFocus(id)
  usePanel.setState({ tab: "cam" })
}

// ---------- incidente ----------
export const TYPE_ICON: Record<IncType, Icon> = {
  "CĂDERE": FirstAidIcon,
  "CONFLICT": HandFistIcon,
  "CONTRA-FLUX": ArrowsLeftRightIcon,
  "TURBULENȚĂ": TornadoIcon,
  "DENSITATE": UsersThreeIcon,
}

/** câmpurile noi trimise de server (până ajung în lib/types.ts) */
export type IncX = Incident & {
  confirmed?: boolean
  t_confirm?: number | null
  t_close?: number | null
  closed_by?: string | null
  close_reason?: string | null
  team_was?: string
}
export const X = (i: Incident) => i as IncX

export const STATUS_LABEL: Record<string, string> = {
  nou: "Detectat",
  alocat: "Așteaptă confirmarea",
  "în drum": "În drum",
  "la fața locului": "Ajuns",
  rezolvat: "Rezolvat",
  "fără echipă liberă": "Fără echipă liberă",
  "fals pozitiv": "Fals pozitiv",
  anulat: "Anulat",
}
export const statusLabel = (s: string) => STATUS_LABEL[s] ?? cap(s)

/** închise: rezolvat, fals pozitiv, anulat (app.py: CLOSED) */
const CLOSED = new Set<string>(["rezolvat", "fals pozitiv", "anulat"])
export const isOpen = (i: Incident) => !CLOSED.has(i.status)
/** închis fără intervenție (fals pozitiv / anulat) */
export const isVoid = (i: Incident) => !isOpen(i) && i.status !== "rezolvat"
/** când s-a închis */
export const closedAt = (i: Incident) => X(i).t_close ?? i.t_resolve ?? null

/** coada: întâi gravitatea, apoi cele mai noi */
export function byQueue(a: Incident, b: Incident) {
  return b.sev - a.sev || b.ts - a.ts
}

/** secunde rămase până ajunge echipa: din progresul ei pe traseu (pe hartă mișcarea e accelerată) */
export function etaLeft(i: Incident, t?: Team): number | null {
  if (i.status === "la fața locului" || !isOpen(i)) return 0
  if (i.eta == null) return null
  if (!t || t.status !== "în drum" || !i.route) return i.eta
  const legs = i.route.legs
  const k = Math.min(t.leg_i ?? 0, legs.length)
  let done = (t as Team & { leg_t?: number }).leg_t ?? 0
  for (let j = 0; j < k; j++) done += legs[j].secs
  return Math.max(0, i.eta - done)
}

/** ultima alocare (realocările repornesc fereastra de confirmare de 45 s) */
export function lastAssign(audit: AuditEntry[], id: string, fallback: number | null): number | null {
  const e = audit.find((a) => a.ref === id && a.kind === "dispatch")
  return e ? Math.max(e.ts, fallback ?? 0) : fallback
}

/** epoch → "21:52:39" */
export function clockOf(t: number | null | undefined): string {
  if (!t) return "–"
  return new Date(t * 1000).toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
}

/** timp scurs, "1:24" sau "1:02:10" */
export function elapsed(s: number): string {
  const v = Math.max(0, Math.floor(s))
  if (v < 3600) return mmss(v)
  const h = Math.floor(v / 3600)
  const m = Math.floor((v % 3600) / 60)
  return `${h}:${String(m).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`
}

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

// ---------- comenzi către server ----------
/** acțiunile operatorului pe incident (app.py: /api/incidents/{id}/confirm | dismiss | resolve | reassign) */
export const incUrl = (id: string, act: "confirm" | "dismiss" | "resolve" | "reassign") => `/api/incidents/${id}/${act}`

/** POST + verificarea răspunsului: null dacă a mers, altfel mesajul de eroare (sau "" dacă serverul n-a explicat) */
export async function send(url: string, body?: unknown, method = "POST"): Promise<string | null> {
  try {
    const r =
      method === "POST"
        ? await post(url, body)
        : await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}) })
    const j = await r.json().catch(() => ({}))
    if (r.ok && j.ok !== false) return null
    return typeof j.error === "string" ? j.error : ""
  } catch {
    return ""
  }
}

// ---------- echipe ----------
export const TEAM_ICON: Record<TeamType, Icon> = { medic: FirstAidKitIcon, sec: ShieldIcon, steward: IdentificationBadgeIcon }

export const TEAM_STATUS: Record<TeamStatus, { label: string; tone: string }> = {
  liber: { label: "Liber", tone: "text-ink-3" },
  alocat: { label: "Așteaptă", tone: "text-warn" },
  "în drum": { label: "În drum", tone: "text-go" },
  "la fața locului": { label: "Ajuns", tone: "text-go" },
  repoziționare: { label: "Se mută", tone: "text-go" },
}

export const TEAM_ORDER: Record<TeamType, number> = { medic: 0, sec: 1, steward: 2 }
