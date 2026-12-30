import { ArrowUpRight, Mail } from 'lucide-react'

export function ContactSection() {
 const currentYear = new Date().getFullYear()
 return <section id="contact" className="bg-[#17212b] text-[#f5f4ef]"><div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
  <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><h2 className="mt-6 max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.05em] md:text-7xl">Contact</h2><p className="mt-7 max-w-xl text-sm leading-7 text-white/60 md:text-base">I’m looking for software engineering roles in Germany involving C#/.NET, Unity or simulation.</p></div>
  <div className="flex flex-col items-start gap-3 lg:items-end"><a href="mailto:rabiyabasri2025@gmail.com" className="interactive-button inline-flex items-center gap-3 bg-[#a6baff] px-6 py-4 text-xs font-semibold text-[#17212b]">rabiyabasri2025@gmail.com <Mail className="h-4 w-4"/></a><a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs text-white/70 transition-colors hover:border-white/60 hover:text-white">Connect on LinkedIn <ArrowUpRight className="h-4 w-4"/></a></div></div>

 </div></section>
}
