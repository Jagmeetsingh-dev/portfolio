import { useEffect, useRef } from 'react'

/**
 * Static, sparse, monochrome star field.
 * Drawn once per layout — no animation, twinkle, parallax, or movement.
 * Exists purely to give the pure-black hero a sense of infinite depth.
 */
export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const render = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      // Very sparse: a low star density keeps it feeling like deep space.
      const count = Math.min(90, Math.floor((w * h) / 22000))
      for (let i = 0; i < count; i++) {
        const x = Math.random() * w
        const y = Math.random() * h
        // Mostly tiny; a few marginally larger to suggest distance.
        const r = Math.random() < 0.88 ? Math.random() * 0.7 + 0.25 : Math.random() * 1.1 + 0.7
        const alpha = Math.random() * 0.45 + 0.2
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.fill()
      }
    }

    render()
    // Re-layout on resize only — this is a reposition, not an animation.
    window.addEventListener('resize', render)
    return () => window.removeEventListener('resize', render)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
