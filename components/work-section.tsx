'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Cpu, Droplets, ExternalLink, Github, Sprout } from 'lucide-react'

const PROJECTS = [
  { title: 'Radiation Leakage Visualization', meta: 'INDUSTRIAL XR · MASTER’S THESIS', category: 'XR', description: 'A Unity-based AR visualization system for collimator leakage measurements, connecting structured measurement data with an interactive 3D environment.', tags: ['Unity', 'C#', 'JSON', 'Magic Leap 2'], image: '/projects/Hazard.png', href: '#contact', featured: true },
  { title: 'VR Safety Training', meta: 'XR · IMMERSIVE LEARNING', category: 'XR', description: 'Converted an AR safety-training concept into a VR application using Unity and Oculus Quest 2, extending the experience across multiple training spaces.', tags: ['Unity', 'VR', 'C#', 'Oculus Quest 2'], image: '/projects/Office.png', href: '/projects/vr-safety' },
  { title: 'Kumo Library', meta: 'CLOUD · INFRASTRUCTURE', category: 'Software', description: 'A cloud and infrastructure project involving AWS, Terraform and Docker.', tags: ['AWS', 'Terraform', 'Docker'], href: 'https://github.com/Rabiya25' },
]
const FILTERS = ['All', 'XR', 'Software']

function SoilPreview() {
  const [moisture, setMoisture] = useState(42)
  const status = moisture < 30 ? 'Dry soil' : moisture < 65 ? 'Moderate moisture' : 'Wet soil'
  const statusColor = moisture < 30 ? 'text-amber-300' : moisture < 65 ? 'text-emerald-300' : 'text-sky-300'

  return (
    <div className="rounded-2xl border border-[#355347] bg-[#0b1715] p-5 shadow-[0_20px_70px_#0005]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[.18em] text-emerald-200/70">
          <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#86efac]" />
          SENSOR PLAYGROUND
        </div>
        <span className="rounded-full border border-emerald-300/20 px-2.5 py-1 font-mono text-[9px] text-emerald-100/60">DEMO MODE</span>
      </div>
      <div className="mt-7 flex items-end justify-between">
        <div>
          <p className="font-mono text-xs text-white/45">Soil moisture</p>
          <p className="mt-1 text-5xl font-semibold tracking-tight text-white tabular-nums">{moisture}<span className="ml-1 text-2xl text-emerald-200">%</span></p>
        </div>
        <div className="grid h-16 w-16 place-items-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200">
          <Droplets className="h-8 w-8" />
        </div>
      </div>
      <div className="mt-6">
        <div className="mb-2 flex justify-between font-mono text-[10px] text-white/45"><span>DRY</span><span>MOIST</span><span>WET</span></div>
        <input aria-label="Adjust illustrative soil moisture value" type="range" min="0" max="100" value={moisture} onChange={(event) => setMoisture(Number(event.target.value))} className="w-full cursor-pointer accent-emerald-300" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className={`font-mono text-xs ${statusColor}`}>{status}</span>
          <span className="font-mono text-[10px] text-white/35">0–100% illustrative scale</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        <div><p className="font-mono text-[9px] text-white/35">CONTROL</p><p className="mt-1 text-xs text-white/80">Bluetooth</p></div>
        <div><p className="font-mono text-[9px] text-white/35">ACTUATION</p><p className="mt-1 text-xs text-white/80">3 servos</p></div>
        <div><p className="font-mono text-[9px] text-white/35">SENSING</p><p className="mt-1 text-xs text-white/80">Moisture</p></div>
      </div>
      <p className="mt-4 text-[10px] leading-relaxed text-white/35">Interactive concept preview only — this slider is illustrative and is not connected to the physical robot.</p>
    </div>
  )
}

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
          <p className="max-w-sm text-pretty text-muted-foreground md:text-right">A hands-on collection across immersive systems, robotics, data and software engineering.</p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-[#355347] bg-[linear-gradient(125deg,#14251f_0%,#0d1718_52%,#111820_100%)]">
          <div className="grid lg:grid-cols-[1.05fr_.95fr]">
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
            <div className="grid gap-6 p-5 sm:p-7 lg:p-8 xl:grid-cols-[1fr_.95fr] xl:items-center">
              <div className="flex flex-col justify-center">
                <p className="font-mono text-xs tracking-[.16em] text-emerald-200/75">01 / ROBOTICS & EMBEDDED SYSTEMS</p>
                <p className="mt-4 text-sm leading-7 text-white/65">A mobile prototype designed to measure soil moisture and transmit sensor data, combining Bluetooth remote control, embedded sensing and a servo-driven inspection arm.</p>
                <div className="mt-5 flex flex-wrap gap-2">{['Bluetooth', 'Sensors', 'Servo motors', '3D printing'].map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-white/65">{tag}</span>)}</div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/projects/soil-inspection" className="inline-flex items-center gap-2 rounded-full bg-emerald-200 px-4 py-2.5 font-mono text-xs font-semibold text-[#102018] transition-transform hover:-translate-y-0.5">Explore the build <ArrowUpRight className="h-4 w-4" /></Link>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-xs text-white/55"><Cpu className="h-3.5 w-3.5" /> Physical prototype</span>
                </div>
              </div>
              <SoilPreview />
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
            {[['01', 'Mobile robot'], ['02', 'Bluetooth control'], ['03', 'Sensor feedback'], ['04', 'Servo-driven arm']].map(([number, label]) => <div key={number} className="border-r border-white/10 px-4 py-4 last:border-r-0 sm:px-6"><p className="font-mono text-[10px] text-emerald-200/65">{number}</p><p className="mt-1 text-xs text-white/65">{label}</p></div>)}
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker font-mono text-xs">02 / MORE.EXPLORATIONS</p><h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Other things I’ve worked on.</h3></div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {FILTERS.map(item => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full border px-3.5 py-2 font-mono text-[11px] transition-colors ${filter === item ? 'border-accent/70 bg-accent/10 text-accent' : 'border-border text-muted-foreground hover:border-accent/40 hover:text-foreground'}`}>{item === 'All' ? 'all work' : item.toLowerCase()}</button>)}
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visible.map((project, index) => (
            <Link key={project.title} href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel={project.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="project-card group flex min-h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60">
              {project.image ? <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-border"><Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div> : <div className="flex aspect-[16/8] items-center justify-center border-b border-border bg-[#0c151b]"><Github className="h-10 w-10 text-accent/70" /></div>}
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
