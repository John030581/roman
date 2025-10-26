"use client"

import { motion } from "framer-motion"
import { memo } from "react"
import { Star, Sparkles } from "lucide-react"

interface SkillBadgeProps {
  name: string
  level: "beginner" | "intermediate" | "advanced" | "expert" | "guru"
  color?: "blue" | "emerald" | "purple"
}

export const SkillBadge = memo(function SkillBadge({ name, level, color = "blue" }: SkillBadgeProps) {
  const colorMap = {
    blue: {
      bg: "bg-blue-100 dark:bg-blue-900/20",
      border: "border-blue-200 dark:border-blue-800",
      text: "text-blue-700 dark:text-blue-300",
      icon: "text-blue-500",
    },
    emerald: {
      bg: "bg-emerald-100 dark:bg-emerald-900/20",
      border: "border-emerald-200 dark:border-emerald-800",
      text: "text-emerald-700 dark:text-emerald-300",
      icon: "text-emerald-500",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-900/20",
      border: "border-purple-200 dark:border-purple-800",
      text: "text-purple-700 dark:text-purple-300",
      icon: "text-purple-500",
    },
  }

  const levelConfig = {
    beginner: { dots: 1, label: "" },
    intermediate: { dots: 2, label: "" },
    advanced: { dots: 3, label: "" },
    expert: { dots: 4, label: "" },
    guru: { dots: 5, label: "" },
  }

  const config = levelConfig[level]
  const colors = colorMap[color]

  return (
    <motion.div
      className={`flex items-center justify-between p-4 rounded-lg border ${colors.bg} ${colors.border} backdrop-blur-sm gap-4`}
      variants={{
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="flex items-center space-x-3">
        <Sparkles className={`min-h-5 min-w-5 h-5 w-5 ${colors.icon}`} />
        <span className={`font-medium ${colors.text}`}>{name}</span>
      </div>
      
      <div className="flex items-center space-x-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <Star
              className={`min-h-4 min-w-4 h-4 w-4 transition-colors ${index < config.dots ? colors.icon : "text-gray-300 dark:text-gray-600"}`}
              fill={index < config.dots ? "currentColor" : "none"}
            />
          </motion.div>
        ))}
        <span className={`ml-2 text-xs font-medium ${colors.text} opacity-75`}>
          {config.label}
        </span>
      </div>
    </motion.div>
  )
})