'use client'

import { useState } from 'react'
import { RobotSim } from '@/components/robot-sim'

const HAZARDS = [['Wet floor', 18, 72], ['Open cable', 70, 80], ['Blocked exit', 85, 38], ['Unstable stack', 33, 35]] as const
const btn = 'border border-border bg-card px-4 py-2 text-sm hover:border-accent'

function HazardHunt() {
  const [found, setFound] = useState<string[]>([])
  return <>
    <div className="relative h-64 overflow-hidden bg-muted [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:32px_32px]">
      {HAZARDS.map(([name, x, y]) => <button key={name} onClick={() => setFound(f => f.includes(name) ? f : [...f, name])} style={{ left: `${x}%`, top: `${y}%` }} aria-label={found.includes(name) ? name : 'Inspect object'}
        className={`absolute -translate-x-1/2 -translate-y-1/2 border px-2 py-1 text-xs ${found.includes(name) ? 'border-accent bg-accent text-background' : 'h-8 w-8 rotate-45 border-muted-foreground bg-card'}`}>{found.includes(name) ? name : ''}</button>)}
    </div>
    <p className="mt-3 text-sm" aria-live="polite">{found.length} of {HAZARDS.length} hazards found. <button onClick={() => setFound([])} className="underline">Reset</button></p>
  </>
}

// Isometric block model, ordered bottom to top
const BLOCKS = Array.from({ length: 4 }, (_, z) => Array.from({ length: 25 }, (_, i) => ({ x: i % 5, y: Math.floor(i / 5), z }))).flat()
  .filter(b => Math.abs(b.x - 2) + Math.abs(b.y - 2) <= 4 - b.z)

function Pipeline() {
  const [run, setRun] = useState({ id: 0, fast: false })
  const total = run.fast ? 0.05 : 6
  return <>
    <svg key={run.id} viewBox="0 0 300 220" className="h-64 w-full bg-muted" role="img" aria-label="Block model loading layer by layer">
      {BLOCKS.map((b, i) => {
        const x = 150 + (b.x - b.y) * 24, y = 90 + (b.x + b.y) * 12 - b.z * 24
        return <g key={i} style={run.id ? { animation: `drop ${run.fast ? 0.05 : 0.3}s ${(i / BLOCKS.length) * total}s both` } : { opacity: 0.15 }} stroke="var(--background)">
          <path d={`M${x} ${y}l24 12-24 12-24-12z`} fill="var(--accent)" />
          <path d={`M${x - 24} ${y + 12}l24 12v24l-24-12z`} fill="#2b8f86" />
          <path d={`M${x + 24} ${y + 12}l-24 12v24l24-12z`} fill="#1d655f" />
        </g>
      })}
    </svg>
    <div className="mt-3 flex flex-wrap gap-2">
      <button className={btn} onClick={() => setRun(r => ({ id: r.id + 1, fast: false }))}>Load with old pipeline</button>
      <button className={btn} onClick={() => setRun(r => ({ id: r.id + 1, fast: true }))}>Load with new pipeline</button>
    </div>
    <p className="mt-3 text-sm" aria-live="polite">{!run.id ? 'My optimisation took a 3D data workflow from 1–5 minutes to 1–2 seconds.' : run.fast ? 'New: 1–2 seconds.' : 'Old: 1–5 minutes.'} <span className="text-muted-foreground">Illustration, about 30 times faster than real time.</span></p>
  </>
}

const DEMOS = [['Load a 3D model', Pipeline], ['Spot the hazards', HazardHunt], ['Drive the soil robot', RobotSim]] as const

export function Playground() {
  const [active, setActive] = useState(0)
  const Demo = DEMOS[active][1]
  return <section id="playground" className="border-b border-border"><div className="mx-auto max-w-4xl px-5 py-24">
    <h2 className="text-4xl font-semibold tracking-tight">Try my work</h2>
    <p className="mt-3 text-muted-foreground">Small browser demos based on my projects. They are simplified and use made-up data.</p>
    <div className="my-8 flex flex-wrap gap-2">{DEMOS.map(([name], i) => <button key={name} aria-pressed={i === active} onClick={() => setActive(i)} className={i === active ? 'bg-accent px-4 py-2 text-sm font-semibold text-background' : btn}>{name}</button>)}</div>
    <div className="hud min-w-0 border border-border bg-card p-5"><Demo /></div>
  </div></section>
}
