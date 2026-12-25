import { ArrowUpRight, Mail } from 'lucide-react'

export function ContactSection() {
 const currentYear = new Date().getFullYear()
 return <section id="contact" className="bg-[#17212b] text-[#f5f4ef]"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
  <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#a6baff]">06 / Contact</p><h2 className="mt-6 max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.05em] md:text-7xl">Let’s build<br/><span className="text-[#a6baff]">useful software.</span></h2><p className="mt-7 max-w-xl text-sm leading-7 text-white/60 md:text-base">I’m interested in software engineering roles involving C#/.NET, application development, data integration and interactive 3D systems. I’d welcome a conversation about how my experience could contribute to your team.</p></div>
  <div className="flex flex-col items-start gap-3 lg:items-end"><a href="mailto:rabiyabasri2025@gmail.com" className="interactive-button inline-flex items-center gap-3 bg-[#a6baff] px-6 py-4 text-xs font-semibold text-[#17212b]">rabiyabasri2025@gmail.com <Mail className="h-4 w-4"/></a><a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs text-white/70 transition-colors hover:border-white/60 hover:text-white">Connect on LinkedIn <ArrowUpRight className="h-4 w-4"/></a></div></div>
  <div className="mt-20 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 font-mono text-[9px] uppercase tracking-widest text-white/45 sm:flex-row"><span>Rabiya Basri / Software Engineer · C#/.NET · Unity</span><span>Germany · Open to opportunities</span><span>© {currentYear}</span></div>
 </div></section>
}
