const EXPERIENCE = [
  { period: '2024 — 2026', role: 'Intern · Working Student · Master’s Thesis', company: 'Siemens Healthineers', points: ['Developed Unity/C# industrial AR and XR applications for interactive 3D engineering visualization.', 'Built data-driven visualization workflows and integrated measurement data, 3D assets and JSON.', 'Optimized a visualization workflow from 1–5 minutes to 1–2 seconds.', 'Worked on runtime asset loading, model interaction, filtering, debugging and usability testing.'], stack: 'C# · Unity · .NET · OpenXR · Magic Leap 2' },
  { period: 'OCT 2023 — FEB 2024', role: 'Student Assistant · Data Mining', company: 'Technical University of Munich', points: ['Developed Python automation workflows for data collection using Selenium and BeautifulSoup.', 'Processed and analyzed structured datasets using pandas, Jupyter and Google Colab.'], stack: 'Python · Selenium · pandas' },
  { period: 'FEB 2021 — FEB 2023', role: 'Platform Experience Associate', company: 'Accenture', points: ['Worked in content moderation, platform safety and operational issue resolution.', 'Applied structured quality assurance and collaborated with international teams.'], stack: 'Platform Safety · QA · Operations' },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">03 / CAREER.LOG</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">Experience, commit by commit.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">A path through software, industrial innovation and interactive systems.</p>
        <div className="ml-3 mt-12 space-y-8 border-l border-accent/40 pl-7 md:ml-5 md:pl-9">
          {EXPERIENCE.map(job => <article key={job.role} className="timeline-card rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-accent/40 md:p-8">
            <p className="font-mono text-xs tracking-widest text-accent">{job.period}</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{job.role}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {job.points.map(point => <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{point}</li>)}
            </ul>
            <p className="mt-6 border-t border-border pt-4 font-mono text-xs text-muted-foreground">{job.stack}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
