"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

interface ExperienceItemProps {
  title: string
  company: string
  period: string
  description: string
  tags?: string[]
}

export function ExperienceItem({ title, company, period, description, tags = [] }: ExperienceItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      className="space-y-2 text-left relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-emerald-500 before:to-blue-500/30 after:absolute after:left-[-0.3125rem] after:top-2 after:h-2.5 after:w-2.5 after:rounded-full after:border-2 after:border-blue-500 after:bg-background"
    >
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-emerald-500">
            {title}
          </h3>
          <p className="text-muted-foreground">{company}</p>
        </div>
        <div className="text-sm text-muted-foreground bg-blue-500/10 px-3 py-1 rounded-full">{period}</div>
      </div>
      <p>{description}</p>
      <div className="flex flex-wrap gap-2 pt-2">
        {tags.map((tag, index) => (
          <Badge key={index} variant="outline" className="bg-blue-500/5 border-blue-500/20 text-blue-500/80">
            {tag}
          </Badge>
        ))}
      </div>
    </motion.div>
  )
}
