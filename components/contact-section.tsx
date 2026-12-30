import { ArrowUpRight, Mail } from 'lucide-react'

const link = 'inline-flex items-center gap-2 border border-border bg-card px-4 py-2 text-sm hover:border-accent hover:text-accent'

export function ContactSection() {
  return <footer id="contact" className="border-t border-border"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-10">
    <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Rabiya Basri</p>
    <div className="flex flex-wrap gap-3">
      <a href="mailto:rabiyabasri2025@gmail.com" className={link}><Mail className="h-4 w-4"/> rabiyabasri2025@gmail.com</a>
      <a href="https://www.linkedin.com/in/rabiya-basri-a4a38326b/" target="_blank" rel="noopener noreferrer" className={link}>LinkedIn <ArrowUpRight className="h-4 w-4"/></a>
    </div>
  </div></footer>
}
