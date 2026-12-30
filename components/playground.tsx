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

function Pipeline() {
  const [run, setRun] = useState(0)
  return <>
    <div className="flex h-64 flex-col justify-center gap-8">
      {[['Before: 1–5 minutes', 6], ['After: 1–2 seconds', 0.05]].map(([label, s]) => <div key={label}>
        <p className="mb-2 text-sm">{label}</p>
        <div className="h-4 bg-muted"><div key={run} className="h-full origin-left bg-accent" style={run ? { animation: `fill ${s}s linear both` } : { transform: 'scaleX(0)' }} /></div>
      </div>)}
    </div>
    <button className={btn} onClick={() => setRun(r => r + 1)}>Run both</button>
    <p className="mt-3 text-sm text-muted-foreground">Replayed about 30 times faster than real time.</p>
  </>
}

const DEMOS = [['Speed up the pipeline', Pipeline], ['Spot the hazards', HazardHunt], ['Drive the soil robot', RobotSim]] as const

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
