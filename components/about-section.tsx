export function AboutSection() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="section-kicker font-mono text-xs">02 / ABOUT.MD</p>
          <h2 className="mt-3 max-w-xl text-4xl font-bold tracking-tight text-balance md:text-5xl">I like building technology people can actually interact with.</h2>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            I’m a Software Engineer with an M.Sc. in Software Engineering from Hochschule Heilbronn.
            My experience spans industrial software, data-driven visualization and immersive
            applications, including internship, working-student and thesis work at Siemens Healthineers.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            I’m drawn to problems where software connects with the physical or spatial world:
            making engineering data easier to explore, designing clear interactions, and turning
            technical concepts into working applications. I enjoy moving between implementation,
            testing and understanding how people use what we build.
          </p>
        </div>
        <div className="space-y-7 lg:pt-12">
          <div className="rounded-2xl border border-border bg-card/60 p-6">
            <p className="font-mono text-[10px] tracking-[.18em] text-accent">WHAT I BRING</p>
            <div className="mt-5 space-y-4">
              {[
                ['Build', 'C# / Unity applications and interactive XR experiences'],
                ['Connect', 'Structured data, 3D content and real-time visualization'],
                ['Improve', 'Usability testing, debugging and workflow optimization'],
              ].map(([label, detail]) => <div key={label} className="grid gap-2 border-b border-border pb-4 last:border-0 last:pb-0 sm:grid-cols-[88px_1fr]">
                <span className="font-mono text-xs text-accent">{label}</span>
                <span className="text-sm leading-6 text-muted-foreground">{detail}</span>
              </div>)}
            </div>
          </div>
          <p className="font-mono text-[10px] leading-6 tracking-wide text-muted-foreground">CURRENT FOCUS <span className="text-accent">/</span> SOFTWARE ENGINEERING · XR · INTERACTIVE SYSTEMS</p>
        </div>
      </div>
    </section>
  )
}
