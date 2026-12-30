import { Playground } from '@/components/playground'
import { SpatialRoom } from '@/components/spatial-room'
import { SiteNav } from '@/components/site-nav'
import { HeroSection } from '@/components/hero-section'
import { WorkSection } from '@/components/work-section'
import { AboutSection } from '@/components/about-section'
import { ExperienceSection } from '@/components/experience-section'
import { SkillsSection } from '@/components/skills-section'
import { EducationSection } from '@/components/education-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
 return <div className="min-h-screen isolate"><SpatialRoom/><SiteNav/><main><HeroSection/><Playground/><WorkSection/><AboutSection/><ExperienceSection/><SkillsSection/><EducationSection/><ContactSection/></main><SiteFooter/></div>
}
