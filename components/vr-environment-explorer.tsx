'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const views = [
  { id: 'rooms', label: 'Environment overview', file: '/projects/Rooms.png', alt: 'Overview of the VR training environments', note: 'The project was organized as six training environments connected through a lobby and navigation flow.' },
  { id: 'office', label: 'Office', file: '/projects/Office.png', alt: 'Office environment in the VR safety training project', note: 'One of the working environments represented in the training experience.' },
  { id: 'manufacturing', label: 'Manufacturing', file: '/projects/Manufacturing.png', alt: 'Manufacturing environment in the VR safety training project', note: 'A manufacturing environment used as one of the training spaces.' },
  { id: 'hazard', label: 'Hazard interaction', file: '/projects/Hazard.png', alt: 'Hazard scene from the VR safety training project', note: 'Hazard scenarios were designed to be reused across multiple rooms.' },
  { id: 'portal', label: 'Portal navigation', file: '/projects/Portal.png', alt: 'Portal navigation in the VR safety training project', note: 'Portal-based transitions connected room variants while preserving the room state.' },
  { id: 'level', label: 'Level overview', file: '/projects/Level.png', alt: 'Level overview and progress display', note: 'The level overview provided a way to navigate between training environments and follow progress.' },
]

export function VREnvironmentExplorer() {
  const [active, setActive] = useState('rooms')
  const selected = views.find(view => view.id === active) ?? views[0]

  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card/40">
      <div className="grid lg:grid-cols-[1.15fr_.85fr]">
        <div className="relative min-h-[260px] bg-background sm:min-h-[420px]">
          <Image key={selected.file} src={selected.file} alt={selected.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-contain p-3 sm:p-6" />
          <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 font-mono text-[9px] tracking-wider text-white/80 backdrop-blur">{selected.label.toUpperCase()}</div>
        </div>
        <div className="flex flex-col p-5 sm:p-7">
          <div><p className="font-mono text-[10px] tracking-[.16em] text-accent">ENVIRONMENT EXPLORER</p><h3 className="mt-3 text-2xl font-semibold">{selected.label}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{selected.note}</p></div>
          <div className="mt-7 grid grid-cols-2 gap-2">
            {views.map(view => <button key={view.id} type="button" onClick={() => setActive(view.id)} aria-pressed={active === view.id} className={`rounded-sm border px-3 py-3 text-left text-xs transition-colors ${active === view.id ? 'border-accent/50 bg-accent/10 text-accent' : 'border-border text-muted-foreground hover:border-accent/30 hover:text-foreground'}`}>{view.label}</button>)}
          </div>
          <div className="mt-auto flex items-center justify-between border-t border-border pt-5 mt-7"><span className="font-mono text-[10px] text-muted-foreground">01 — 06 / PROJECT ASSETS</span><a href={selected.file} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-mono text-[10px] text-accent hover:text-foreground">Open image <ArrowUpRight className="h-3 w-3" /></a></div>
        </div>
      </div>
    </div>
  )
}
