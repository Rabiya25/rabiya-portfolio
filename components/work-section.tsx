'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Cpu, ExternalLink, Sprout } from 'lucide-react'

const PROJECTS = [
  { title: 'University Website — Mobile UX Redesign', meta: 'HUMAN-COMPUTER INTERACTION · ACADEMIC PROJECT', category: 'UX', description: 'Redesigned a university website as a mobile UI, restructuring screens and navigation to create a clearer, easier-to-use experience.', tags: ['Figma', 'Mobile UI', 'Interaction Design'], href: '#contact' },
  { title: 'Radiation Leakage Visualization', meta: 'INDUSTRIAL XR · MASTER’S THESIS', category: 'AR', description: 'A modular Unity/C# AR framework connecting CSV measurement data with GLB collimator assets, spatial UI, hand tracking and operator usability testing.', tags: ['Unity', 'C#', 'OpenXR', 'Magic Leap 2'], href: '/projects/radiation-leakage', featured: true },
  { title: 'VR Safety Training', meta: 'XR · IMMERSIVE LEARNING', category: 'VR', description: 'Converted an AR safety-training concept into a VR application using Unity and Oculus Quest 2, extending the experience across multiple training spaces.', tags: ['Unity', 'VR', 'C#', 'Oculus Quest 2'], image: '/projects/Hazard.png', href: '/projects/vr-safety' },
]
const FILTERS = ['All', 'AR', 'VR', 'UX']


export function WorkSection() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => PROJECTS.filter(project => filter === 'All' || project.category === filter), [filter])

  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-kicker font-mono text-xs">01 / SELECTED.WORK</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-balance md:text-5xl">Built, tested, and brought to life.</h2>
          </div>
          <p className="max-w-sm text-pretty text-muted-foreground md:text-right">Selected engineering work across XR, robotics and software development.</p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#355347] bg-[linear-gradient(125deg,#14251f_0%,#0d1718_52%,#111820_100%)]">
          <div className="grid lg:grid-cols-[1fr_.8fr]">
            <div className="relative min-h-[280px] overflow-hidden lg:min-h-[490px]">
              <Image src="/projects/soil-robot-showcase.png" alt="Soil moisture inspection robot prototype" fill priority className="object-cover transition-transform duration-700 hover:scale-[1.025]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08110f]/80 via-transparent to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur">
                <Sprout className="h-3.5 w-3.5 text-emerald-300" /> FEATURED ROBOTICS PROJECT
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[10px] tracking-[.2em] text-emerald-200">REALTIME SYSTEMS · WS 23/24</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">Soil Moisture<br className="hidden sm:block" /> Inspection Robot</h3>
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-12">
              <div className="flex flex-col justify-center">
                <p className="font-mono text-xs tracking-[.16em] text-emerald-200/75">01 / ROBOTICS & EMBEDDED SYSTEMS</p>
                <p className="mt-4 text-sm leading-7 text-white/65">A mobile prototype designed to measure soil moisture and transmit sensor data, combining Bluetooth remote control, embedded sensing and a servo-driven inspection arm.</p>
                <div className="mt-5 flex flex-wrap gap-2">{['Bluetooth', 'Sensors', 'Servo motors', '3D printing'].map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-white/65">{tag}</span>)}</div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link data-magnetic href="/projects/soil-inspection" className="interactive-button inline-flex items-center gap-2 rounded-full bg-emerald-200 px-4 py-2.5 font-mono text-xs font-semibold text-[#102018] transition-transform hover:-translate-y-0.5">Explore the build <ArrowUpRight className="h-4 w-4" /></Link>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-xs text-white/55"><Cpu className="h-3.5 w-3.5" /> Physical prototype</span>
                </div>
              </div>
              <div className="mt-8 border-y border-white/10 py-5">
                <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-400">System configuration</p>
                <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div><dt className="text-xs text-white/40">Controller</dt><dd className="mt-1 text-white/85">Romeo V1</dd></div>
                  <div><dt className="text-xs text-white/40">Communication</dt><dd className="mt-1 text-white/85">HC-08 Bluetooth</dd></div>
                  <div><dt className="text-xs text-white/40">Actuation</dt><dd className="mt-1 text-white/85">Servo-driven arm</dd></div>
                  <div><dt className="text-xs text-white/40">Sensing</dt><dd className="mt-1 text-white/85">Soil moisture</dd></div>
                </dl>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
            {[['01', 'Tracked platform'], ['02', 'Bluetooth command input'], ['03', 'Embedded sensing'], ['04', 'Servo actuation']].map(([number, label]) => <div key={number} className="border-r border-white/10 px-4 py-4 last:border-r-0 sm:px-6"><p className="font-mono text-[10px] text-emerald-200/65">{number}</p><p className="mt-1 text-xs text-white/65">{label}</p></div>)}
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker font-mono text-xs">02 / MORE.EXPLORATIONS</p><h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Other things I’ve worked on.</h3></div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map(item => <button key={item} type="button" onClick={() => setFilter(item)} data-magnetic aria-pressed={filter === item} className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition-colors ${filter === item ? 'border-accent/70 bg-accent/10 text-accent' : 'border-border text-muted-foreground hover:border-accent/40 hover:text-foreground'}`}>{item === 'All' ? 'all work' : item.toLowerCase()}</button>)}
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visible.map((project, index) => (
            <Link key={project.title} href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined} data-tilt className="interactive-glow project-card group flex min-h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60">
              {project.image ? <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-border"><Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div> : <div className="flex aspect-[16/8] items-center justify-center border-b border-border bg-[#0c151b]"><Cpu className="h-10 w-10 text-accent/70" /></div>}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4"><div><p className="font-mono text-[10px] tracking-[.16em] text-accent">{project.meta}</p><h4 className="mt-2 text-xl font-semibold">{project.title}</h4></div><ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" /></div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <li key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted-foreground">{tag}</li>)}</ul>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-accent">{project.href.startsWith('http') ? 'View repository' : project.href === '#contact' ? 'Discuss the project' : 'Explore project'} <ExternalLink className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
