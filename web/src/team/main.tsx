import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { MotionConfig } from "motion/react"

import "@/index.css"
import "./fonts.css"
import { boot } from "@/lib/store"
import { TeamApp } from "./TeamApp"

boot()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <TeamApp />
    </MotionConfig>
  </StrictMode>
)
