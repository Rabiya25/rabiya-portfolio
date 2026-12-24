'use client'

import { useState } from 'react'
import { ArrowDown } from 'lucide-react'

const EXPERIENCE = [
 {period:'JUN 2024 — AUG 2026',company:'Siemens Healthineers',location:'Kemnath, Germany',roles:[
  {title:'Working Student · Innovation Project Management',dates:'MAY — AUG 2026',points:['Built C#/.NET tools and JSON workflows to automate technical component assignment and configuration.','Clarified technical requirements with stakeholders, implemented requested functionality and tested changes against user needs.'],stack:'C# · .NET · JSON · Requirements clarification'},
  {title:'Master’s Thesis · AR Framework for Radiation Leakage Visualization',dates:'OCT 2025 — MAR 2026',points:['Developed a modular Unity/C# AR application for Magic Leap 2 to visualize radiation-leakage measurements on a 3D collimator model.','Connected CSV measurement data with GLB assets and implemented threshold filtering and repositionable world-space UI.','Implemented controller-based ray interaction and touchpad-based visualization scaling; added a grab interaction to reposition the world-space UI panel and conducted usability tests with operators.'],stack:'Unity · C# · Magic Leap 2 · OpenXR · XR Interaction Toolkit · GLB'},
  {title:'Working Student · Innovation Project Management',dates:'JAN — AUG 2025',points:['Reduced a 3D data-processing workflow from 1–5 minutes to 1–2 seconds by profiling and restructuring C#/Unity components.','Integrated CAD-based models and engineering datasets into Unity at runtime; used Blender to adjust models, materials and textures, and tested scenes in Unity URP.'],stack:'C# · Unity URP · Blender · CAD · GLB/glTF'},
  {title:'Intern · Innovation Think Tank',dates:'JUN — NOV 2024',points:['Developed reusable Unity/C# components for 3D applications, including object scaling, rotation, alignment and runtime asset integration.'],stack:'Unity · C# · 3D interaction'}]},
 {period:'OCT 2023 — FEB 2024',company:'Technical University of Munich',location:'Munich, Germany',roles:[{title:'Student Assistant · Data Mining',dates:'OCT 2023 — FEB 2024',points:['Developed Python/Selenium scripts for automated data collection and analyzed datasets using pandas and Jupyter.'],stack:'Python · Selenium · pandas · Jupyter'}]},
 {period:'FEB 2021 — FEB 2023',company:'Accenture',location:'India',roles:[{title:'Platform Experience Associate',dates:'FEB 2021 — FEB 2023',points:['Reviewed complex platform cases against defined quality and safety guidelines, supporting accurate and consistent case handling.'],stack:'Platform operations · Quality analysis · Platform safety'}]}
]

export function ExperienceSection() {
 const [expanded,setExpanded]=useState('Siemens Healthineers')
 return <section id="experience" className="border-b border-border"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
  <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-20">
   <div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">03 / Career history</p><h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Software development across industrial applications and data systems.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">Professional experience in C#/.NET development, Unity-based engineering visualization and Python data automation.</p><p className="mt-10 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">2021 — 2026 <span className="text-accent">/</span> Germany & India</p></div>
   <div className="border-t border-border">{EXPERIENCE.map(job=><article key={job.company} className="border-b border-border">
    <button type="button" onClick={()=>setExpanded(expanded===job.company?'':job.company)} aria-expanded={expanded===job.company} className="flex w-full items-center justify-between gap-5 py-6 text-left"><span><span className="block font-mono text-[10px] tracking-wider text-accent">{job.period}</span><span className="mt-2 block text-xl font-semibold tracking-tight md:text-2xl">{job.company}</span><span className="mt-1 block text-xs text-muted-foreground">{job.location} · {job.roles.length} {job.roles.length===1?'role':'roles'}</span></span><span className={`grid h-9 w-9 shrink-0 place-items-center border border-border transition-transform ${expanded===job.company?'rotate-180 bg-accent text-white':'text-muted-foreground'}`}><ArrowDown className="h-4 w-4"/></span></button>
    {expanded===job.company&&<div className="pb-7">{job.roles.map(role=><div key={role.title} className="mb-6 border-l-2 border-accent/30 pl-5 last:mb-0 md:pl-7"><p className="font-mono text-[9px] uppercase tracking-widest text-accent">{role.dates}</p><h3 className="mt-2 text-base font-semibold">{role.title}</h3><ul className="mt-3 space-y-2">{role.points.map(point=><li key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"/>{point}</li>)}</ul><p className="mt-4 font-mono text-[10px] leading-5 text-muted-foreground">{role.stack}</p></div>)}</div>}
   </article>)}</div>
  </div>
 </div></section>
}
