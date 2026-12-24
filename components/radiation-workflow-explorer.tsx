'use client'

import { useState } from 'react'
import { ArrowRight, Check, Hand, Layers3, Scan, SlidersHorizontal } from 'lucide-react'

const stages = [
  {
    id: '01',
    title: 'Measurement data',
    label: 'CSV INPUT',
    icon: Layers3,
    detail: 'Structured measurement data entered the workflow as CSV. Keeping the measurements separate from the 3D presentation made the visualization workflow easier to update.',
    output: 'Structured measurement records',
    responsibility: 'Data preparation and integration',
  },
  {
    id: '02',
    title: 'Asset preparation',
    label: '3D ASSETS',
    icon: Scan,
    detail: 'The collimator model and measurement data were brought together through a workflow that connected CSV measurements with GLB assets.',
    output: 'GLB model assets linked to measurement data',
    responsibility: 'Runtime asset and data integration',
  },
  {
    id: '03',
    title: 'Spatial visualization',
    label: 'UNITY / MAGIC LEAP 2',
    icon: Layers3,
    detail: 'A modular Unity and C# application presented the collimator in an augmented-reality environment on Magic Leap 2, using OpenXR and the XR Interaction Toolkit.',
    output: 'Interactive 3D collimator visualization',
    responsibility: 'Application structure and XR integration',
  },
  {
    id: '04',
    title: 'Explore and filter',
    label: 'SPATIAL UI',
    icon: SlidersHorizontal,
    detail: 'Threshold-based filtering and repositionable world-space panels helped users inspect the visualization. Hand tracking supported interaction with the spatial interface.',
    output: 'Repositionable panels and threshold-based filtering',
    responsibility: 'Spatial interaction design',
  },
  {
    id: '05',
    title: 'Validate with operators',
    label: 'USABILITY',
    icon: Hand,
    detail: 'The application was tested with operators in the intended use context. This brought usability feedback into the validation of the interaction and visualization workflow.',
    output: 'Operator usability feedback',
    responsibility: 'Usability testing and validation',
  },
]

export function RadiationWorkflowExplorer() {
  const [active, setActive] = useState(0)
  const stage = stages[active]
  const Icon = stage.icon

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#0b141a]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="font-mono text-[10px] tracking-[.18em] text-emerald-300">INTERACTIVE WORKFLOW EXPLORER</p>
          <p className="mt-1 text-xs text-slate-400">Select a stage to inspect the system flow.</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-slate-400">CONCEPTUAL FLOW</span>
      </div>
      <div className="grid md:grid-cols-[.9fr_1.1fr]">
        <div className="border-b border-white/10 p-3 md:border-b-0 md:border-r">
          {stages.map((item, index) => {
            const StageIcon = item.icon
            return (
              <button key={item.id} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className={`group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${active === index ? 'bg-emerald-300/10 text-emerald-200' : 'text-slate-400 hover:bg-white/[.04] hover:text-white'}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${active === index ? 'border-emerald-300/40 bg-emerald-300/10' : 'border-white/10 bg-white/[.025]'}`}><StageIcon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1"><span className="block font-mono text-[9px] tracking-wider opacity-60">{item.id} / {item.label}</span><span className="mt-1 block text-sm font-medium">{item.title}</span></span>
                <ArrowRight className={`h-4 w-4 transition-transform ${active === index ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70'}`} />
              </button>
            )
          })}
        </div>
        <div className="flex min-h-[310px] flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[.16em] text-emerald-300">STAGE {stage.id}</span>
              <Icon className="h-5 w-5 text-emerald-200/70" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">{stage.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">{stage.detail}</p>
          </div>
          <div className="mt-8 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
            <div><p className="font-mono text-[9px] tracking-wider text-slate-500">OUTPUT / EVIDENCE</p><p className="mt-2 text-xs leading-5 text-slate-200">{stage.output}</p></div>
            <div><p className="font-mono text-[9px] tracking-wider text-slate-500">WORK AREA</p><p className="mt-2 text-xs leading-5 text-slate-200">{stage.responsibility}</p></div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono text-[10px] text-slate-500">{String(active + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span>
            <div className="flex gap-1.5">{stages.map((item, index) => <span key={item.id} className={`h-1 w-6 rounded-full ${index <= active ? 'bg-emerald-300' : 'bg-white/10'}`} />)}</div>
            <button type="button" onClick={() => setActive((active + 1) % stages.length)} className="inline-flex items-center gap-2 font-mono text-[10px] text-emerald-200 transition-colors hover:text-white">Next stage <ArrowRight className="h-3 w-3" /></button>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-white/10 bg-white/[.02] px-5 py-3 text-[10px] leading-5 text-slate-500"><Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" /> Workflow summary only. No Siemens measurement values or proprietary data are displayed.</div>
    </div>
  )
}
