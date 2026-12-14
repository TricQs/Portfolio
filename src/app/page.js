import { ScrollPreferences } from '@/components/ScrollEffects'
import AnimatedGradientBackground from '@/components/AnimatedGradientBackground'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import ProjectsSection from '@/components/ProjectsSection'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ExperienceSection from '@/components/ExperienceSection'
import CertificatesSection from '@/components/CertificatesSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <ScrollPreferences>
      {/* 21st.dev Animated Radial Gradient Background (Fixed & Following Scroll) */}
      <AnimatedGradientBackground opacity={1.0} blurAmount="12px" />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Landmark */}
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-[1] bg-transparent focus:outline-none"
      >
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <CertificatesSection />
        <ContactSection />
        <Footer />
      </main>
    </ScrollPreferences>
  )
}
