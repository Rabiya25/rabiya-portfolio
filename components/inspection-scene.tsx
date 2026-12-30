'use client'

import { useEffect, useRef, useState } from 'react'

const COUNT = 700
// Illustrative field only: no real measurement data
const POINTS = Array.from({ length: COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / COUNT, r = Math.sqrt(1 - y * y), a = i * 2.399963
  const x = Math.cos(a) * r, z = Math.sin(a) * r
  const spot = (px: number, py: number, pz: number) => Math.exp(-((x - px) ** 2 + (y - py) ** 2 + (z - pz) ** 2) * 4)
  return { x, y, z, v: Math.min(1, 0.12 + spot(0.7, 0.3, 0.65) + 0.7 * spot(-0.8, -0.4, -0.45)) }
})

export function InspectionScene() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = useRef({ yaw: 0.5, pitch: 0.35, drag: false, x: 0, y: 0 })
  const [threshold, setThreshold] = useState(10)
  const [scale, setScale] = useState(100)
  const [vectors, setVectors] = useState(false)

  useEffect(() => {
    const el = canvas.current, ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    const draw = () => {
      const size = el.clientWidth, dpr = window.devicePixelRatio || 1
      if (el.width !== Math.round(size * dpr)) el.width = el.height = Math.round(size * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      const v = view.current
      if (!v.drag && !still) v.yaw += 0.003
      const project = (x: number, y: number, z: number) => {
        const X = x * Math.cos(v.yaw) + z * Math.sin(v.yaw), Z = z * Math.cos(v.yaw) - x * Math.sin(v.yaw)
        const Y = y * Math.cos(v.pitch) - Z * Math.sin(v.pitch), D = y * Math.sin(v.pitch) + Z * Math.cos(v.pitch)
        const s = 3 / (3 - D)
        return { sx: size / 2 + X * s * size * 0.28, sy: size / 2 - Y * s * size * 0.28, d: D, s }
      }
      // wireframe block standing in for the collimator model
      ctx.strokeStyle = '#8ea2c4'
      ctx.lineWidth = 1
      for (const h of [-0.12, 0.12]) for (let k = -4; k <= 4; k++) {
        for (const [a, b] of [[[k / 10, -0.4], [k / 10, 0.4]], [[-0.4, k / 10], [0.4, k / 10]]]) {
          const p = project(a[0], h, a[1]), q = project(b[0], h, b[1])
          ctx.globalAlpha = 0.35
          ctx.beginPath(); ctx.moveTo(p.sx, p.sy); ctx.lineTo(q.sx, q.sy); ctx.stroke()
        }
      }
      for (const point of POINTS) {
        if (point.v * 100 < threshold) continue
        const k = scale / 100
        const p = project(point.x * k, point.y * k, point.z * k)
        ctx.globalAlpha = 0.35 + 0.3 * (p.d + 1)
        ctx.fillStyle = `hsl(${220 - point.v * 200} 85% 62%)`
        if (vectors) {
          const q = project(point.x * k * (1 + point.v * 0.35), point.y * k * (1 + point.v * 0.35), point.z * k * (1 + point.v * 0.35))
          ctx.strokeStyle = ctx.fillStyle
          ctx.beginPath(); ctx.moveTo(p.sx, p.sy); ctx.lineTo(q.sx, q.sy)
          const angle = Math.atan2(q.sy - p.sy, q.sx - p.sx)
          for (const side of [-0.5, 0.5]) { ctx.moveTo(q.sx, q.sy); ctx.lineTo(q.sx - 6 * Math.cos(angle + side), q.sy - 6 * Math.sin(angle + side)) }
          ctx.stroke()
        }
        ctx.beginPath(); ctx.arc(p.sx, p.sy, (1.2 + point.v * 2.4) * p.s, 0, Math.PI * 2); ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [threshold, scale, vectors])

  const turn = (dx: number, dy: number) => {
    view.current.yaw += dx
    view.current.pitch = Math.max(-1.2, Math.min(1.2, view.current.pitch + dy))
  }

  return (
    <figure className="w-full">
      <canvas ref={canvas} tabIndex={0} role="img" aria-label="Rotatable 3D point field around a collimator model. Drag or use arrow keys to rotate."
        className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={e => { Object.assign(view.current, { drag: true, x: e.clientX, y: e.clientY }); e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={e => { const v = view.current; if (!v.drag) return; turn((e.clientX - v.x) * 0.01, (e.clientY - v.y) * 0.01); v.x = e.clientX; v.y = e.clientY }}
        onPointerUp={() => { view.current.drag = false }}
        onPointerCancel={() => { view.current.drag = false }}
        onKeyDown={e => { const k: Record<string, [number, number]> = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.15], ArrowDown: [0, 0.15] }; if (k[e.key]) { e.preventDefault(); turn(...k[e.key]) } }} />
      <label className="flex items-center gap-4 text-sm">Threshold
        <input type="range" min="0" max="80" value={threshold} onChange={e => setThreshold(Number(e.target.value))} className="flex-1 accent-[var(--accent)]" />
      </label>
      <label className="mt-2 flex items-center gap-4 text-sm">Scale
        <input type="range" min="60" max="130" value={scale} onChange={e => setScale(Number(e.target.value))} className="flex-1 accent-[var(--accent)]" />
      </label>
      <button type="button" aria-pressed={vectors} onClick={() => setVectors(v => !v)} className="mt-3 border border-border bg-card px-4 py-2 text-sm hover:border-accent">{vectors ? 'Hide vectors' : 'Show vectors'}</button>
      <figcaption className="mt-2 text-xs text-muted-foreground">Drag to rotate. A browser demo inspired by my thesis, using made-up data.</figcaption>
    </figure>
  )
}
