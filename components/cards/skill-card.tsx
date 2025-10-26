"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ReactElement } from "react"

interface SkillCardProps {
  icon: ReactElement
  title: string
  skills: string[]
  color: "blue" | "emerald" | "purple" // Removed `?` to make color non-optional
}

export function SkillCard({ icon, title, skills, color = "blue" }: SkillCardProps) {
  const gradientMap: { [key in SkillCardProps["color"]]: string } = {
    blue: "from-blue-950/5 to-blue-950/10 hover:from-blue-950/10 hover:to-blue-950/20 dark:from-blue-900/10 dark:to-blue-900/20 dark:hover:from-blue-900/20 dark:hover:to-blue-900/30",
    emerald:
      "from-emerald-950/5 to-emerald-950/10 hover:from-emerald-950/10 hover:to-emerald-950/20 dark:from-emerald-900/10 dark:to-emerald-900/20 dark:hover:from-emerald-900/20 dark:hover:to-emerald-900/30",
    purple:
      "from-purple-950/5 to-purple-950/10 hover:from-purple-950/10 hover:to-purple-950/20 dark:from-purple-900/10 dark:to-purple-900/20 dark:hover:from-purple-900/20 dark:hover:to-purple-900/30",
  }

  const borderMap: { [key in SkillCardProps["color"]]: string } = {
    blue: "border-blue-500/20 hover:border-blue-500/40",
    emerald: "border-emerald-500/20 hover:border-emerald-500/40",
    purple: "border-purple-500/20 hover:border-purple-500/40",
  }

  const textMap: { [key in SkillCardProps["color"]]: string } = {
    blue: "text-blue-500",
    emerald: "text-emerald-500",
    purple: "text-purple-500",
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card
        className={`flex flex-col h-full min-h-[250px] overflow-hidden ${borderMap[color]} bg-gradient-to-b ${gradientMap[color]} transition-all duration-300 shadow-md hover:shadow-lg`}
      >
        <CardHeader className="flex flex-row items-center gap-4">
          <motion.div
            animate={{
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className={textMap[color]}
          >
            {icon}
          </motion.div>
          <div className="grid gap-1 text-left">
            <CardTitle className={textMap[color]}>{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="flex-1 text-left">
          <ul className="list-disc pl-5 space-y-1">
            {skills.map((skill: string, index: number) => (
              <li key={index} className="text-muted-foreground">{skill}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  )
}