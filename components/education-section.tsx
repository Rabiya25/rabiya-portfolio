const EDUCATION = [
  {
    degree: 'M.Sc. Software Engineering',
    institution: 'Hochschule Heilbronn — University of Applied Sciences',
    period: 'COMPLETED · AUGUST 2026',
    focus: 'Software engineering, interactive systems and applied development.',
    thesis: 'Master’s thesis: AR visualization of radiation leakage measurements.',
  },
]

export function EducationSection() {
  return (
    <section id="education" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">05 / EDUCATION.JSON</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">The academic foundation.</h2>
        <div className="mt-10 max-w-3xl">
          {EDUCATION.map(item => (
            <article key={item.degree} className="relative rounded-2xl border border-border bg-card/60 p-6 md:p-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-[10px] tracking-[.16em] text-accent">{item.period}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.degree}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p>
                </div>
                <span className="w-fit rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 font-mono text-[10px] text-accent">COMPLETED</span>
              </div>
              <p className="mt-6 border-t border-border pt-5 text-sm leading-7 text-muted-foreground">{item.focus}</p>
              <p className="mt-3 text-sm leading-7 text-foreground/80">{item.thesis}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
