"use client"

import { motion } from "framer-motion"
import { Brain, Code, Database, Blocks, Lock, Key } from "lucide-react"
import { memo } from "react"

export const FloatingElements = memo(function FloatingElements() {
  // Reduced number of icons for better performance
  const aiIcons = [
    { Icon: Brain, delay: 0, x: -120, y: -80, color: "text-blue-500/40" },
    { Icon: Code, delay: 0.5, x: 120, y: -100, color: "text-blue-500/40" },
    { Icon: Database, delay: 1, x: -100, y: 100, color: "text-blue-500/40" },
  ]

  const blockchainIcons = [
    { Icon: Blocks, delay: 0.3, x: -80, y: -120, color: "text-emerald-500/40" },
    { Icon: Lock, delay: 0.8, x: 100, y: -80, color: "text-emerald-500/40" },
    { Icon: Key, delay: 1.3, x: -120, y: 80, color: "text-emerald-500/40" },
  ]

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* AI Icons */}
      {aiIcons.map(({ Icon, delay, x, y, color }, index) => (
        <motion.div
          key={`ai-${index}`}
          className={`absolute left-1/2 top-1/2 ${color}`}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, x / 2, x, x / 2, 0],
            y: [0, y / 2, y, y / 2, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: 15,
            delay: delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}

      {/* Blockchain Icons */}
      {blockchainIcons.map(({ Icon, delay, x, y, color }, index) => (
        <motion.div
          key={`blockchain-${index}`}
          className={`absolute left-1/2 top-1/2 ${color}`}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, x / 2, x, x / 2, 0],
            y: [0, y / 2, y, y / 2, 0],
            scale: [0.5, 1, 1, 0.5],
          }}
          transition={{
            duration: 15,
            delay: delay,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: 2,
          }}
        >
          <Icon size={24} />
        </motion.div>
      ))}

      {/* Reduced number of code particles */}
      {[...Array(8)].map((_, index) => (
        <motion.div
          key={`code-${index}`}
          className={`absolute left-1/2 top-1/2 ${
            Math.random() > 0.5 ? "text-blue-500/30" : "text-emerald-500/30"
          } text-xs font-mono`}
          initial={{
            opacity: 0,
            x: 0,
            y: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: [0, 0.7, 0],
            x: [0, Math.random() * 300 - 150],
            y: [0, Math.random() * 300 - 150],
            scale: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            delay: Math.random() * 5,
            repeat: Number.POSITIVE_INFINITY,
            repeatDelay: Math.random() * 3,
          }}
        >
          {
            ["{ }", "< >", "()", "[]", "// Web3", "ETH", "BTC", "SOL", "NFT", "DeFi", "Smart", "Contract", "→", "fn()"][
              Math.floor(Math.random() * 14)
            ]
          }
        </motion.div>
      ))}
    </div>
  )
})
