"use client"

import { motion } from "framer-motion"
import { memo } from "react"

interface SkillBarProps {
  name: string
  percentage: number
  color?: "blue" | "emerald" | "purple"
}

export const SkillBar = memo(function SkillBar({ name, percentage, color = "blue" }: SkillBarProps) {
  const colorMap = {
    blue: {
      bg: "bg-blue-100 dark:bg-blue-900/30",
      fill: "from-blue-500 to-blue-600",
    },
    emerald: {
      bg: "bg-emerald-100 dark:bg-emerald-900/30",
      fill: "from-emerald-500 to-emerald-600",
    },
    purple: {
      bg: "bg-purple-100 dark:bg-purple-900/30",
      fill: "from-purple-500 to-purple-600",
    },
  }

  const textColorMap = {
    blue: "text-blue-500",
    emerald: "text-emerald-500",
    purple: "text-purple-500",
  }

  return (
    <motion.div
      className="w-full"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
    >
      <div className="flex justify-between mb-1">
        <span className="font-medium">{name}</span>
        <span className={textColorMap[color]}>{percentage}%</span>
      </div>
      <div className={`w-full ${colorMap[color].bg} rounded-full h-2.5 overflow-hidden`}>
        <motion.div
          className={`bg-gradient-to-r ${colorMap[color].fill} h-2.5 rounded-full`}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  )
})
