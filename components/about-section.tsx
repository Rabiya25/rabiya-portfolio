import Image from 'next/image'

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border bg-muted">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div><div><h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">About me</h2><Image src="/images/rabiya.jpg" alt="Portrait of Rabiya Basri" width={220} height={275} className="mt-8 aspect-[4/5] object-cover"/></div></div>
          <div><p className="max-w-2xl text-lg leading-8">I hold an M.Sc. in Software Engineering from Hochschule Heilbronn. At Siemens Healthineers, I worked as an intern, working student and thesis student on C#/.NET automation, data processing and Unity visualization. Before that, I wrote Python and Selenium scripts for data collection at TU Munich.</p></div>
        </div>
      </div>
    </section>
  )
}
