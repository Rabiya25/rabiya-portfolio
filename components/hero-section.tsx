import { Mail, ArrowUpRight, Terminal, Code2 } from 'lucide-react'

const FACTS = [
  { label: 'FOCUS', value: 'XR Systems' },
  { label: 'CORE STACK', value: 'Unity + C#' },
  { label: 'EXPERIENCE', value: 'Siemens Healthineers' },
  { label: 'DEGREE', value: 'M.Sc. Software Engineering' },
]

export function HeroSection() {
  return (
    <section id="top" className="bg-grid">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.15fr_.85fr]">
        <div className="animate-[soft-rise_.7s_ease-out_both]">
          <p className="flex items-center gap-2 font-mono text-xs tracking-[.18em] text-muted-foreground">
            <span className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_10px] shadow-accent" />
            SOFTWARE ENGINEER <span className="text-accent">/</span> XR DEVELOPER
          </p>
          <h1 className="mt-6 text-6xl font-bold tracking-[-.06em] text-balance md:text-7xl">
            Rabiya <span className="text-accent">Basri.</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-foreground/90">
            Building software where engineering, data and immersive experiences meet.
          </p>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Software Engineer with experience at Siemens Healthineers, specializing in C#, Unity,
            XR visualization and data-driven applications. I turn complex technical workflows into
            practical, interactive tools.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">
              <Code2 className="h-4 w-4" /> Explore projects <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm hover:border-accent/60">
              <Mail className="h-4 w-4" /> Contact
            </a>
            <a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-4 py-3 font-mono text-sm hover:border-accent/60">in ↗</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-2">
            {['C# / .NET','Unity / OpenXR','Python','AR / VR','Data visualization'].map(item => <span key={item} className="rounded border border-border bg-background/70 px-3 py-1.5 font-mono text-xs text-muted-foreground">{item}</span>)}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[430px] animate-[soft-rise_.9s_ease-out_both]">
          <div className="terminal-window overflow-hidden rounded-xl">
            <div className="terminal-topbar flex items-center gap-2 px-4 py-3 font-mono text-[11px]">
              <i className="terminal-dot" /><i className="terminal-dot" /><i className="terminal-dot" />
              <span className="ml-2">rabiya@engineering: ~/profile</span><span className="ml-auto text-accent">● online</span>
            </div>
            <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-sm">
              <p><span className="terminal-prompt">rabiya@dev</span>:~$ whoami</p>
              <p className="terminal-output">Software Engineer · XR Developer</p>
              <p><span className="terminal-prompt">rabiya@dev</span>:~$ cat focus.txt</p>
              <p className="terminal-output">C# / .NET<br/>Unity · AR · VR · OpenXR<br/>Industrial visualization<br/>Data-driven applications</p>
              <p><span className="terminal-prompt">rabiya@dev</span>:~$ <span className="terminal-caret" /></p>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {FACTS.map(fact => <div key={fact.label} className="rounded-lg border border-border bg-card/80 p-4">
              <p className="font-mono text-[10px] tracking-widest text-muted-foreground">{fact.label}</p>
              <p className="mt-1 text-sm font-medium text-foreground">{fact.value}</p>
            </div>)}
          </div>
        </div>
      </div>
    </section>
  )
}
