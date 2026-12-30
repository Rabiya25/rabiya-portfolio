'use client'

import { useEffect, useRef } from 'react'

// Full-page wireframe room that moves with the pointer and scroll
export function SpatialRoom() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current, g = c?.getContext('2d')
    if (!c || !g || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let mx = 0, my = 0, frame = 0
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
    addEventListener('pointermove', move)
    const draw = (t: number) => {
      const w = (c.width = innerWidth), h = (c.height = innerHeight)
      const cx = w / 2 - mx * 120, cy = h / 2 - my * 90
      g.strokeStyle = '#4ad6c4'
      for (let i = 0; i < 14; i++) {
        const z = (i - ((scrollY * 0.004 + t * 0.00015) % 1) + 1) / 14
        const s = 0.08 / z
        g.globalAlpha = Math.max(0, 0.22 * (1 - z))
        g.strokeRect(cx - w * s, cy - h * s, w * s * 2, h * s * 2)
      }
      g.globalAlpha = 0.07
      for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1]]) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + x * w, cy + y * h); g.stroke() }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
