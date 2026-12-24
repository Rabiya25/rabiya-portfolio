'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const PROJECTS = [
  { number:'01', title:'Radiation Leakage Visualization', meta:'INDUSTRIAL XR · MASTER’S THESIS', category:'AR', description:'A Unity/C# AR application that links CSV measurements to a 3D collimator model for radiation-leakage visualization on Magic Leap 2.', tags:['Unity','C#','OpenXR','Magic Leap 2'], href:'/projects/radiation-leakage', visual:'radiation' },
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
        <div className="mt-12 divide-y divide-border border-y border-border">
          {PROJECTS.map(project => (
            <Link key={project.number} href={project.href} className="project-card group flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:gap-7">
              {project.image && (
                <div className="relative h-36 w-full shrink-0 overflow-hidden border border-border bg-muted sm:h-32 sm:w-44">
                  <Image src={project.image} alt={project.title} fill sizes="(max-width: 640px) 100vw, 176px" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-mono text-[9px] tracking-[.15em] text-accent">{project.number} / {project.meta}</p>
                  <span className="border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">{project.category}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="border border-border px-2.5 py-1 font-mono text-[9px] text-muted-foreground">{tag}</span>)}</div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-accent sm:ml-3">View details <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
