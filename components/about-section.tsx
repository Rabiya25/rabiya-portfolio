export function AboutSection() {
  const principles = [
    ['01', 'Understand the problem', 'I start by understanding the technical requirement, the data involved and how the software will be used.'],
    ['02', 'Build maintainable software', 'I structure applications around modular components, explicit data flows and integration with existing systems.'],
    ['03', 'Test and improve', 'I use profiling and debugging to investigate performance and functional issues, and user feedback to refine interaction flows.'],
  ]
  return (
    <section id="about" className="border-b border-border bg-[#eeeee8]">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">02 / Profile</p><h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Software engineering for technical applications.</h2></div>
          <div><p className="max-w-3xl text-xl leading-relaxed tracking-tight text-foreground/90 md:text-2xl">I build applications that process engineering data, connect software components and present technical information through interactive tools.</p><p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">I hold an M.Sc. in Software Engineering from Hochschule Heilbronn. At Siemens Healthineers, I progressed through an internship, working-student roles and my master’s thesis, contributing to C#/.NET tools, data-processing workflows and a Unity-based AR application for industrial visualization.</p><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">Earlier, at the Technical University of Munich, I developed Python and Selenium scripts for automated data collection. I enjoy solving problems that require understanding both the software and the technical context in which it operates.</p></div>
        </div>
        <div className="mt-16 grid border-y border-border md:grid-cols-3">{principles.map(([n,title,desc],i)=><article key={n} className={`py-6 md:px-7 md:py-8 ${i!==2?'border-b border-border md:border-b-0 md:border-r':''} md:first:pl-0`}><p className="font-mono text-[10px] text-accent">{n} / APPROACH</p><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{desc}</p></article>)}</div>
      </div>
    </section>
  )
}
