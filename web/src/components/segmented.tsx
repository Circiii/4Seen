import { useId, type ReactNode } from "react"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"

export interface SegmentedOption<T extends string> {
  value: T
  label: ReactNode
  /** culoarea segmentului activ */
  tone?: "ink" | "go" | "crit" | "next"
}

const TONE = {
  ink: "bg-ink text-bp-bg",
  go: "bg-go text-[#04140a]",
  crit: "bg-crit text-white",
  next: "bg-next text-[#1a0420]",
}

/** Comutator cu segmente dreptunghiulare; fundalul activ alunecă între opțiuni. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  className,
}: {
  value: T
  onChange: (v: T) => void
  options: SegmentedOption<T>[]
  label: string
  className?: string
}) {
  const id = useId()
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("relative flex h-8 items-stretch rounded-[8px] border border-edge bg-s1 p-[3px]", className)}
    >
      {options.map((o) => {
        const on = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => !on && onChange(o.value)}
            className={cn(
              "relative z-0 flex items-center gap-1.5 rounded-[5px] px-3 text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-200",
              on ? TONE[o.tone ?? "ink"].split(" ")[1] : "text-ink-2 hover:text-ink",
            )}
          >
            {on && (
              <motion.span
                layoutId={`seg-${id}`}
                className={cn("absolute inset-0 -z-10 rounded-[5px]", TONE[o.tone ?? "ink"].split(" ")[0])}
                transition={{ type: "spring", stiffness: 520, damping: 40, mass: 0.7 }}
              />
            )}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
