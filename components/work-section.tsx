'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'

const PROJECTS = [
  { title: 'Radiation Leakage Visualization', meta: 'Industrial XR · Master’s Thesis', category: 'XR', description: 'A Unity-based AR visualization system for collimator leakage measurements, connecting structured measurement data with an interactive 3D environment.', tags: ['Unity', 'C#', 'JSON', 'Magic Leap 2'], image: '/projects/Hazard.png', href: '#', featured: true },
  { title: 'Soil Moisture Inspection Robot', meta: 'Robotics · Realtime Systems WS 23/24', category: 'Robotics', description: 'A collaborative university prototype combining a mobile robot, Bluetooth control, soil-moisture sensing and a servo-driven inspection arm. Explore the system, hardware and development workflow.', tags: ['Embedded Systems', 'Bluetooth', 'Sensors', 'Servo Motors', '3D Printing'], image: '/projects/soil-robot-showcase.png', href: '/projects/soil-inspection' },
  { title: 'VR Safety Training', meta: 'XR · Safety Training', category: 'XR', description: 'Converted an AR safety-training concept into a VR application using Unity and Oculus Quest 2, extending the experience across multiple training spaces.', tags: ['Unity', 'VR', 'C#', 'Oculus Quest 2'], image: '/projects/Hazard.png', href: '/projects/vr-safety' },
  { title: 'Kumo Library', meta: 'Cloud · Infrastructure', category: 'Software', description: 'A cloud and infrastructure project involving AWS, Terraform and Docker.', tags: ['AWS', 'Terraform', 'Docker'], href: 'https://github.com/Rabiya25', },
]
const FILTERS = ['All', 'XR', 'Robotics', 'Software']

export function WorkSection() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => PROJECTS.filter(project => filter === 'All' || project.category === filter), [filter])
  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="section-kicker font-mono text-xs">01 / SELECTED.WORK</p><h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">Projects, prototypes & experiments.</h2></div>
          <p className="max-w-sm text-pretty text-muted-foreground md:text-right">A selection of engineering work across immersive systems, robotics and software.</p>
        </div>
        <div className="mt-9 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map(item => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-md border px-3 py-2 font-mono text-xs transition-colors ${filter === item ? 'border-accent/70 bg-accent/10 text-accent' : 'border-border text-muted-foreground hover:border-accent/40 hover:text-foreground'}`}>{item === 'All' ? 'all projects' : item.toLowerCase()}</button>)}
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {visible.map((project, index) => {
            const content = <><div className="flex items-center justify-between gap-4"><div><p className="font-mono text-[10px] tracking-widest text-accent">{project.meta}</p><h3 className="mt-2 text-xl font-semibold">{project.title}</h3></div><ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" /></div><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p><ul className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} className="rounded border border-border px-2.5 py-1 font-mono text-[10px] text-muted-foreground">{tag}</li>)}</ul></>
            return <Link key={project.title} href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="project-card group flex flex-col overflow-hidden rounded-xl border border-border bg-card/60">
              {project.image ? <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-border"><Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" /></div> : <div className="flex aspect-[16/7] items-center justify-center border-b border-border bg-[#0c151b]"><FolderGit2 className="h-10 w-10 text-accent/70" /></div>}
              <div className="flex flex-1 flex-col p-6">{content}<span className="mt-6 font-mono text-xs text-accent">Explore project ↗</span></div>
            </Link>
          })}
        </div>
      </div>
    </section>
  )
}
