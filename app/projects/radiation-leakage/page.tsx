import Link from 'next/link'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { RadiationWorkflowExplorer } from '@/components/radiation-workflow-explorer'

const capabilities = [
  ['Spatial interface', 'Repositionable world-space panels designed for use in the AR environment.'],
  ['Hand interaction', 'Hand tracking integrated into the Magic Leap 2 interaction experience.'],
  ['Measurement exploration', 'Threshold-based filtering to help inspect the visualization.'],
  ['3D data integration', 'CSV measurement data connected with GLB model assets.'],
]

const stack = ['Unity', 'C#', 'Magic Leap 2', 'OpenXR', 'XR Interaction Toolkit', 'CSV', 'GLB', 'Android plugins']

export default function RadiationLeakagePage() {
  return (
    <main className="min-h-screen bg-[#0b1118] text-[#e7edf2]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-6 md:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-5 text-xs text-slate-400">
          <Link href="/#work" className="transition-colors hover:text-white">← Back to selected work</Link>
          <span className="hidden font-mono tracking-wider sm:block">MASTER'S THESIS / 2025–26</span>
        </nav>

        <header className="grid gap-10 border-b border-white/10 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.18em] text-emerald-300">Industrial XR · Master's thesis · Siemens Healthineers</p>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-.04em] md:text-6xl">Radiation leakage<br /><span className="text-slate-400">visualization framework</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">A modular Unity and C# augmented-reality application connecting structured measurement data with a 3D collimator model for spatial inspection on Magic Leap 2.</p>
            <div className="mt-8 flex flex-wrap gap-2">{stack.map(item => <span key={item} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 font-mono text-[10px] text-slate-300">{item}</span>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10">
            <div className="bg-[#101923] p-5"><p className="font-mono text-[10px] text-slate-500">PLATFORM</p><p className="mt-2 text-sm text-white">Magic Leap 2</p></div>
            <div className="bg-[#101923] p-5"><p className="font-mono text-[10px] text-slate-500">ENGINE</p><p className="mt-2 text-sm text-white">Unity / C#</p></div>
            <div className="bg-[#101923] p-5"><p className="font-mono text-[10px] text-slate-500">INTERACTION</p><p className="mt-2 text-sm text-white">Hand tracking</p></div>
            <div className="bg-[#101923] p-5"><p className="font-mono text-[10px] text-slate-500">VALIDATION</p><p className="mt-2 text-sm text-white">Operator usability testing</p></div>
          </div>
        </header>

        <div className="grid gap-12 py-14 lg:grid-cols-[190px_1fr] lg:gap-16">
          <aside className="hidden lg:block"><div className="sticky top-8 space-y-4 border-l border-white/10 pl-4 text-xs text-slate-500">
            <p className="mb-5 font-mono uppercase tracking-widest text-slate-400">On this page</p>
            <a className="block hover:text-emerald-300" href="#overview">Overview</a>
            <a className="block hover:text-emerald-300" href="#workflow">Workflow explorer</a>
            <a className="block hover:text-emerald-300" href="#interaction">Spatial interaction</a>
            <a className="block hover:text-emerald-300" href="#engineering">Engineering work</a>
            <a className="block hover:text-emerald-300" href="#validation">Validation</a>
          </div></aside>

          <div className="min-w-0 space-y-20">
            <section id="overview" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300"><span>01</span><span className="h-px w-8 bg-emerald-300/50" /><span>Project overview</span></p>
              <div className="grid gap-8 xl:grid-cols-[1fr_.85fr]">
                <div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Make engineering measurements explorable in spatial context.</h2>
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">The thesis focused on an AR framework for visualizing radiation leakage measurements around a 3D collimator model. The application brought measurement data and 3D assets into one spatial workflow, with controls for inspecting the visualization.</p>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">The work combined Unity application development, data and asset integration, spatial interface design, hand tracking and usability testing with operators in the intended use context.</p>
                </div>
                <div className="border border-white/10 bg-[#101923] p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Project capabilities</p>
                  <div className="mt-4 space-y-4">{capabilities.map(([title, detail]) => <div key={title} className="flex gap-3 border-b border-white/[.07] pb-4 last:border-0 last:pb-0"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /><div><h3 className="text-sm font-medium text-slate-100">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{detail}</p></div></div>)}</div>
                </div>
              </div>
            </section>

            <section id="workflow" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300"><span>02</span><span className="h-px w-8 bg-emerald-300/50" /><span>Data and application workflow</span></p>
              <h2 className="mb-7 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">Follow the path from measurement data to spatial inspection.</h2>
              <RadiationWorkflowExplorer />
            </section>

            <section id="interaction" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300"><span>03</span><span className="h-px w-8 bg-emerald-300/50" /><span>Spatial interaction</span></p>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="border border-white/10 bg-[#101923] p-6"><p className="font-mono text-[10px] tracking-wider text-emerald-300">WORLD-SPACE UI</p><h3 className="mt-3 text-xl font-semibold">Controls placed in the spatial environment.</h3><p className="mt-3 text-sm leading-7 text-slate-400">The interface used repositionable panels so users could adjust where controls appeared in relation to the AR visualization.</p></div>
                <div className="border border-white/10 bg-[#101923] p-6"><p className="font-mono text-[10px] tracking-wider text-emerald-300">HAND TRACKING</p><h3 className="mt-3 text-xl font-semibold">Interaction beyond a conventional screen.</h3><p className="mt-3 text-sm leading-7 text-slate-400">Hand tracking was integrated into the Magic Leap 2 experience, supporting direct interaction with the spatial interface.</p></div>
                <div className="border border-white/10 bg-[#101923] p-6"><p className="font-mono text-[10px] tracking-wider text-emerald-300">THRESHOLD FILTERING</p><h3 className="mt-3 text-xl font-semibold">Focus the visualization.</h3><p className="mt-3 text-sm leading-7 text-slate-400">Threshold-based filtering provided a way to narrow the displayed measurement information during inspection.</p></div>
                <div className="border border-white/10 bg-[#101923] p-6"><p className="font-mono text-[10px] tracking-wider text-emerald-300">MODULAR APPLICATION</p><h3 className="mt-3 text-xl font-semibold">Separate concerns, connect the workflow.</h3><p className="mt-3 text-sm leading-7 text-slate-400">The application was structured as modular Unity and C# components, with data, 3D assets and XR interaction brought together in the runtime experience.</p></div>
              </div>
            </section>

            <section id="engineering" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300"><span>04</span><span className="h-px w-8 bg-emerald-300/50" /><span>Engineering implementation</span></p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">The engineering work behind the experience.</h2>
              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {[
                  ['Unity and C#', 'Developed a modular AR application and integrated the visualization workflow.'],
                  ['Data and assets', 'Connected CSV measurement data with GLB assets for use in the 3D environment.'],
                  ['XR runtime', 'Worked with OpenXR, XR Interaction Toolkit, Magic Leap SDK and Android plugins.'],
                  ['Testing', 'Validated the application and interaction flow, including usability testing with operators.'],
                ].map(([label, detail], index) => <div key={label} className="grid gap-3 py-5 md:grid-cols-[180px_1fr]"><p className="font-mono text-xs text-emerald-200">{String(index + 1).padStart(2, '0')} / {label}</p><p className="text-sm leading-7 text-slate-400">{detail}</p></div>)}
              </div>
            </section>

            <section id="validation" className="scroll-mt-10">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.16em] text-emerald-300"><span>05</span><span className="h-px w-8 bg-emerald-300/50" /><span>Validation and reflection</span></p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">Test the interaction in the context where it matters.</h2>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400">The work included usability testing with operators in the intended use context. This was important because the success of an AR visualization depends not only on rendering the model and data, but also on whether people can understand and interact with the information in the spatial environment.</p>
              <div className="mt-8 border border-emerald-300/20 bg-emerald-300/[.04] p-5 sm:p-7"><p className="font-mono text-[10px] tracking-widest text-emerald-300">PROJECT CONTEXT</p><p className="mt-3 text-sm leading-7 text-slate-300">This case study describes the non-confidential technical scope of the thesis. It intentionally excludes proprietary Siemens data, internal screenshots and real measurement values.</p></div>
            </section>

            <footer className="flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center"><div><p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">End of case study</p><p className="mt-2 text-sm text-slate-300">AR Framework for Radiation Leakage Visualization</p></div><Link href="/#work" className="inline-flex items-center gap-2 text-sm text-emerald-300 transition-colors hover:text-white">Back to selected work <ArrowUpRight className="h-4 w-4" /></Link></footer>
          </div>
        </div>
      </div>
    </main>
  )
}
