import { InspectionScene } from '@/components/inspection-scene'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: "AR Radiation Leakage 3D Visualization | Rabiya Basri",
  description: "Unity/C# augmented-reality thesis project for Magic Leap 2, covering measurement-data processing, GLB asset loading, spherical visualization and controller-based interaction.",
}
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { RadiationWorkflowExplorer } from '@/components/radiation-workflow-explorer'

const capabilities = [
  ['Spatial interface', 'Repositionable world-space panels designed for use in the AR environment.'],
  ['Controller interaction', 'Controller-based ray interaction, touchpad scaling and spatial UI manipulation.'],
  ['Measurement exploration', 'Threshold-based filtering to help inspect the visualization.'],
  ['Runtime data and model loading', 'CSV measurement datasets and GLB collimator models loaded independently on the device.'],
]

const stack = ['Unity', 'C#', 'Magic Leap 2', 'OpenXR', 'XR Interaction Toolkit', 'CSV', 'GLB', 'Android plugins']

export default function RadiationLeakagePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-6 md:px-10">
        <nav className="flex items-center justify-between border-b border-border pb-5 text-xs text-muted-foreground">
          <Link href="/#work" className="transition-colors hover:text-accent">← Back to selected work</Link>
          <span className="hidden font-mono tracking-wider sm:block">MASTER'S THESIS / 2025–26</span>
        </nav>

        <header className="grid gap-10 border-b border-border py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-accent">Industrial XR · Master's thesis · Siemens Healthineers</p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">AR Radiation Leakage 3D Visualization</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-foreground/75 md:text-lg">A modular Unity and C# augmented-reality application connecting structured measurement data with a 3D collimator model for spatial inspection on Magic Leap 2.</p>
            <div className="mt-8 flex flex-wrap gap-2">{stack.map(item => <span key={item} className="rounded-full border border-border bg-muted/40 px-3 py-1.5 font-mono text-[10px] text-foreground/75">{item}</span>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-px border border-border bg-white/10">
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">PLATFORM</p><p className="mt-2 text-sm font-medium text-foreground">Magic Leap 2</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">ENGINE</p><p className="mt-2 text-sm font-medium text-foreground">Unity / C#</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">RUNTIME INPUTS</p><p className="mt-2 text-sm font-medium text-foreground">CSV data · GLB model</p></div>
            <div className="bg-card p-5"><p className="font-mono text-[10px] text-muted-foreground">XR INTERACTION</p><p className="mt-2 text-sm font-medium text-foreground">Controller · Spatial UI</p></div>
          </div>
        </header>

        <div className="grid gap-12 py-14 lg:grid-cols-[190px_1fr] lg:gap-16">
          <aside className="hidden lg:block"><div className="sticky top-8 space-y-4 border-l border-border pl-4 text-xs text-muted-foreground">
            <p className="mb-5 font-mono uppercase tracking-widest text-muted-foreground">On this page</p>
            <a className="block hover:text-accent" href="#overview">Overview</a>
            <a href="#demo" className="block py-1 text-sm text-muted-foreground hover:text-accent">Demo</a>
            <a className="block py-1 text-sm text-muted-foreground hover:text-accent" href="#workflow">Workflow explorer</a>
            <a className="block hover:text-accent" href="#interaction">Spatial interaction</a>
            <a className="block hover:text-accent" href="#engineering">Engineering work</a>
            <a className="block hover:text-accent" href="#scope">Project scope</a>
          </div></aside>

          <div className="min-w-0 space-y-20">
            <section id="overview" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent"><span>01</span><span className="h-px w-8 bg-accent/50" /><span>Project overview</span></p>
              <div className="grid gap-8 xl:grid-cols-[1fr_.85fr]">
                <div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Viewing measurements around the 3D model</h2>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">The thesis focused on an AR framework for visualizing radiation leakage measurements around a 3D collimator model. The application brought measurement data and 3D assets into one spatial workflow, with controls for inspecting the visualization.</p>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">The work involved extending an existing Unity visualization prototype to Magic Leap 2, implementing on-device data and model loading, angular-coordinate mapping, and controller-based interaction.</p>
                </div>
                <div className="border border-border bg-card p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Project capabilities</p>
                  <div className="mt-4 space-y-4">{capabilities.map(([title, detail]) => <div key={title} className="flex gap-3 border-b border-white/[.07] pb-4 last:border-0 last:pb-0"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><div><h3 className="text-sm font-medium text-foreground">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p></div></div>)}</div>
                </div>
              </div>
            </section>

            <section id="demo" className="scroll-mt-10 py-12">
              <h2 className="text-3xl font-semibold">Interactive demo</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">This is a confidential project, so I cannot demonstrate the real application here. This browser demo illustrates the idea with made-up data: rotate the view, filter by threshold, change the scale and switch on vectors.</p>
              <div className="mx-auto mt-6 max-w-xl"><InspectionScene /></div>
            </section>

            <section id="workflow" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent"><span>02</span><span className="h-px w-8 bg-accent/50" /><span>Data and application workflow</span></p>
              <h2 className="mb-7 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">From CSV data to AR view</h2>
              <RadiationWorkflowExplorer />
            </section>

            <section id="interaction" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent"><span>03</span><span className="h-px w-8 bg-accent/50" /><span>Spatial interaction</span></p>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="border border-border bg-card p-6"><p className="font-mono text-[10px] tracking-wider text-accent">WORLD-SPACE UI</p><h3 className="mt-3 text-xl font-semibold">Movable panels</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">The interface used repositionable panels so users could adjust where controls appeared in relation to the AR visualization.</p></div>
                <div className="border border-border bg-card p-6"><p className="font-mono text-[10px] tracking-wider text-accent">CONTROLLER INPUT</p><h3 className="mt-3 text-xl font-semibold">Ray and touchpad controls</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">Controller-based ray interaction supports UI selection, while touchpad input adjusts the visualization scale. A grab handle allows the world-space UI panel to be repositioned.</p></div>
                <div className="border border-border bg-card p-6"><p className="font-mono text-[10px] tracking-wider text-accent">THRESHOLD FILTERING</p><h3 className="mt-3 text-xl font-semibold">Filtering by value</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">Threshold-based filtering provided a way to narrow the displayed measurement information during inspection.</p></div>
                <div className="border border-border bg-card p-6"><p className="font-mono text-[10px] tracking-wider text-accent">MODULAR APPLICATION</p><h3 className="mt-3 text-xl font-semibold">Modular design</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">The implementation separates data ingestion, angular-coordinate mapping, mesh generation and interaction into modular components. CSV datasets and GLB collimator models are selected at runtime through an Android file-picker workflow.</p></div>
              </div>
            </section>

            <section id="engineering" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent"><span>04</span><span className="h-px w-8 bg-accent/50" /><span>Engineering implementation</span></p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What I built</h2>
              <div className="mt-8 divide-y divide-border border-y border-border">
                {[
                  ['Unity and C#', 'Developed a modular AR application and integrated the visualization workflow.'],
                  ['Runtime file handling', 'Implemented Android file-picker integration to load CSV datasets and GLB models on-device.'],
                  ['XR interaction', 'Implemented controller-based ray interaction, touchpad scaling, visualization rotation and repositionable world-space UI using OpenXR and XR Interaction Toolkit.'],
                  ['Spatial visualization', 'Mapped angular measurement coordinates onto a spherical visualization surrounding the digital collimator model, with vector- and color-based representations.']
                ].map(([label, detail], index) => <div key={label} className="grid gap-3 py-5 md:grid-cols-[180px_1fr]"><p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')} / {label}</p><p className="text-sm leading-7 text-muted-foreground">{detail}</p></div>)}
              </div>
            </section>

            <section id="scope" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-accent"><span>05</span><span className="h-px w-8 bg-accent/50" /><span>Project scope</span></p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">What the project covers</h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground">The framework extends an existing Unity-based desktop visualization prototype to a standalone Magic Leap 2 application. CSV measurement datasets and GLB collimator models can be selected and loaded on-device through Android file access, without a network or cloud dependency.</p><p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">The visualization is positioned around a digital collimator model in the AR scene. It does not perform physical registration of the virtual model to a real collimator; that was outside the thesis scope.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2"><div className="border border-border bg-card p-5"><p className="font-mono text-[10px] tracking-widest text-accent">DATA HANDLING</p><p className="mt-3 text-sm leading-6 text-muted-foreground">Associate structured measurement records with the corresponding collimator geometry and 3D assets.</p></div><div className="border border-border bg-card p-5"><p className="font-mono text-[10px] tracking-widest text-accent">APPLICATION INTERACTION</p><p className="mt-3 text-sm leading-6 text-muted-foreground">Provide spatial controls for navigating the model and filtering measurement information.</p></div></div>
              <div className="mt-8 border border-accent/20 bg-accent/[.04] p-5 sm:p-7"><p className="font-mono text-[10px] tracking-widest text-accent">PROJECT CONTEXT</p><p className="mt-3 text-sm leading-7 text-foreground/75">This case study describes the non-confidential technical scope of the thesis. It excludes proprietary Siemens data, internal screenshots and real measurement values.</p></div>
            </section>

            <footer className="flex flex-col justify-between gap-4 border-t border-border pt-7 sm:flex-row sm:items-center"><div><p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">End of case study</p><p className="mt-2 text-sm text-foreground/75">AR Framework for Radiation Leakage Visualization</p></div><Link href="/#work" className="inline-flex items-center gap-2 text-sm text-accent transition-colors hover:text-accent">Back to selected work <ArrowUpRight className="h-4 w-4" /></Link></footer>
          </div>
        </div>
      </div>
    </main>
  )
}
