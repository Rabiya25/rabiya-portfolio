import Image from 'next/image'
import { Mail, ArrowUpRight, Code2, Sparkles, MapPin } from 'lucide-react'

const STACK = ['C# / .NET', 'Unity / OpenXR', 'Python', 'AR / VR', 'Data visualization']

export function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-grid">
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-emerald-300/10 blur-[110px]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1.08fr_.92fr]">
        <div className="relative z-10 animate-[soft-rise_.7s_ease-out_both]">
          <p className="flex items-center gap-2 font-mono text-[10px] tracking-[.2em] text-muted-foreground sm:text-xs">
            <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_10px] shadow-accent" />
            SOFTWARE ENGINEER <span className="text-accent">/</span> XR DEVELOPER
          </p>
          <h1 className="mt-7 text-6xl font-bold leading-[.98] tracking-[-.07em] text-balance md:text-7xl lg:text-[5.5rem]">
            Rabiya<br /><span className="text-accent">Basri.</span>
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-relaxed text-foreground/90 md:text-2xl">
            I build experiences where software, physical systems and immersive technology meet.
          </p>
          <p className="mt-5 max-w-xl text-pretty leading-7 text-muted-foreground">
            Software Engineer with experience at Siemens Healthineers, working across C#, Unity,
            XR visualization and data-driven applications. I enjoy turning complex engineering
            workflows into tools people can understand and use.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a data-magnetic href="#work" className="interactive-button inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">
              <Code2 className="h-4 w-4" /> Explore my work <ArrowUpRight className="h-4 w-4" />
            </a>
            <a data-magnetic href="#contact" className="interactive-button inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 font-mono text-xs transition-colors hover:border-accent/60">
              <Mail className="h-4 w-4" /> Get in touch
            </a>
            <a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-full border border-border font-mono text-sm transition-colors hover:border-accent/60 hover:text-accent">in</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-2">
            {STACK.map(item => <span key={item} className="interactive-chip rounded-full border border-border bg-background/70 px-3.5 py-2 font-mono text-[10px] text-muted-foreground">{item}</span>)}
          </div>
          <p className="mt-8 flex items-center gap-2 font-mono text-[10px] tracking-wide text-muted-foreground/70"><MapPin className="h-3.5 w-3.5" /> GERMANY <span className="text-accent">·</span> M.SC. SOFTWARE ENGINEERING, 2026</p>
        </div>

        <div className="relative mx-auto w-full max-w-[470px] animate-[soft-rise_.9s_ease-out_both]">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-300/15 via-transparent to-cyan-300/10 blur-2xl" />
          <div data-tilt className="interactive-glow relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#111b20] p-2 shadow-[0_30px_100px_#0008]">
            <div className="relative aspect-[4/4.55] overflow-hidden rounded-[1.35rem] bg-[#18242a]">
              <Image src="/images/rabiya.jpg" alt="Portrait of Rabiya Basri" fill priority sizes="(max-width: 1024px) 90vw, 440px" className="hero-portrait object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07100f]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[.18em] text-emerald-200"><Sparkles className="h-3.5 w-3.5" /> ENGINEERING WITH CURIOSITY</div>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-white">From idea to interaction.</p>
                <p className="mt-1 text-sm text-white/60">Software · XR · Prototyping</p>
              </div>
              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 font-mono text-[9px] tracking-wider text-white/80 backdrop-blur">RABIYA / PORTFOLIO 2026</div>
            </div>
          </div>
          <div className="relative -mt-5 ml-5 mr-5 rounded-2xl border border-[#355347] bg-[#0b1715]/95 p-4 shadow-xl backdrop-blur sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] tracking-[.16em] text-emerald-200/75">CURRENT TOOLKIT</p>
              <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 font-mono text-[9px] text-emerald-200">ENGINEERING</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[['01', 'Immersive systems', 'Unity · OpenXR'], ['02', 'Application development', 'C# · .NET'], ['03', 'Data workflows', 'Python · JSON'], ['04', 'Physical computing', 'Sensors · Robotics']].map(([number, title, detail]) => <div key={number} className="interactive-glow rounded-xl border border-white/10 bg-white/[.025] p-3 transition-colors duration-300 hover:bg-white/[.07]"><p className="font-mono text-[9px] text-emerald-200/60">{number}</p><p className="mt-1 text-xs font-medium text-white/90">{title}</p><p className="mt-1 font-mono text-[9px] text-white/40">{detail}</p></div>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
