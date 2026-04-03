import { ThemeProvider, AnimatedBackground, EnhancedNavigation, StatsSectionNew, ServicesSection, TimelineSection } from '@components'
import { Hero } from '@components/Hero'
import { About } from '@components/About'
import { SkillsModern } from '@components/SkillsModern'
import { TechnologiesModern } from '@components/TechnologiesModern'
import { CertificationsModern } from '@components/CertificationsModern'
import { Contact } from '@components/Contact'
import { Footer } from '@components/Footer'
import { ScrollProgress } from '@components/ScrollProgress'
import { LoadingBar } from '@components/LoadingBar'
import { ProjectsShowcaseNew } from '@components/ProjectsShowcaseNew'

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative">
        <AnimatedBackground />
        <LoadingBar />
        
        <div className="relative z-10">
          <EnhancedNavigation />
          
          {/* Main Content */}
          <section id="hero" className="pt-20">
            <Hero />
          </section>
          
          <About />
          
          <section id="skills">
            <SkillsModern />
          </section>

          <section id="technologies">
            <TechnologiesModern />
          </section>
          
          <section id="services">
            <ServicesSection />
          </section>
          
          <StatsSectionNew />
          
          <ProjectsShowcaseNew />
          
          <section id="timeline">
            <TimelineSection />
          </section>
          
          <section id="certificates">
            <CertificationsModern />
          </section>
          
          <section id="contact">
            <Contact />
          </section>
          
          <Footer />
          <ScrollProgress />
        </div>
      </div>
    </ThemeProvider>
  )
}
