'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Layers3 } from 'lucide-react'

const PROJECTS = [
  { number:'01', title:'Radiation Leakage Visualization', meta:'INDUSTRIAL XR · MASTER’S THESIS', category:'AR', description:'A Unity/C# AR application that links CSV measurements to a 3D collimator model for radiation-leakage visualisation on Magic Leap 2.', tags:['Unity','C#','OpenXR','Magic Leap 2'], href:'/projects/radiation-leakage', visual:'radiation' },
  { number:'02', title:'VR Safety Training', meta:'XR · IMMERSIVE LEARNING', category:'VR', description:'A Unity VR training application for Oculus Quest 2, with six environments, reusable hazard interactions and portal-based navigation.', tags:['Unity','C#','Oculus Quest 2'], href:'/projects/vr-safety', image:'/projects/Rooms.png' },
  { number:'03', title:'Soil Moisture Inspection Robot', meta:'EMBEDDED SYSTEMS · GROUP PROJECT', category:'ROBOTICS', description:'A group-built embedded C++ prototype combining a tracked chassis, Bluetooth control, a servo-driven 3D-printed arm and a soil-moisture sensor.', tags:['Arduino C++','Bluetooth UART','Fusion 360'], href:'/projects/soil-inspection', image:'/projects/soil-robot-showcase.png' },
  { number:'04', title:'University Website — Mobile UX Redesign', meta:'HUMAN-COMPUTER INTERACTION · ACADEMIC PROJECT', category:'UX', description:'A Figma course project redesigning a university website for mobile, with revised screen layouts and navigation to improve usability.', tags:['Figma','Mobile UI','Interaction Design'], href:'/projects/university-ux', visual:'ux' },
]

export function WorkSection() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">02 / Selected work</p><h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Selected software and engineering projects.</h2></div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">Work across industrial software, real-time 3D, XR and embedded systems. Each case study explains the problem, implementation and technical decisions.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map(project => (
            <Link key={project.number} href={project.href} className="project-card group flex h-full flex-col overflow-hidden border border-border bg-card">
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                {project.image ? <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" /> : (
                  <div className="relative flex h-full items-center justify-center overflow-hidden bg-[#e9edf5]">
                    <div className="absolute inset-6 border border-[#244ed8]/15" /><div className="absolute inset-12 border border-[#244ed8]/20" />
                    <div className="absolute h-40 w-40 rounded-full border border-[#244ed8]/25" /><div className="absolute h-24 w-24 rounded-full border border-[#244ed8]/35" />
                    <div className="relative grid h-16 w-16 place-items-center border border-[#244ed8]/35 bg-white/70 text-[#244ed8]"><Layers3 className="h-7 w-7" /></div>
                    <span className="absolute bottom-4 right-5 font-mono text-[9px] uppercase tracking-[.2em] text-[#244ed8]/60">{project.visual === 'radiation' ? 'Spatial data / AR' : 'Mobile interface / UX'}</span>
                  </div>
                )}
                <span className="absolute left-4 top-4 border border-border/70 bg-background/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-foreground">{project.category}</span>
                <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center border border-white/70 bg-black/20 text-white backdrop-blur transition-colors group-hover:bg-white group-hover:text-foreground"><ArrowUpRight className="h-5 w-5" /></span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="font-mono text-[9px] tracking-[.15em] text-accent">{project.number} / {project.meta}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="border border-border px-2.5 py-1 font-mono text-[9px] text-muted-foreground">{tag}</span>)}</div>
                <span className="mt-7 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-accent">View project details <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
