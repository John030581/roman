"use client"

import { motion } from "framer-motion"
import { memo } from "react"

interface WavingHandProps {
  className?: string
  delay?: number
}

export const WavingHand = memo(function WavingHand({ className = "", delay = 0 }: WavingHandProps) {
  return (
    <motion.span
      className={`inline-block ${className}`}
      initial={{ rotate: 0 }}
      animate={{
        rotate: [0, 15, -5, 15, 0, 0],
      }}
      transition={{
        duration: 1.5,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 0.6, 0.8, 1],
        repeat: Number.POSITIVE_INFINITY,
        repeatDelay: 2,
        delay,
      }}
    >
      👋
    </motion.span>
  )
})
