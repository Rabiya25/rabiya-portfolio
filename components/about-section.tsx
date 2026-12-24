const EDUCATION = [
  { degree: 'M.Sc. Software Engineering', place: 'Hochschule Heilbronn, Germany', note: 'Completed August 2026' },
  { degree: 'Bachelor of Computer Applications', place: 'The Oxford College of Science, Bangalore' },
]

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="section-kicker font-mono text-xs">02 / ABOUT.MD</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">Engineering ideas into interactive experiences.</h2>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            I completed my M.Sc. in Software Engineering at Hochschule Heilbronn in August 2026.
            My experience combines software development, industrial applications and immersive
            technologies, including several roles at Siemens Healthineers.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            I am interested in engineering roles where software meets real-world systems — from
            data processing and visualization to interactive XR applications. I value clear
            problem-solving, thoughtful implementation and technology that makes complex
            information easier to understand.
          </p>
        </div>
        <div className="lg:pt-14">
          <p className="font-mono text-xs tracking-widest text-accent">EDUCATION.LOG</p>
          <ul className="mt-6 space-y-6">
            {EDUCATION.map(item => <li key={item.degree} className="border-l border-accent/50 pl-5">
              <p className="font-medium text-foreground">{item.degree}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.place}</p>
              {item.note && <p className="mt-1 font-mono text-xs text-accent">{item.note}</p>}
            </li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
