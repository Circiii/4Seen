import type { CamState, Incident, Team, TeamType } from "@/lib/types"
import type { Filter } from "../ui"
import { openIncidents } from "./tools"

/** filtrul coloanei stângi → tipul de echipă */
export const TEAM_OF: Record<Exclude<Filter, "cam">, TeamType> = { medic: "medic", securitate: "sec", steward: "steward" }

export type Tone = "go" | "warn" | "crit"
export const DOT: Record<Tone, string> = { go: "bg-go", warn: "bg-warn", crit: "bg-crit" }

/** starea unei camere pe trei niveluri: alertă / atenție, live, fără semnal */
export function camAlerts(incidents: Record<string, Incident>): Set<string> {
  return new Set(openIncidents(incidents).flatMap((i) => (i.camera ? [i.camera] : [])))
}
export function camTone(c: CamState, alert: boolean): Tone {
  if (c.status !== "live" && c.status !== "pornire") return "crit"
  if (alert || c.warming || c.status === "pornire") return "warn"
  return "go"
}
/** echipele: libere, în misiune, alocate și încă neconfirmate (așteaptă) */
export function teamTone(t: Team): Tone {
  return t.status === "liber" ? "go" : t.status === "alocat" ? "crit" : "warn"
}
