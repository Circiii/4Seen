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
  /** progresul pe segmentul curent al rutei (0–1), pentru ETA rămas */
  leg_t?: number
}

export type IncType = "CĂDERE" | "CONFLICT" | "CONTRA-FLUX" | "TURBULENȚĂ" | "DENSITATE" | "AJUTOR"
export type IncStatus = "nou" | "alocat" | "în drum" | "la fața locului" | "rezolvat" | "fără echipă liberă" | "fals pozitiv" | "anulat"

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
  /** false = alertă automată pe care operatorul încă n-a confirmat-o */
  confirmed?: boolean
  t_confirm?: number | null
  t_close?: number | null
  closed_by?: string | null
  close_reason?: string | null
  team_was?: string
  /** încrederea detectorului, 0–1 (null la incidentele de test) */
  confidence?: number | null
  mode?: Mode
  /** detecții repetate unite în acest incident */
  hits?: number
  t_last?: number
  eta?: number
  naive_eta?: number | null
  naive_path?: string[] | null
  alts?: { team: string; eta: number }[]
  /** echipa cea mai apropiată ca distanță, când nu e cea trimisă (ar ajunge mai târziu, prin mulțime) */
  nearest?: { team: string; m: number; eta: number; naive_eta: number } | null
  /** rutele recalculate pe drum: de ce și cât s-a câștigat (negativ = ocol mai lung, dar sigur) */
  reroutes?: Reroute[]
}

export interface Reroute { ts: number; why: string; gain_s: number; reason: "incident" | "densitate"; skip: string[]; old_path: string[] }

// ---------- evacuarea pe zone (evacuare.py) ----------
export interface EgressSplit { exit: string; exit_name: string; people: number; share: number; path: string[]; walk_s: number; queue_s: number; clearance_s: number; meters: number }
export interface EgressZone {
  name: string
  node: string
  people: number
  dens: number
  /** nivelul de serviciu Fruin pentru mers (A liber … F blocaj) */
  los: "A" | "B" | "C" | "D" | "E" | "F"
  in_danger: boolean
  exit: string | null
  exit_name: string | null
  path: string[]
  splits: EgressSplit[]
  walk_s: number | null
  queue_s: number | null
  clearance_s: number | null
  meters: number
  bottleneck: { id: string; kind: "exit" | "edge"; name: string; min: number } | null
  led: string
  steward: string
  /** în Live: densitatea vine de la o cameră (altfel e cea tipică a zonei) */
  measured?: boolean
}
export interface EgressExit { name: string; width: number; ppm: number; people: number; queue_s: number; assumed: boolean; x: number; y: number; open: boolean }
export interface EgressDanger { id: string | null; x: number; y: number; r: number; type: IncType | null; zone: string | null; zone_name: string | null; label: string }
export interface Egress {
  zones: Record<string, EgressZone>
  exits: Record<string, EgressExit>
  people: number
  total_s: number | null
  baseline_s?: number | null
  changed?: string[]
  bottleneck: { id: string; kind: "exit" | "edge"; name: string; people: number; ppm: number; min: number } | null
  width_m: number
  need_width_m: number
  dangers: EgressDanger[]
  closed: [string, string][]
  flow_ppm: number
  mode?: Mode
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
  /** primele secunde după conectare: nu se dau alerte */
  warming?: boolean
  /** secunde de la ultimul cadru primit */
  signal_age?: number | null
  connected?: boolean | null
  /** câți m² de teren cuprinde cadrul (pentru densitate) */
  view_area_m2?: number
  /** poziția camerei pe hartă (unități de hartă), direcția (grade, 0 = dreapta, în sensul acelor) și unghiul de vedere */
  pos?: [number, number] | null
  heading?: number | null
  fov?: number | null
  /** true = poziția pusă de operator */
  placed?: boolean
  bad_frames?: number
}

export type Mode = "demo" | "live"

export interface Kpi {
  incidente: number
  active: number
  detect_to_assign: number | null
  assign_to_accept: number | null
  eta_mediu: number | null
  castig_ruta: number | null
  fals_pozitive?: number
  confirmate?: number
}

export interface Scenario {
  day: { tmax: number; hum: number; headliner_min: number }
  t_min: number
  speed: number
  running: boolean
}

export interface RiskZone {
  /** null în Live: riscul vine din ce măsoară camera, nu din model */
  lam: number | null
  /** null = fără date (nicio cameră live pe zonă) */
  level: 0 | 1 | 2 | 3 | null
  top: { f: string; v: number; val: number }[]
  dens: number | null
  people: number | null
  covered?: boolean
  cams?: string[]
  source?: "camera" | "scenariu" | null
}
export interface ZoneCoverage {
  covered: boolean
  density: number | null
  people: number | null
  cams: string[]
  source: "camera" | "scenariu" | null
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
  forecast_available?: boolean
  mode?: Mode
  /** planul de evacuare pe zone, refăcut la 2 s și la fiecare incident */
  egress?: Egress
}

export interface AuditEntry { ts: number; clock: string; msg: string; kind: string; ref?: string | null; id?: number; actor?: string; cat?: string; mode?: Mode; cam?: string | null }

/** incidentele închise: nu mai cer nimic de la nimeni */
export const CLOSED: ReadonlySet<IncStatus> = new Set<IncStatus>(["rezolvat", "fals pozitiv", "anulat"])
