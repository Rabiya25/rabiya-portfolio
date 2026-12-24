import { SiteNav } from '@/components/site-nav'
import { InteractiveEffects } from '@/components/interactive-effects'
import { HeroSection } from '@/components/hero-section'
import { WorkSection } from '@/components/work-section'
import { AboutSection } from '@/components/about-section'
import { ExperienceSection } from '@/components/experience-section'
import { SkillsSection } from '@/components/skills-section'
import { EducationSection } from '@/components/education-section'
import { InteractiveTerminal } from '@/components/interactive-terminal'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <InteractiveEffects />
      <SiteNav />
      <main>
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <InteractiveTerminal />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
