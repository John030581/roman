"use client"
import Link from "next/link"
import { Brain, Github, Linkedin, Moon, Sun, Blocks } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
import { NavLink } from "@/components/layout/nav-link"

export function Header({ activeSection, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="relative h-8 w-8">
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 20,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="absolute inset-0 text-emerald-500"
            >
              <Blocks className="h-8 w-8" />
            </motion.div>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="absolute inset-0 text-blue-500"
            >
              <Brain className="h-8 w-8" />
            </motion.div>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 dark:from-blue-300 dark:via-emerald-400 dark:to-blue-500">
            Roman Pavlyk
          </span>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex gap-6"
        >
          <NavLink href="#hero" isActive={activeSection === "hero"}>
            Home
          </NavLink>
          <NavLink href="#about" isActive={activeSection === "about"}>
            About
          </NavLink>
          <NavLink href="#skills" isActive={activeSection === "skills"}>
            Skills
          </NavLink>
          <NavLink href="#projects" isActive={activeSection === "projects"}>
            Projects
          </NavLink>
          <NavLink href="#experience" isActive={activeSection === "experience"}>
            Experience
          </NavLink>
          <NavLink href="#resume" isActive={activeSection === "resume"}>
            Resume
          </NavLink>
          <NavLink href="#testimonials" isActive={activeSection === "testimonials"}>
            Testimonials
          </NavLink>
          <NavLink href="#contact" isActive={activeSection === "contact"}>
            Contact
          </NavLink>
        </motion.nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative"
          >
            <motion.div animate={{ rotate: isMobileMenuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              {isMobileMenuOpen ? (
                <motion.div initial={{ rotate: -90 }} animate={{ rotate: 0 }} transition={{ duration: 0.2 }}>
                  ✕
                </motion.div>
              ) : (
                <motion.div
                  className="flex flex-col gap-1.5"
                  initial={{ rotate: 90 }}
                  animate={{ rotate: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="h-0.5 w-5 bg-foreground" />
                  <div className="h-0.5 w-5 bg-foreground" />
                  <div className="h-0.5 w-5 bg-foreground" />
                </motion.div>
              )}
            </motion.div>
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <div className="flex items-center gap-1">
            <Button
              variant={typeof window !== 'undefined' && localStorage.getItem('portfolioView') === 'general' ? 'default' : 'outline'}
              size="sm"
              onClick={() => {
                localStorage.setItem('portfolioView', 'blockchain');
                window.location.reload();
              }}
              className="text-xs px-2 py-1 h-7"
            >
              Blockchain
            </Button>
            <Button
              variant={typeof window !== 'undefined' && localStorage.getItem('portfolioView') === 'general' ? 'default' : 'outline'}
              size="sm"
              onClick={() => {
                localStorage.setItem('portfolioView', 'general');
                window.location.reload();
              }}
              className="text-xs px-2 py-1 h-7"
            >
              General
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {theme === "dark" ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Link
            href="https://github.com/bet81047"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/roman-pavlyk-bb3298358"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-transform hover:scale-110"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Button
            asChild
            className="bg-gradient-to-r from-blue-600 via-emerald-600 to-blue-600 hover:from-blue-700 hover:via-emerald-600 hover:to-blue-700 dark:from-blue-500 dark:via-emerald-500 dark:to-blue-500 dark:hover:from-blue-600 dark:hover:via-emerald-500 dark:hover:to-blue-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-white font-bold"
          >
            <Link href="#contact">Contact Me</Link>
          </Button>
        </motion.div>
      </div>
    </header>
  )
}
