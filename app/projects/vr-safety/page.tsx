import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "VR Safety Training | Rabiya Basri",
  description: "Unity/C# VR project for Oculus Quest 2, featuring six training environments, reusable hazard interactions and portal-based navigation.",
}
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { VREnvironmentExplorer } from '@/components/vr-environment-explorer'

const tags = ['Unity', 'C#', 'VR', 'Oculus Quest 2']

const details = [
  ['Environment structure', 'Six training environments connected through a lobby and level navigation.'],
  ['Reusable hazards', 'Hazard interactions and placements designed to be reused across multiple rooms.'],
  ['Room transitions', 'Portal-based navigation between room variants, with room state preserved across transitions.'],
  ['Configuration', 'Configurable room and hazard setups to support the training scenarios.'],
]

export default function VRSafetyTrainingPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-6 md:px-10">
        <nav className="flex items-center justify-between border-b border-border pb-5 text-xs text-muted-foreground">
          <Link href="/#work" className="transition-colors hover:text-foreground">← Back to selected work</Link>
          <span className="hidden font-mono tracking-wider sm:block">XR CASE STUDY / SS 2023</span>
        </nav>

        <header className="grid gap-10 border-b border-border py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-accent">XR · Interaction design · Immersive learning</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-.04em] md:text-7xl">VR safety<br /><span className="text-muted-foreground">training</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">A Unity/C# VR application for Oculus Quest 2 that connects six training environments through reusable hazard interactions, room transitions and level navigation.</p>
            <div className="mt-8 flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border border-border bg-card/60 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">{tag}</span>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-px border border-border bg-border">
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">PLATFORM</p><p className="mt-2 text-sm font-medium">Oculus Quest 2</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">ENGINE</p><p className="mt-2 text-sm font-medium">Unity · C#</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">ENVIRONMENTS</p><p className="mt-2 text-sm font-medium">6 training levels</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">CORE SYSTEMS</p><p className="mt-2 text-sm font-medium">Hazards · Portals · Navigation</p></div>
          </div>
        </header>

        <div className="grid gap-12 py-14 lg:grid-cols-[190px_1fr] lg:gap-16">
          <aside className="hidden lg:block"><div className="sticky top-8 space-y-4 border-l border-border pl-4 text-xs text-muted-foreground">
            <p className="mb-5 font-mono uppercase tracking-widest text-foreground/70">On this page</p>
            <a className="block hover:text-accent" href="#overview">Overview</a>
            <a className="block hover:text-accent" href="#explorer">Environment explorer</a>
            <a className="block hover:text-accent" href="#architecture">Experience structure</a>
            <a className="block hover:text-accent" href="#implementation">Implementation</a>
            <a className="block hover:text-accent" href="#reflection">Engineering reflection</a>
          </div></aside>

          <div className="min-w-0 space-y-20">
            <section id="overview" className="scroll-mt-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">01 / PROJECT OVERVIEW</p>
              <div className="grid gap-8 xl:grid-cols-[1fr_.85fr]">
                <div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Turn safety scenarios into spaces people can explore.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">The project adapted an existing AR safety-training concept into a VR experience for Oculus Quest 2. Instead of treating each room as an isolated scene, the application connected training environments through a lobby, level navigation and portal-based transitions.</p><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">The design challenge was to make hazard scenarios reusable while keeping navigation and room progression understandable across the experience.</p></div>
                <div className="border border-border bg-card/50 p-5"><p className="font-mono text-[10px] tracking-widest text-accent">AT A GLANCE</p><div className="mt-4 space-y-4">{details.map(([title, detail]) => <div key={title} className="flex gap-3 border-b border-border pb-4 last:border-0 last:pb-0"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><div><h3 className="text-sm font-medium">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p></div></div>)}</div></div>
              </div>
            </section>

            <section id="explorer" className="scroll-mt-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">02 / PROJECT EVIDENCE</p>
              <h2 className="mb-7 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">Explore the environments and interaction screens.</h2>
              <VREnvironmentExplorer />
              <p className="mt-3 text-xs leading-6 text-muted-foreground">The selector displays the project's existing screenshots. It is an image and feature explorer, not a live VR build.</p>
            </section>

            <section id="architecture" className="scroll-mt-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">03 / EXPERIENCE STRUCTURE</p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">A connected route through the training experience.</h2>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  ['01', 'Lobby', 'Entry point for the training experience and access to the available levels.'],
                  ['02', 'Level selection', 'A level overview supports navigation through the training environments.'],
                  ['03', 'Training room', 'Each environment contains its own context and hazard scenarios.'],
                  ['04', 'Portal transition', 'Users move between room variants while the room state is preserved.'],
                ].map(([n, title, detail]) => <article key={n} className="border border-border bg-card/40 p-5"><p className="font-mono text-[10px] text-accent">{n} / FLOW</p><h3 className="mt-3 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p></article>)}
              </div>
            </section>

            <section id="implementation" className="scroll-mt-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">04 / IMPLEMENTATION</p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">Reusable interactions across multiple spaces.</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {[
                  ['Room interaction flows', 'Developed interaction flows across multiple VR training rooms.'],
                  ['Hazard interactions', 'Implemented hazard interactions using Oculus Quest 2 capabilities and supported reusable hazard placement across rooms.'],
                  ['Navigation', 'Implemented room transitions and preserved room state when changing levels.'],
                  ['Configuration', 'Added configurable room and hazard setups to support different training scenarios.'],
                ].map(([title, detail], i) => <div key={title} className="grid gap-3 py-5 md:grid-cols-[190px_1fr]"><p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')} / {title}</p><p className="text-sm leading-7 text-muted-foreground">{detail}</p></div>)}
              </div>
            </section>

            <section id="reflection" className="scroll-mt-10">
              <p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">05 / ENGINEERING REFLECTION</p>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">What makes a multi-room experience feel like one system?</h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">The project brought together scene structure, reusable hazard interactions, room-state handling and navigation. The important engineering consideration was not only implementing an individual interaction, but making it behave consistently as users moved between training spaces.</p>
              <div className="mt-7 border border-accent/20 bg-accent/[.04] p-5 sm:p-7"><p className="font-mono text-[10px] tracking-widest text-accent">KEY TAKEAWAY</p><p className="mt-3 text-sm leading-7 text-foreground/80">Reusable interaction patterns and predictable navigation are central to making a multi-environment VR application coherent.</p></div>
            </section>

            <footer className="flex flex-col justify-between gap-4 border-t border-border pt-7 sm:flex-row sm:items-center"><div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">End of case study</p><p className="mt-2 text-sm">VR Safety Training · Unity / Oculus Quest 2</p></div><Link href="/#work" className="inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-foreground">Back to selected work <ArrowUpRight className="h-4 w-4" /></Link></footer>
          </div>
        </div>
      </div>
    </main>
  )
}
