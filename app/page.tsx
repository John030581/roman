"use client"

import { useRef, useState, useEffect, lazy, Suspense } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ParticleCanvas } from "@/components/particle-canvas"
import { HeroSection } from "@/components/sections/hero-section"
import { MobileMenu } from "@/components/layout/mobile-menu"

// Lazy load sections for better performance
const AboutSection = lazy(() =>
  import("@/components/sections/about-section").then((mod) => ({ default: mod.AboutSection })),
)
const SkillsSection = lazy(() =>
  import("@/components/sections/skills-section").then((mod) => ({ default: mod.SkillsSection })),
)
const ProjectsSection = lazy(() =>
  import("@/components/sections/projects-section").then((mod) => ({ default: mod.ProjectsSection })),
)
const ExperienceSection = lazy(() =>
  import("@/components/sections/experience-section").then((mod) => ({ default: mod.ExperienceSection })),
)
const ResumeSection = lazy(() =>
  import("@/components/sections/resume-section").then((mod) => ({ default: mod.ResumeSection })),
)
const TestimonialsSection = lazy(() =>
  import("@/components/sections/testimonials-section").then((mod) => ({ default: mod.TestimonialsSection })),
)
const ContactSection = lazy(() =>
  import("@/components/sections/contact-section").then((mod) => ({ default: mod.ContactSection })),
)

// Loading fallback component
const SectionLoading = () => (
  <div className="w-full py-12 md:py-24 lg:py-32 flex items-center justify-center">
    <div className="animate-pulse bg-muted/50 rounded-lg w-full max-w-3xl h-[300px]"></div>
  </div>
)

export default function Home() {
  const { scrollYProgress } = useScroll()
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: false })
  const [activeSection, setActiveSection] = useState("hero")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  // Update active section based on scroll position with throttling
  useEffect(() => {
    const sections = ["hero", "about", "skills", "projects", "experience", "resume", "testimonials", "contact"]
    let ticking = false
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 100

          for (const section of sections) {
            const element = document.getElementById(section)
            if (!element) continue

            const offsetTop = element.offsetTop
            const offsetHeight = element.offsetHeight

            if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
              setActiveSection(section)
              break
            }
          }

          ticking = false
          lastScrollY = window.scrollY
        })

        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-background to-background/95 dark:bg-stars relative overflow-hidden">
      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 z-50"
        style={{ scaleX, transformOrigin: "0%" }}
      />

      <Header
        activeSection={activeSection}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Mobile Menu */}
      {isMobileMenuOpen && <MobileMenu activeSection={activeSection} onClose={() => setIsMobileMenuOpen(false)} />}

      <main className="flex-1">
        <section id="hero" ref={heroRef} className="w-full py-24 md:py-32 lg:py-40 relative overflow-hidden">
          {/* Particle background */}
          <div className="absolute inset-0 z-0">
            <ParticleCanvas />
          </div>

          <HeroSection isHeroInView={isHeroInView} />
        </section>

        <Suspense fallback={<SectionLoading />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <SkillsSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <ResumeSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <TestimonialsSection />
        </Suspense>

        <Suspense fallback={<SectionLoading />}>
          <ContactSection />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
