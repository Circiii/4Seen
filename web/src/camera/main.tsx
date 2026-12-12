import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@/index.css"
import "../team/fonts.css"
import { CameraApp } from "./CameraApp"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CameraApp />
  </StrictMode>
)
