import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "University Website Mobile UX Redesign | Rabiya Basri",
  description: "Figma course project exploring mobile information architecture, screen layouts and navigation for a university website.",
}
import { ArrowUpRight, Smartphone, PanelsTopLeft, Compass } from 'lucide-react'

const focus = [
  { title: 'Mobile-first structure', detail: 'Reworked the page structure around a mobile screen rather than simply shrinking the desktop layout.', icon: Smartphone },
  { title: 'Navigation clarity', detail: 'Reviewed how screens and navigation fit together, aiming to make key areas easier to find and move between.', icon: Compass },
  { title: 'Interface consistency', detail: 'Used Figma to explore a more consistent mobile interface and clearer relationships between page elements.', icon: PanelsTopLeft },
]

export default function UniversityUXPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-6 md:px-10">
        <nav className="flex items-center justify-between border-b border-border pb-5 text-xs text-muted-foreground">
          <Link href="/#work" className="transition-colors hover:text-accent">← Back to selected work</Link>
          <span className="hidden font-mono tracking-wider sm:block">UX CASE STUDY / ACADEMIC PROJECT</span>
        </nav>
        <header className="grid gap-10 border-b border-border py-14 md:py-20 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-accent">Human-computer interaction · Figma · Mobile UI</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.05em] md:text-7xl">University website<br/><span className="text-muted-foreground">mobile UX redesign.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">A Figma-based course project exploring a mobile redesign of a university website, with a focus on screen structure, navigation and usability.</p>
            <div className="mt-8 flex flex-wrap gap-2">{['Figma','Mobile UI','Screen structure','Navigation','Interaction design'].map(tag=><span key={tag} className="border border-border bg-card px-3 py-1.5 font-mono text-[10px] text-muted-foreground">{tag}</span>)}</div>
          </div>
          <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden border border-border bg-[#e9edf5]">
            <div className="absolute inset-8 border border-[#244ed8]/20"/><div className="absolute inset-16 border border-[#244ed8]/25"/>
            <div className="relative flex h-56 w-32 flex-col overflow-hidden rounded-[1.5rem] border-[5px] border-[#26344c] bg-white shadow-xl">
              <div className="h-5 bg-[#26344c]"/><div className="p-3"><div className="h-3 w-16 bg-[#244ed8]/80"/><div className="mt-3 h-16 bg-[#dce4f7]"/><div className="mt-3 h-2 w-full bg-[#d7dce5]"/><div className="mt-2 h-2 w-4/5 bg-[#d7dce5]"/><div className="mt-4 grid grid-cols-2 gap-2"><div className="h-9 bg-[#e8edf8]"/><div className="h-9 bg-[#e8edf8]"/></div><div className="mt-3 h-7 bg-[#244ed8]"/></div>
            </div>
            <span className="absolute bottom-4 right-5 font-mono text-[9px] uppercase tracking-[.18em] text-[#244ed8]/70">Mobile interface concept</span>
          </div>
        </header>
        <div className="grid gap-12 py-14 lg:grid-cols-[190px_1fr] lg:gap-16">
          <aside className="hidden lg:block"><div className="sticky top-8 space-y-4 border-l border-border pl-4 text-xs text-muted-foreground"><p className="mb-5 font-mono uppercase tracking-widest text-foreground/70">On this page</p><a className="block hover:text-accent" href="#overview">Overview</a><a className="block hover:text-accent" href="#approach">Design approach</a><a className="block hover:text-accent" href="#scope">Project scope</a></div></aside>
          <div className="min-w-0 space-y-16">
            <section id="overview"><p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">01 / PROJECT OVERVIEW</p><h2 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Make the university website easier to use on a phone.</h2><p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">The project focused on adapting the university website experience for mobile screens. I reviewed the page structure and navigation, then used Figma to develop revised mobile layouts and explore clearer ways to organise the content.</p></section>
            <section id="approach"><p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">02 / DESIGN APPROACH</p><div className="grid gap-4 md:grid-cols-3">{focus.map((item,index)=>{const Icon=item.icon;return <article key={item.title} className="border border-border bg-card p-6"><p className="font-mono text-[10px] text-accent">0{index+1} / FOCUS</p><Icon className="mt-5 h-5 w-5 text-accent"/><h3 className="mt-4 text-lg font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.detail}</p></article>})}</div></section>
            <section id="scope"><p className="mb-5 font-mono text-[11px] uppercase tracking-[.16em] text-accent">03 / PROJECT SCOPE</p><h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">A design exercise, not a production deployment.</h2><p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">This case study describes the Figma-based mobile redesign work. It does not claim that the redesigned website was implemented, deployed or validated through formal user testing.</p></section>
            <footer className="flex flex-col justify-between gap-4 border-t border-border pt-7 sm:flex-row sm:items-center"><div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">End of case study</p><p className="mt-2 text-sm text-foreground/75">University Website · Mobile UX Redesign</p></div><Link href="/#work" className="inline-flex items-center gap-2 text-sm text-accent">Back to selected work <ArrowUpRight className="h-4 w-4"/></Link></footer>
          </div>
        </div>
      </div>
    </main>
  )
}
