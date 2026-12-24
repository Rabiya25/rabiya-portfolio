export function AboutSection() {
  const principles = [
    ['01', 'Engineering first', 'I enjoy understanding how a system works, then building the software that makes it useful.'],
    ['02', 'Human-centred interaction', 'I care about how people navigate complex tools, especially in spatial and industrial contexts.'],
    ['03', 'From prototype to validation', 'I move between implementation, debugging and testing with the people who use the result.'],
  ]
  return (
    <section id="about" className="border-b border-border bg-[#eeeee8]">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">01 / Profile</p><h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Curious about the space between code and people.</h2></div>
          <div><p className="max-w-3xl text-xl leading-relaxed tracking-tight text-foreground/90 md:text-2xl">My work sits at the intersection of software engineering, real-time 3D and interaction design.</p><p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">I completed my M.Sc. in Software Engineering at Hochschule Heilbronn and worked across internship, working-student and thesis roles at Siemens Healthineers. That experience gave me the opportunity to work on industrial software tools, data-driven 3D workflows and an augmented-reality visualization framework.</p><p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">I also bring experience in Python-based data collection and platform quality operations. I like working across disciplines: understanding the technical constraints, building a considered solution and checking that it makes sense in practice.</p></div>
        </div>
        <div className="mt-16 grid border-y border-border md:grid-cols-3">{principles.map(([n,title,desc],i)=><article key={n} className={`py-6 md:px-7 md:py-8 ${i!==2?'border-b border-border md:border-b-0 md:border-r':''} md:first:pl-0`}><p className="font-mono text-[10px] text-accent">{n} / APPROACH</p><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{desc}</p></article>)}</div>
      </div>
    </section>
  )
}
