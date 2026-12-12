import { cn } from "@/lib/utils"
import { motion, useReducedMotion } from "motion/react"
import { type ReactNode, useCallback, useId, useState } from "react"

/**
 * Tab-uri cu indicator care alunecă (Animated Tabs, smoothui / 21st.dev), adaptate la sticla din referință:
 * containerul e o pastilă fumurie, tabul ales e pastila deschisă `pill-on`.
 */
export interface AnimatedTabsProps<T extends string = string> {
  activeTab?: T
  className?: string
  tabClassName?: string
  defaultTab?: T
  layoutId?: string
  onChange?: (tabId: T) => void
  tabs: { id: T; label: ReactNode; icon?: ReactNode; title?: string }[]
  variant?: "underline" | "pill" | "segment" | "bare"
  "aria-label"?: string
}

const SPRING = { bounce: 0.05, duration: 0.25, type: "spring" as const }

export default function AnimatedTabs<T extends string = string>({
  tabs,
  activeTab: controlledActiveTab,
  defaultTab,
  onChange,
  variant = "pill",
  layoutId: customLayoutId,
  className,
  tabClassName,
  "aria-label": ariaLabel,
}: AnimatedTabsProps<T>) {
  const shouldReduceMotion = useReducedMotion()
  const generatedId = useId()
  const layoutId = customLayoutId ?? `animated-tabs-${generatedId}`

  const [internalActiveTab, setInternalActiveTab] = useState<T | "">(defaultTab ?? tabs[0]?.id ?? "")

  const isControlled = controlledActiveTab !== undefined
  const activeTab = isControlled ? controlledActiveTab : internalActiveTab

  const handleTabChange = useCallback(
    (tabId: T) => {
      if (!isControlled) setInternalActiveTab(tabId)
      onChange?.(tabId)
    },
    [isControlled, onChange],
  )

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, currentIndex: number) => {
      let newIndex: number
      if (event.key === "ArrowRight") newIndex = (currentIndex + 1) % tabs.length
      else if (event.key === "ArrowLeft") newIndex = (currentIndex - 1 + tabs.length) % tabs.length
      else if (event.key === "Home") newIndex = 0
      else if (event.key === "End") newIndex = tabs.length - 1
      else return
      event.preventDefault()
      const newTab = tabs[newIndex]
      if (newTab) {
        handleTabChange(newTab.id)
        document.getElementById(`${layoutId}-tab-${newTab.id}`)?.focus()
      }
    },
    [tabs, handleTabChange, layoutId],
  )

  return (
    <div
      aria-label={ariaLabel ?? "Tabs"}
      role="tablist"
      className={cn(
        "relative inline-flex",
        variant === "underline" && "gap-1 border-b border-edge",
        variant === "pill" && "glass-pill gap-0.5 p-1",
        variant === "segment" && "glass-pill gap-0 p-1",
        variant === "bare" && "gap-1",
        className,
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.id
        return (
          <button
            aria-selected={isActive}
            className={cn(
              "relative z-10 flex cursor-pointer items-center justify-center gap-2 px-4 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
              "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              variant === "underline" ? "rounded-t-md" : "rounded-full",
              variant === "segment" && "flex-1",
              isActive ? "text-ink" : "text-ink-2 hover:text-ink",
              tabClassName,
            )}
            id={`${layoutId}-tab-${tab.id}`}
            key={tab.id}
            title={tab.title}
            onClick={() => handleTabChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            role="tab"
            tabIndex={isActive ? 0 : -1}
            type="button"
          >
            {isActive && (
              <motion.span
                className={cn(
                  "absolute",
                  variant === "underline" ? "right-0 -bottom-px left-0 h-0.5 bg-ink" : "pill-on inset-0",
                )}
                layout
                layoutId={layoutId}
                style={{ originY: "0px" }}
                transition={shouldReduceMotion ? { duration: 0 } : SPRING}
              />
            )}
            {tab.icon ? <span className="relative z-10 flex">{tab.icon}</span> : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
