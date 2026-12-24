const EXPERIENCE = [
  {
    period: 'JUN 2024 — AUG 2026',
    role: 'Working Student · Master’s Thesis · Intern',
    company: 'Siemens Healthineers AG — Innovation Project Management / Innovation Think Tank',
    points: [
      'Working Student (May–Aug 2026): built C#/.NET tools and JSON workflows to automate technical component assignment and configuration; collaborated with stakeholders to clarify operational requirements and implementation options.',
      'Master’s Thesis (Oct 2025–Mar 2026): developed a modular Unity/C# AR application for Magic Leap 2 to inspect radiation-leakage measurements on a 3D collimator model.',
      'Designed spatial, world-space UI with repositionable panels and threshold-based filtering; integrated hand tracking and conducted usability testing with operators in the intended use context.',
      'Connected CSV measurement data with GLB assets and integrated OpenXR, XR Interaction Toolkit, Magic Leap SDK and Android plugins.',
      'Working Student (Jan–Aug 2025): reduced a 3D data-processing workflow from 1–5 minutes to 1–2 seconds; integrated CAD models at runtime, used Blender to adjust models/materials/textures and tested Unity URP scenes.',
      'Intern, Innovation Think Tank (Jun–Nov 2024): built modular Unity/C# components, reusable object scaling, rotation and alignment interactions, and runtime 3D asset integration workflows.',
    ],
    stack: 'C# · .NET · Unity · Unity URP · Magic Leap 2 · Hand Tracking · OpenXR · XR Interaction Toolkit · Blender · JSON · GLB/glTF',
  },
  {
    period: 'OCT 2023 — FEB 2024',
    role: 'Student Assistant — Data Mining',
    company: 'Technical University of Munich (TUM)',
    points: [
      'Created Python/Selenium scripts for automated data collection and analysed datasets using pandas and Jupyter.',
    ],
    stack: 'Python · Selenium · pandas · Jupyter',
  },
  {
    period: 'FEB 2021 — FEB 2023',
    role: 'Platform Experience Associate',
    company: 'Accenture',
    points: [
      'Analysed complex platform cases against defined quality and safety guidelines and contributed to more consistent processes.',
    ],
    stack: 'Platform Experience · Quality Analysis · Platform Safety',
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">03 / CAREER.LOG</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">Experience across software and technology.</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">From platform operations and data mining to industrial software, spatial interaction design and augmented reality.</p>
        <div className="ml-3 mt-12 space-y-8 border-l border-accent/40 pl-7 md:ml-5 md:pl-9">
          {EXPERIENCE.map(job => <article key={job.company + job.period} data-tilt className="interactive-glow timeline-card rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-accent/40 md:p-8">
            <p className="font-mono text-xs tracking-widest text-accent">{job.period}</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{job.role}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
            <ul className="mt-5 space-y-3">
              {job.points.map(point => <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{point}</li>)}
            </ul>
            <p className="mt-6 border-t border-border pt-4 font-mono text-xs leading-6 text-muted-foreground">{job.stack}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
