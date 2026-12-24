const SKILL_GROUPS = [
  {
    title: 'XR, 3D & SPATIAL INTERACTION',
    items: ['AR / MR / VR', 'Unity', 'C#', 'Unity URP', 'OpenXR', 'XR Interaction Toolkit', 'Magic Leap 2', 'Oculus Quest 2', 'Hand Tracking', 'Spatial UI', 'World-Space Interfaces'],
  },
  {
    title: 'UX & INTERACTION DESIGN',
    items: ['Interaction Design', 'Spatial Interaction', 'Operator Usability Testing', 'User-Focused Prototyping', 'Reusable Interaction Patterns', 'Requirements Clarification', 'Figma'],
  },
  {
    title: 'SOFTWARE & ENGINEERING',
    items: ['C#', 'C++', 'Python', '.NET', 'Modular Architecture', 'Data Structures & Algorithms', 'Design Patterns', 'Debugging', 'Performance Profiling'],
  },
  {
    title: '3D, DATA & PROTOTYPING',
    items: ['Blender', 'CAD / GLB / glTF', 'Runtime Asset Loading', 'Real-Time 3D Visualisation', 'Fusion 360', '3D Printing', 'Selenium', 'pandas', 'CSV / JSON'],
  },
  {
    title: 'TESTING & DEVELOPMENT TOOLS',
    items: ['Unity Test Framework', 'Edit Mode Testing', 'Play Mode Testing', 'Functional Testing', 'Integration Testing', 'Software Validation', 'Git', 'Visual Studio', 'Visual Studio Code'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">04 / TOOLKIT.YML</p>
        <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">A practical, cross-disciplinary toolkit.</h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground md:text-right">Technical development, spatial UX, prototyping and software quality.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <article key={group.title} data-tilt className="interactive-glow rounded-2xl border border-border bg-card/50 p-6 transition-colors hover:border-accent/40">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-[10px] tracking-[.14em] text-accent">{group.title}</h3>
                <span className="font-mono text-[10px] text-muted-foreground/60">0{index + 1}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map(item => <li key={item} className="interactive-chip rounded-lg border border-border bg-background/70 px-3 py-2 text-xs text-foreground/80">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
