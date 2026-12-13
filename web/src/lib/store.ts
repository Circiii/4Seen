import { create } from "zustand"
import type { AuditEntry, CamState, Egress, Graph, Incident, Kpi, Mode, Risk, Scenario, Team, ZoneCoverage } from "./types"

interface State {
  ready: boolean
  online: boolean
  graph: Graph | null
  teams: Record<string, Team>
  incidents: Record<string, Incident>
  cams: Record<string, CamState>
  camIds: string[]
  risk: Risk | null
  kpi: Kpi | null
  clock: string
  scenario: Scenario | null
  audit: AuditEntry[]
  /** acoperirea zonelor cu camere live (în Live, zonele fără cameră n-au date) */
  coverage: Record<string, ZoneCoverage>
  /** prognoza există doar în Demo (are nevoie de vreme, program și vânzări) */
  forecastAvailable: boolean
  lan: string
  port: number
  httpsPort: number | null
  /** câte camere încap pe hartă, per mod (de la server) */
  maxCams: number
  /** adresa publică (tunel HTTPS), dacă serverul are una: codurile QR merg de oriunde */
  publicUrl: string | null
  /** demo = clipurile de festival și incidentele de test; live = camerele aduse de voi */
  mode: Mode
  setMode: (m: Mode) => void
  /** camera deschisă în panoul din dreapta (datele ei live) */
  camFocus: string | null
  setCamFocus: (id: string | null) => void
  focus: string | null
  /** ultimul incident nou primit (pentru sunet și animație) */
  lastNew: string | null
  /** pasul din prognoză afișat pe hartă (0 = acum, 1 = +5 min, ...) */
  fcStep: number
  /** ce arată ecranul: situația de acum sau prognoza pentru următoarea oră */
  view: "now" | "next"
  setView: (v: "now" | "next") => void
  setFcStep: (n: number) => void
  setFocus: (id: string | null) => void
  reset: () => void
}

export const useStore = create<State>((set) => ({
  ready: false,
  online: false,
  graph: null,
  teams: {},
  incidents: {},
  cams: {},
  camIds: [],
  risk: null,
  kpi: null,
  clock: "--:--",
  scenario: null,
  audit: [],
  coverage: {},
  forecastAvailable: true,
  lan: "",
  port: 0,
  httpsPort: null,
  maxCams: 6,
  publicUrl: null,
  mode: "demo",
  setMode: (m) => {
    useStore.setState({ mode: m, camFocus: null, view: "now", fcStep: 0 })
    post("/api/mode", { mode: m })
  },
  camFocus: null,
  setCamFocus: (id) => set({ camFocus: id, ...(id ? { view: "now" as const, fcStep: 0 } : {}) }),
  focus: null,
  lastNew: null,
  fcStep: 0,
  view: "now",
  setView: (v) => set(v === "now" ? { view: v, fcStep: 0 } : { view: v }),
  setFcStep: (n) => set({ fcStep: n }),
  setFocus: (id) => set({ focus: id }),
  reset: () => set({ incidents: {}, focus: null, lastNew: null }),
}))

export const post = (url: string, body?: unknown) =>
  fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}) })

type Msg =
  | { t: "state"; clock: string; scenario: Scenario; teams: Record<string, Team>; cams: Record<string, CamState>; kpi: Kpi; mode?: Mode; coverage?: Record<string, ZoneCoverage>; forecast_available?: boolean }
  | ({ t: "risk" } & Risk)
  | { t: "incident"; i: Incident }
  | { t: "audit"; e: AuditEntry }
  | { t: "incidents"; mode: Mode; list: Incident[] }
  | { t: "egress"; e: Egress }

function onMsg(d: Msg) {
  if (d.t === "state") {
    const cams = d.cams || {}
    useStore.setState((s) => ({
      clock: d.clock,
      scenario: d.scenario,
      teams: d.teams,
      cams,
      camIds: Object.keys(cams),
      kpi: d.kpi,
      coverage: d.coverage ?? {},
      forecastAvailable: d.forecast_available ?? true,
      ...(d.forecast_available === false && s.view === "next" ? { view: "now" as const, fcStep: 0 } : {}),
      ...(d.mode && d.mode !== s.mode ? { mode: d.mode, camFocus: null } : {}),
      ...(s.camFocus && !cams[s.camFocus] ? { camFocus: null } : {}),
    }))
  } else if (d.t === "risk") {
    const { t: _t, ...risk } = d
    void _t
    useStore.setState({ risk })
  } else if (d.t === "incident") {
    useStore.setState((s) => {
      // un incident din celălalt mod (rămas pe drum la comutare) nu intră în listă
      if (d.i.mode && d.i.mode !== s.mode) return {}
      const isNew = !s.incidents[d.i.id]
      return {
        incidents: { ...s.incidents, [d.i.id]: d.i },
        ...(isNew ? { focus: d.i.id, lastNew: d.i.id, fcStep: 0, view: "now" as const, camFocus: null } : {}),
      }
    })
  } else if (d.t === "egress") {
    // planul de evacuare refăcut imediat după un incident nou sau închis
    useStore.setState((s) => (s.risk ? { risk: { ...s.risk, egress: d.e } } : {}))
  } else if (d.t === "incidents") {
    // după schimbarea modului sau reset, serverul trimite lista completă a modului curent
    const incidents: Record<string, Incident> = {}
    for (const i of d.list) incidents[i.id] = i
    useStore.setState((s) => ({ incidents, focus: s.focus && incidents[s.focus] ? s.focus : null }))
  } else if (d.t === "audit") {
    // resetul demo-ului golește incidentele pe toate ecranele (și pe telefoane)
    const wipe = d.e.msg === "Reset demo"
    useStore.setState((s) => ({ audit: [d.e, ...s.audit].slice(0, 200), ...(wipe ? { incidents: {}, focus: null, fcStep: 0 } : {}) }))
  }
}

function connect() {
  const proto = location.protocol === "https:" ? "wss" : "ws"
  const ws = new WebSocket(`${proto}://${location.host}/ws`)
  ws.onopen = () => useStore.setState({ online: true })
  ws.onmessage = (m) => onMsg(JSON.parse(m.data))
  ws.onclose = () => {
    useStore.setState({ online: false })
    setTimeout(connect, 1000)
  }
}

export async function boot() {
  for (;;) {
    try {
      const d = await (await fetch("/api/init")).json()
      const incidents: Record<string, Incident> = {}
      for (const i of d.incidents as Incident[]) incidents[i.id] = i
      useStore.setState({
        ready: true,
        graph: d.graph,
        teams: d.teams,
        incidents,
        cams: d.cams || {},
        camIds: d.cam_ids,
        risk: d.risk,
        kpi: d.kpi,
        clock: d.clock,
        scenario: d.scenario,
        audit: [...(d.audit as AuditEntry[])].reverse(),
        lan: d.lan,
        port: d.port,
        httpsPort: d.https_port ?? null,
        maxCams: d.cfg?.max_cams ?? 6,
        publicUrl: d.public_url ?? null,
        mode: d.mode ?? "demo",
        coverage: d.coverage ?? {},
        forecastAvailable: d.forecast_available ?? d.risk?.forecast_available ?? true,
      })
      break
    } catch {
      await new Promise((r) => setTimeout(r, 1500))
    }
  }
  connect()
}
