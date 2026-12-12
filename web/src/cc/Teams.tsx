import { useStore } from "@/lib/store"
import { ROLE } from "@/lib/format"
import type { Team, TeamStatus } from "@/lib/types"

const ORDER: Record<string, number> = { medic: 0, sec: 1, steward: 2 }
const STATUS: Record<TeamStatus, [string, string]> = {
  liber: ["Liber", "text-ink-3"],
  alocat: ["Așteaptă", "text-warn"],
  "în drum": ["În drum", "text-go"],
  "la fața locului": ["Ajuns", "text-go"],
  repoziționare: ["Se mută", "text-go"],
}

export function Teams() {
  const teams = useStore((s) => s.teams)
  const list = Object.values(teams).sort((a, b) => ORDER[a.type] - ORDER[b.type] || a.id.localeCompare(b.id))
  const free = list.filter((t) => t.status === "liber").length

  return (
    <section className="shrink-0 border-t border-edge px-3 pt-3 pb-3" aria-label="Echipe">
      <h2 className="flex items-baseline justify-between px-1 pb-2 text-[13px] font-semibold">
        Echipe
        <span className="font-normal text-ink-3 tnum">
          {free} libere din {list.length}
        </span>
      </h2>
      <ul className="grid grid-cols-2 gap-1">
        {list.map((t) => (
          <TeamCell key={t.id} t={t} />
        ))}
      </ul>
    </section>
  )
}

function TeamCell({ t }: { t: Team }) {
  const inc = useStore((s) => (t.incident ? s.incidents[t.incident] : undefined))
  const nodes = useStore((s) => s.graph!.nodes)
  const setFocus = useStore((s) => s.setFocus)
  const busy = t.status !== "liber"
  const where = inc ? inc.zone_name : nodes[t.node]?.name ?? ""
  const [label, tone] = STATUS[t.status]

  return (
    <li>
      <button
        disabled={!inc}
        onClick={() => inc && setFocus(inc.id)}
        className="flex h-11 w-full items-center gap-2.5 rounded-md px-1.5 text-left enabled:hover:bg-s2"
      >
        <span
          className={`grid h-6 w-7 shrink-0 place-items-center rounded-md font-mono text-[11px] font-semibold ${
            busy ? "bg-go text-black" : "bg-s3 text-ink"
          }`}
        >
          {t.id}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="flex items-baseline justify-between gap-2 text-[12.5px]">
            {ROLE[t.type]}
            <span className={`shrink-0 text-[11.5px] ${tone}`}>{label}</span>
          </span>
          <span className="block truncate text-[11.5px] text-ink-3">{where}</span>
        </span>
      </button>
    </li>
  )
}
