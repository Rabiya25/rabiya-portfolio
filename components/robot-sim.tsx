'use client'

import { useState } from 'react'

const btn = 'border border-border bg-card px-4 py-2 text-sm hover:border-accent'
// Thresholds from the project: from 0 water, 370 humid, 600 dry, 1000 not in soil
const classify = (v: number) => v < 370 ? 'Water' : v < 600 ? 'Humid' : v < 1000 ? 'Dry' : 'Not in soil'

export function RobotSim() {
  const [s, setS] = useState({ x: 2, y: 2, down: false })
  const [log, setLog] = useState(['HC-08 connected (simulated)'])
  const act = (key: string) => {
    const moves: Record<string, [number, number, string]> = { w: [0, -1, 'FORWARD'], s: [0, 1, 'BACK'], a: [-1, 0, 'LEFT'], d: [1, 0, 'RIGHT'] }
    let line = ''
    if (moves[key]) {
      const [dx, dy, name] = moves[key]
      if (s.down) line = 'Raise the arm before driving'
      else { setS({ ...s, x: Math.max(0, Math.min(6, s.x + dx)), y: Math.max(0, Math.min(4, s.y + dy)) }); line = `Going ${name}` }
    } else if (key === 'q' || key === 'e') { setS({ ...s, down: key === 'q' }); line = key === 'q' ? 'Lowering arm' : 'Retracting arm' }
    else if (key === 'm') { const v = s.down ? [180, 480, 820][(s.x * 2 + s.y) % 3] : 1015; line = `Sensor: ${classify(v)} [${v}]` }
    else return false
    setLog(l => [line, ...l].slice(0, 4))
    return true
  }
  return <div tabIndex={0} aria-label="Robot simulator. W A S D to drive, Q and E to move the arm, M to measure." onKeyDown={e => { if (act(e.key.toLowerCase())) e.preventDefault() }}>
    <div className="grid h-56 grid-cols-7 grid-rows-5 gap-px bg-border">
      {Array.from({ length: 35 }, (_, i) => <div key={i} className="grid place-items-center bg-muted">{i === s.y * 7 + s.x && <span className={`h-6 w-6 border-4 border-accent ${s.down ? 'rounded-full bg-accent' : ''}`} />}</div>)}
    </div>
    <div className="mt-3 flex flex-wrap gap-2">{[['Forward', 'w'], ['Left', 'a'], ['Back', 's'], ['Right', 'd'], ['Arm down', 'q'], ['Arm up', 'e'], ['Measure', 'm']].map(([label, key]) => <button key={key} className={btn} onClick={() => act(key)}>{label} <kbd className="text-muted-foreground">{key.toUpperCase()}</kbd></button>)}</div>
    <ul className="mt-3 h-24 text-sm" aria-live="polite">{log.map((line, i) => <li key={i}>{line}</li>)}</ul>
  </div>
}
