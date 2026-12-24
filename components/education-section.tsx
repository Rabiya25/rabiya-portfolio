const EDUCATION = [
 {degree:'M.Sc. Software Engineering',institution:'Hochschule Heilbronn — University of Applied Sciences',period:'MAR 2023 — AUG 2026',grade:'1.3',focus:'Human-Computer Interaction · Advanced Software Engineering · IT Management',thesis:'AR Framework for Radiation Leakage Visualization'},
 {degree:'Bachelor of Computer Applications',institution:'The Oxford College of Science, Bangalore, India',period:'JUL 2017 — SEP 2020',grade:'7 / 10 CGPA',focus:'Undergraduate degree in computer applications',thesis:''},
]

export function EducationSection() {
 return <section id="education" className="border-b border-border"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
  <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-20"><div><p className="section-kicker font-mono text-[10px] uppercase tracking-[.18em]">05 / Education</p><h2 className="mt-5 max-w-sm text-4xl font-semibold leading-tight tracking-tight md:text-5xl">The academic foundation.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">Formal study in software engineering and computer applications, complemented by applied work in industrial and immersive systems.</p></div>
  <div className="border-t border-border">{EDUCATION.map((item,i)=><article key={item.degree} className="grid gap-5 border-b border-border py-7 sm:grid-cols-[1fr_auto]"><div><p className="font-mono text-[10px] tracking-wider text-accent">{item.period}</p><h3 className="mt-3 text-2xl font-semibold tracking-tight">{item.degree}</h3><p className="mt-2 text-sm text-muted-foreground">{item.institution}</p><p className="mt-5 text-xs leading-6 text-muted-foreground">{item.focus}</p>{item.thesis&&<p className="mt-3 text-xs leading-6"><span className="text-muted-foreground">Thesis / </span>{item.thesis}</p>}</div><div className="sm:text-right"><span className="inline-flex border border-accent/30 px-3 py-2 font-mono text-xs text-accent">Grade {item.grade}</span><p className="mt-4 font-mono text-[9px] text-muted-foreground">0{i+1} / QUALIFICATION</p></div></article>)}</div></div>
 </div></section>
}
