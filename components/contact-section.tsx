import { Mail, ArrowUpRight } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <p className="section-kicker font-mono text-xs">06 / CONTACT.SH</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight text-balance md:text-6xl">
          Have an interesting problem to solve?
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
          I’m interested in software engineering opportunities across application development,
          XR and interactive systems. If my experience could be relevant to your team, I’d be
          happy to connect.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="mailto:rabiyabasri2025@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">
            <Mail className="h-4 w-4" /> Send me an email <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-mono text-xs text-foreground transition-colors hover:border-accent/50">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <p className="mt-8 font-mono text-[10px] tracking-wider text-muted-foreground">GERMANY <span className="text-accent">·</span> OPEN TO SOFTWARE & XR OPPORTUNITIES</p>
      </div>
    </section>
  )
}
