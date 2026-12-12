import { useEffect, useRef } from "react"

/**
 * Imaginea live. Serverul trimite pe /ws/view/{id}?ack=1 cel mai nou cadru (cu detecțiile ultimei analize desenate
 * peste) și așteaptă confirmarea noastră înainte de următorul: un singur cadru pe drum, deci nu se adună întârziere.
 * Confirmăm imediat ce cadrul a sosit, iar decodarea merge în paralel cu următorul transfer; dacă decodarea rămâne în
 * urmă, desenăm doar cel mai nou cadru. Dacă serverul nu are /ws/view, cerem cadre de la /snap.
 */
export function LiveImg({
  id,
  alt,
  className,
  onSize,
}: {
  id: string
  alt: string
  className: string
  /** dimensiunea cadrului, la prima imagine și când se schimbă */
  onSize?: (w: number, h: number) => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sizeRef = useRef(onSize)
  useEffect(() => {
    sizeRef.current = onSize
  })
  useEffect(() => {
    let alive = true
    let ws: WebSocket | null = null
    let fails = 0
    let busy = false
    let next: Blob | null = null

    const show = async (b: Blob) => {
      if (busy) {
        next = b // îl desenăm după cel curent; cele dintre ele se sar
        return
      }
      busy = true
      await draw(b)
      busy = false
      if (next) {
        const n = next
        next = null
        show(n)
      }
    }

    const draw = async (b: Blob) => {
      try {
        const bmp = await createImageBitmap(b)
        const c = ref.current
        if (c && alive) {
          if (c.width !== bmp.width || c.height !== bmp.height) {
            c.width = bmp.width
            c.height = bmp.height
            sizeRef.current?.(bmp.width, bmp.height)
          }
          c.getContext("2d")!.drawImage(bmp, 0, 0)
        }
        bmp.close()
      } catch {
        // cadru stricat: îl ignorăm
      }
    }

    const poll = async () => {
      while (alive) {
        const t0 = performance.now()
        try {
          const r = await fetch(`/snap/${id}`, { cache: "no-store" })
          if (r.status === 200 && alive) await draw(await r.blob())
        } catch {
          // serverul repornește: încercăm din nou
        }
        await new Promise((res) => setTimeout(res, Math.max(20, 70 - (performance.now() - t0))))
      }
    }

    const open = () => {
      const proto = location.protocol === "https:" ? "wss" : "ws"
      let got = false
      const sock = new WebSocket(`${proto}://${location.host}/ws/view/${id}?ack=1`)
      ws = sock
      sock.binaryType = "blob"
      sock.onmessage = (m) => {
        got = true
        fails = 0
        if (sock.readyState === WebSocket.OPEN) sock.send("ok")
        if (m.data instanceof Blob) show(m.data)
      }
      sock.onclose = (e) => {
        if (!alive) return
        if (e.code === 4004) {
          setTimeout(open, 2000) // camera încă nu are imagine sau a fost scoasă
          return
        }
        if (!got) fails++
        if (fails >= 3) poll() // server fără /ws/view
        else setTimeout(open, 800)
      }
    }
    open()

    return () => {
      alive = false
      ws?.close()
    }
  }, [id])
  return <canvas ref={ref} role="img" aria-label={alt} className={className} />
}
