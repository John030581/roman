"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export function NavLink({ href, isActive, children }) {
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-200 hover:text-primary relative ${
        isActive ? "text-primary" : "text-foreground/80"
      }`}
    >
      {children}
      {isActive && (
        <motion.div
          layoutId="activeNavIndicator"
          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-blue-600 dark:from-blue-300 dark:to-blue-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </Link>
  )
}
