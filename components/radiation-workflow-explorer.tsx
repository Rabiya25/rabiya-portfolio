'use client'

import { useState } from 'react'
import { ArrowRight, Check, ClipboardList, Layers3, Scan, SlidersHorizontal } from 'lucide-react'

const stages = [
  {
    id: '01',
    title: 'Measurement data',
    label: 'CSV INPUT',
    icon: Layers3,
    detail: 'The application imports leakage measurements from CSV files selected on the Magic Leap 2 device. The data is parsed, validated and normalized before visualization.',
    output: 'Structured measurement records',
    responsibility: 'Data preparation and integration',
  },
  {
    id: '02',
    title: 'Asset preparation',
    label: '3D ASSETS',
    icon: Scan,
    detail: 'The collimator geometry is loaded separately from a GLB file selected on the device. It provides the digital spatial reference for the measurement visualization; the CSV and GLB remain separate runtime inputs.',
    output: 'GLB model assets used alongside measurement records',
    responsibility: 'Runtime asset and data integration',
  },
  {
    id: '03',
    title: 'Spatial visualization',
    label: 'UNITY / MAGIC LEAP 2',
    icon: Layers3,
    detail: 'A modular Unity and C# application maps angular measurement coordinates onto a spherical visualization around the digital collimator model, and renders the result in Magic Leap 2 using OpenXR.',
    output: 'Interactive 3D collimator visualization',
    responsibility: 'Application structure and XR integration',
  },
  {
    id: '04',
    title: 'Explore and filter',
    label: 'CONTROLLER UI',
    icon: SlidersHorizontal,
    detail: 'A virtual keypad provides threshold input; controller touchpad input scales the visualization, controller-based ray interaction operates the UI, and a grab handle repositions the world-space panel.',
    output: 'Repositionable panels and threshold-based filtering',
    responsibility: 'Controller interaction and world-space UI',
  },
  {
    id: '05',
    title: 'Application integration',
    label: 'STANDALONE APP',
    icon: ClipboardList,
    detail: 'The standalone application integrates on-device CSV and GLB loading, measurement parsing and normalization, spherical spatial mapping, mesh rendering and controller-based interaction.',
    output: 'Integrated AR application workflow',
    responsibility: 'Unity application integration and XR implementation',
  },
]

export function RadiationWorkflowExplorer() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  const Icon = stage.icon

  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <p className="font-mono text-[10px] tracking-[.18em] text-accent">INTERACTIVE WORKFLOW EXPLORER</p>
          <p className="mt-1 text-xs text-muted-foreground">Select a stage to inspect the system flow.</p>
        </div>
        <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted-foreground">IMPLEMENTED SYSTEM FLOW</span>
      </div>
      <div className="grid md:grid-cols-[.9fr_1.1fr]">
        <div className="border-b border-border p-3 md:border-b-0 md:border-r">
          {stages.map((item, index) => {
            const StageIcon = item.icon
            return (
              <button key={item.id} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`group flex w-full items-center gap-3 rounded-sm px-3 py-3 text-left transition-colors ${active === index ? 'bg-accent/10 text-accent' : 'text-muted-foreground hover:bg-muted hover:text-accent'}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-sm border ${active === index ? 'border-accent/40 bg-accent/10' : 'border-border bg-muted/40'}`}><StageIcon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1"><span className="block font-mono text-[9px] tracking-wider opacity-60">{item.id} / {item.label}</span><span className="mt-1 block text-sm font-medium">{item.title}</span></span>
                <ArrowRight className={`h-4 w-4 transition-transform ${active === index ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'}`} />
              </button>
            )
          })}
        </div>
        <div className="flex min-h-[310px] flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[.16em] text-accent">STAGE {stage.id}</span>
              <Icon className="h-5 w-5 text-accent/70" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">{stage.title}</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{stage.detail}</p>
          </div>
          <div className="mt-8 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
            <div><p className="font-mono text-[9px] tracking-wider text-muted-foreground">OUTPUT / EVIDENCE</p><p className="mt-2 text-xs leading-5 text-foreground/90">{stage.output}</p></div>
            <div><p className="font-mono text-[9px] tracking-wider text-muted-foreground">WORK AREA</p><p className="mt-2 text-xs leading-5 text-foreground/90">{stage.responsibility}</p></div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground">{String(active + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span>
            <div className="flex gap-1.5">{stages.map((item, index) => <span key={item.id} className={`h-1 w-6 rounded-full ${index <= active ? 'bg-emerald-300' : 'bg-white/10'}`} />)}</div>
            <button type="button" onClick={() => setActive((active + 1) % stages.length)} className="inline-flex items-center gap-2 font-mono text-[10px] text-accent transition-colors hover:text-accent">Next stage <ArrowRight className="h-3 w-3" /></button>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-border bg-muted/30 px-5 py-3 text-[10px] leading-5 text-muted-foreground"><Check className="h-3.5 w-3.5 shrink-0 text-accent" /> Workflow summary only. No Siemens measurement values or proprietary data are displayed.</div>
    </div>
  )
}
