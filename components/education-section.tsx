const EDUCATION = [
  {
    degree: 'M.Sc. Software Engineering',
    institution: 'Hochschule Heilbronn — University of Applied Sciences',
    period: 'MAR 2023 — AUG 2026',
    grade: '1.3',
    focus: 'Major: Human-Computer Interaction, Advanced Software Engineering and IT Management.',
    thesis: 'Master’s thesis: AR Framework for Radiation Leakage Visualization.',
  },
  {
    degree: 'Bachelor of Computer Applications',
    institution: 'The Oxford College of Science, Bangalore, India',
    period: 'JUL 2017 — SEP 2020',
    grade: '7/10 CGPA',
    focus: 'Undergraduate degree in computer applications.',
    thesis: '',
  },
]

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">06 / EDUCATION</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Academic foundation.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {EDUCATION.map(item => (
            <article key={item.degree} data-tilt className="interactive-glow rounded-2xl border border-border bg-card/60 p-6 md:p-8">
              <p className="font-mono text-[10px] tracking-[.16em] text-accent">{item.period}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.degree}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p>
              <p className="mt-5 inline-flex rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 font-mono text-xs text-accent">Grade: {item.grade}</p>
              <p className="mt-5 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">{item.focus}</p>
              {item.thesis && <p className="mt-3 text-sm leading-7 text-foreground/80">{item.thesis}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
