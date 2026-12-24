const SKILL_GROUPS = [
  {
    title: 'XR, 3D & INTERACTION',
    items: ['Unity', 'C#', 'OpenXR', 'Magic Leap 2', 'Oculus Quest 2', 'Hand Tracking', 'AR / VR Development', '3D Visualization'],
  },
  {
    title: 'SOFTWARE DEVELOPMENT',
    items: ['.NET', 'Python', 'JavaScript', 'TypeScript', 'HTML / CSS', 'SQL'],
  },
  {
    title: 'DATA & AUTOMATION',
    items: ['pandas', 'Selenium', 'BeautifulSoup', 'CSV / JSON Workflows', 'Jupyter', 'Google Colab'],
  },
  {
    title: '3D & PROTOTYPING',
    items: ['GLB / glTF', 'Runtime Asset Loading', 'Fusion 360', '3D Printing', 'CAD Integration'],
  },
  {
    title: 'DESIGN & VALIDATION',
    items: ['Figma', 'Interaction Design', 'Usability Testing', 'Git', 'Visual Studio', 'QA & Debugging'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">04 / TOOLKIT.YML</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">A practical, cross-disciplinary toolkit.</h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">Grouped by the kind of work I use these tools for — not just a long keyword list.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <article key={group.title} className="rounded-2xl border border-border bg-card/50 p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[10px] tracking-[.14em] text-accent">{group.title}</h3>
                <span className="font-mono text-[10px] text-muted-foreground/60">0{index + 1}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map(item => <li key={item} className="rounded-lg border border-border bg-background/70 px-3 py-2 text-xs text-foreground/80">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
