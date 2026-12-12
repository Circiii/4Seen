import { create } from "zustand"

/** starea interfeței care nu vine de la server: ce e deschis peste hartă */
export type NavTab = "map" | "cams" | "teams" | "forecast" | "log"
export type Filter = "medic" | "securitate" | "steward" | "cam"

interface UI {
  /** camera deschisă pe tot ecranul („wall” = toate camerele), sau nimic */
  cctv: string | null
  /** jurnalul de evenimente deschis */
  journal: boolean
  /** filtrul din coloana stângă (tipul de echipă sau camerele) */
  filter: Filter
  setCctv: (id: string | null) => void
  setJournal: (open: boolean) => void
  setFilter: (f: Filter) => void
}

export const useUI = create<UI>((set) => ({
  cctv: null,
  journal: false,
  filter: "cam",
  setCctv: (cctv) => set({ cctv }),
  setJournal: (journal) => set({ journal }),
  setFilter: (filter) => set({ filter }),
}))
