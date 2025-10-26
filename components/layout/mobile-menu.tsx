"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function MobileMenu({ activeSection, onClose }) {
  const menuItems = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#resume", label: "Resume" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-30 bg-background/95 backdrop-blur-sm pt-16"
    >
      <div className="container px-4 py-6">
        <nav className="flex flex-col space-y-4">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-lg py-2 px-4 rounded-md transition-colors ${
                activeSection === item.href.substring(1) ? "bg-blue-500/10 text-blue-500 font-medium" : "hover:bg-muted"
              }`}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.div>
  )
}
