import { InspectionScene } from '@/components/inspection-scene'
import { Mail } from 'lucide-react'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-7xl px-5 flex min-h-[90vh] flex-col justify-center pb-16 pt-16 md:px-10 md:pb-24 md:pt-20">
        <div className="grid items-center gap-12 pt-8 lg:grid-cols-2 lg:gap-12 lg:pt-12">
          <div className="animate-[soft-rise_.7s_ease-out_both]">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">Rabiya Basri</h1>
            <p className="mt-4 text-2xl text-accent">Software Engineer | AR/VR/XR</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">I’m a software engineer with an M.Sc. in Software Engineering, specialising in AR/VR/XR and real-time 3D. I build interactive applications in C#/.NET and Unity that make complex technical data easier to see, explore and use.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="inline-flex items-center bg-accent px-5 py-3.5 text-sm font-semibold text-background">View projects</a>
              <a href="mailto:rabiyabasri2025@gmail.com" className="inline-flex items-center gap-2 border border-border bg-card px-5 py-3.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent"><Mail className="h-4 w-4"/> Contact</a>
              <a href="https://github.com/Rabiya25" target="_blank" rel="noopener noreferrer" className="inline-flex items-center border border-border bg-card px-5 py-3.5 text-sm font-medium hover:border-accent">GitHub</a>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">Based in Germany. Looking for full-time software engineering roles.</p>
          </div>
          <div className="hud mx-auto w-full max-w-[520px] p-3"><InspectionScene/></div>
        </div>
      </div>
    </section>
  )
}
