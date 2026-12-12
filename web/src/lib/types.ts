export type Pt = [number, number]

export interface GraphNode { x: number; y: number; name: string }
export interface Zone { name: string; type: string; poly: Pt[]; area: number }
export interface Stage { name: string; rect: [number, number, number, number] }
export interface Graph {
  nodes: Record<string, GraphNode>
  edges: { a: string; b: string; zone: string | null }[]
  zones: Record<string, Zone>
  stages: Stage[]
}

export type TeamType = "medic" | "sec" | "steward"
export type TeamStatus = "liber" | "alocat" | "în drum" | "la fața locului" | "repoziționare"

export interface Team {
  id: string
  type: TeamType
  name: string
  node: string
  x: number
  y: number
  status: TeamStatus
  incident: string | null
  path?: string[] | null
  leg_i?: number
}

export type IncType = "CĂDERE" | "CONFLICT" | "CONTRA-FLUX" | "TURBULENȚĂ" | "DENSITATE"
export type IncStatus = "nou" | "alocat" | "în drum" | "la fața locului" | "rezolvat" | "fără echipă liberă"

export interface RouteLeg { a: string; b: string; secs: number; m: number; zone: string | null }
export interface Route { path: string[]; secs: number; meters: number; crowd_m: number; legs: RouteLeg[] }

export interface Incident {
  id: string
  type: IncType
  zone: string
  zone_name: string
  camera: string | null
  ts: number
  clock: string
  detail: string
  x: number
  y: number
  status: IncStatus
  team: string | null
  route: Route | null
  clip: string | null
  thumb?: string
  clip_note?: string
  caption?: string
  note?: string
  sev: number
  simulated: boolean
  t_detect: number
  t_assign: number | null
  t_accept: number | null
  t_arrive: number | null
  t_resolve: number | null
  eta?: number
  naive_eta?: number | null
  naive_path?: string[] | null
  alts?: { team: string; eta: number }[]
}

export interface CamState {
  zone: string
  fps: number
  persons: number
  status: string
  turb: number
  direction: string
  count?: number
  /** demo = clip din demo; phone / webcam / link = sursă live adăugată de voi */
  kind?: "demo" | "phone" | "webcam" | "link"
  label?: string
  /** persoane pe m² în cadru */
  density?: number
  /** sensul dominant de mișcare, în grade (0 = dreapta, 90 = jos); null dacă nu se mișcă nimic clar */
  flow?: number | null
}

export type Mode = "demo" | "live"

export interface Kpi {
  incidente: number
  active: number
  detect_to_assign: number | null
  assign_to_accept: number | null
  eta_mediu: number | null
  castig_ruta: number | null
}

export interface Scenario {
  day: { tmax: number; hum: number; headliner_min: number }
  t_min: number
  speed: number
  running: boolean
}

export interface RiskZone {
  lam: number
  level: 0 | 1 | 2 | 3
  top: { f: string; v: number; val: number }[]
  dens: number
  people: number
}

export interface Rec {
  id: string
  team: string
  to: string
  zone: string
  peak: number
  in_min: number
  eta_now: number
  text: string
}

export interface RiskMeta {
  n_train?: number
  auc_model?: number
  auc_baseline?: number
  deviance_castig_pct?: number
}

export interface Risk {
  zones: Record<string, RiskZone>
  forecast: Record<string, number[]>
  steps?: number[]
  recs: Rec[]
  meta: RiskMeta
}

export interface AuditEntry { ts: number; clock: string; msg: string; kind: string; ref?: string | null }
