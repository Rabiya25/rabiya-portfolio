'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const GROUPS = [
 {id:'software',title:'Software engineering',summary:'Building application logic, data workflows and modular systems.',skills:['C#','C++','Python','.NET','Modular architecture','Data structures & algorithms','Design patterns','Debugging','Performance profiling'],evidence:'Siemens Healthineers · C#/.NET automation tools and Unity performance optimization; TUM · Python/Selenium data collection.'},
 {id:'xr',title:'XR & spatial computing',summary:'Developing interactive real-time 3D applications for immersive platforms.',skills:['Unity','Unity URP','AR / MR / VR','OpenXR','XR Interaction Toolkit','Magic Leap 2','Oculus Quest 2','Hand tracking','Spatial UI','World-space interfaces'],evidence:'Master’s thesis · Magic Leap 2 AR framework with spatial UI, hand tracking and operator testing; VR Safety Training · Oculus Quest 2.'},
 {id:'ux',title:'Interaction & usability',summary:'Designing and evaluating interactions around real user workflows.',skills:['Interaction design','Spatial interaction','Operator usability testing','User-focused prototyping','Reusable interaction patterns','Requirements clarification','Figma'],evidence:'Operator usability testing during the thesis; mobile website UI redesign in Figma; stakeholder requirements clarification at Siemens.'},
 {id:'3d',title:'3D, data & prototyping',summary:'Connecting engineering data, digital assets and physical prototypes.',skills:['Blender','CAD / GLB / glTF','Runtime asset loading','Real-time 3D visualization','Fusion 360','3D printing','Selenium','pandas','CSV / JSON'],evidence:'Runtime CAD/GLB workflows and Blender model preparation at Siemens; Fusion 360 and 3D-printed parts in the soil robot project.'},
 {id:'quality',title:'Testing & tools',summary:'Validating systems and investigating issues across the development cycle.',skills:['Unity Test Framework','Edit Mode testing','Play Mode testing','Functional testing','Integration testing','Software validation','Git','Visual Studio','VS Code'],evidence:'Unity testing and debugging in industrial projects; integration and hardware troubleshooting in the robotics prototype.'}
]

export function SkillsSection() {
 const [active,setActive]=useState('software')
 const selected=GROUPS.find(group=>group.id===active)??GROUPS[0]
 return <section id="skills" className="border-b border-border bg-[#eeeee8]"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">04 / Capabilities</p><h2 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">A toolkit grounded in shipped work.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">Select a discipline to see the tools — and where I have applied them.</p></div>
  <div className="mt-12 grid border border-border bg-background lg:grid-cols-[.8fr_1.2fr]">
   <div className="border-b border-border p-3 lg:border-b-0 lg:border-r">{GROUPS.map((group,i)=><button key={group.id} type="button" onClick={()=>setActive(group.id)} aria-pressed={active===group.id} className={`flex w-full items-center gap-4 border-b border-border px-4 py-5 text-left last:border-0 transition-colors ${active===group.id?'bg-accent text-white':'text-foreground hover:bg-muted'}`}><span className={`font-mono text-[10px] ${active===group.id?'text-white/65':'text-accent'}`}>0{i+1}</span><span className="flex-1 text-sm font-semibold">{group.title}</span><ArrowUpRight className="h-4 w-4 opacity-60"/></button>)}</div>
   <div className="min-h-[350px] p-6 sm:p-9"><p className="font-mono text-[10px] uppercase tracking-widest text-accent">Capability / 0{GROUPS.findIndex(g=>g.id===active)+1}</p><h3 className="mt-4 text-2xl font-semibold tracking-tight">{selected.title}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{selected.summary}</p><div className="mt-7 flex flex-wrap gap-2">{selected.skills.map(skill=><span key={skill} className="border border-border bg-card px-3 py-2 text-xs">{skill}</span>)}</div><div className="mt-9 border-t border-border pt-5"><p className="font-mono text-[9px] uppercase tracking-widest text-accent">Applied in practice</p><p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{selected.evidence}</p></div></div>
  </div>
 </div></section>
}
