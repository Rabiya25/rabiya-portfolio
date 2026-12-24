import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react'

const expertise = [
  ['01', 'Application development', 'C# · .NET · Python'],
  ['02', 'Data & integration', 'SQL · JSON · CSV · APIs'],
  ['03', 'Real-time 3D & XR', 'Unity · C# · OpenXR · Magic Leap 2'],
]

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">
          <span>Portfolio / 2026</span><span className="hidden sm:block">Software development · Industrial applications · Real-time 3D</span><span>Germany</span>
        </div>
        <div className="grid items-center gap-12 pt-12 lg:grid-cols-[1.35fr_.65fr] lg:gap-12 lg:pt-16">
          <div className="animate-[soft-rise_.7s_ease-out_both]">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-accent">Hello, I’m Rabiya Basri</p>
            <h1 className="mt-6 max-w-4xl text-[clamp(4rem,9vw,8.5rem)] font-semibold leading-[.88] tracking-[-.075em]">Software<br/><span className="text-accent">for real systems.</span></h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed tracking-tight text-foreground/90 md:text-2xl">I develop software for technical applications, data workflows and interactive 3D systems.</p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">Software Engineer with an M.Sc. in Software Engineering and 2+ years of development experience at Siemens Healthineers. My work spans C#/.NET applications, data processing, software integration and Unity-based industrial visualization, with a focus on modular code, performance and testing.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a data-magnetic href="#work" className="interactive-button inline-flex items-center gap-3 bg-accent px-5 py-3.5 text-xs font-semibold text-white">View selected projects <ArrowUpRight className="h-4 w-4"/></a>
              <a href="mailto:rabiyabasri2025@gmail.com" className="inline-flex items-center gap-2 border border-border bg-card px-5 py-3.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"><Mail className="h-4 w-4"/> Contact</a>
            </div>
            <div className="mt-12 grid max-w-2xl gap-0 border-y border-border sm:grid-cols-3">
              {expertise.map(([n,title,detail]) => <div key={n} className="border-b border-border py-4 last:border-0 sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-0"><p className="font-mono text-[10px] text-accent">{n}</p><p className="mt-2 text-sm font-semibold">{title}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">{detail}</p></div>)}
            </div>
            <p className="mt-7 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"><MapPin className="h-3.5 w-3.5 text-accent"/> Germany <span className="text-border">/</span> Open to software engineering opportunities</p>
          </div>
          <div className="relative mx-auto w-full max-w-[340px] animate-[soft-rise_.9s_ease-out_both] lg:ml-auto">
            <div className="absolute -right-4 -top-4 z-10 hidden border border-border bg-background px-4 py-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground sm:block">Profile / 001</div>
            <div className="relative aspect-[4/5] overflow-hidden bg-[#d9dce0]">
              <Image src="/images/rabiya.jpg" alt="Portrait of Rabiya Basri" fill priority sizes="(max-width: 1024px) 90vw, 340px" className="object-cover object-center"/>
              <div className="absolute inset-0 bg-gradient-to-t from-[#101923]/55 via-transparent to-transparent"/>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white"><div><p className="font-mono text-[9px] uppercase tracking-[.18em] text-white/70">Software Engineer</p><p className="mt-1 text-2xl font-semibold tracking-tight">Rabiya Basri</p></div><span className="border border-white/40 px-2 py-1 font-mono text-[9px]">M.Sc. ’26</span></div>
            </div>
            <div className="mt-3 flex items-center justify-between border-b border-border pb-3 font-mono text-[9px] uppercase tracking-wider text-muted-foreground"><span>C#/.NET / Data / 3D</span><span>01 — 05</span></div>
          </div>
        </div>
        <a href="#work" className="mt-12 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"><ArrowDown className="h-3.5 w-3.5"/> Scroll to explore</a>
      </div>
    </section>
  )
}
