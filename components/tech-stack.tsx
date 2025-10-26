"use client"

import { motion } from "framer-motion"
import { memo } from "react"
import { ReactElement } from "react"

interface TechStackProps {
  title: string
  technologies: { name: string; icon: ReactElement }[]
}

export const TechStack = memo(function TechStack({ title, technologies }: TechStackProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
      }}
      className="w-full"
    >
      <h3 className="text-xl font-medium mb-4 text-center">{title}</h3>
      <div className="flex flex-wrap justify-center gap-6">
        {technologies.map((tech) => (
          <motion.div
            key={tech.name}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="flex flex-col items-center"
          >
            <div className="p-3 bg-background rounded-lg shadow-md border border-border/50 mb-2">{tech.icon}</div>
            <span className="text-sm text-muted-foreground">{tech.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
})