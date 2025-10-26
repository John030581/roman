"use client"

import { useState, useEffect, memo } from "react"
import { motion } from "framer-motion"

interface TextTypingAnimationProps {
  text: string
  className?: string
  typingSpeed?: number
  erasingSpeed?: number
  delayBeforeTyping?: number
  delayBeforeErasing?: number
  repeat?: boolean
}

export const TextTypingAnimation = memo(function TextTypingAnimation({
  text,
  className = "",
  typingSpeed = 15, // milliseconds per character for typing
  erasingSpeed = 10, // milliseconds per character for erasing
  delayBeforeTyping = 1000, // delay before starting to type
  delayBeforeErasing = 3000, // delay before starting to erase
  repeat = true,
}: TextTypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [phase, setPhase] = useState<"waiting" | "typing" | "pausing" | "erasing">("waiting")

  useEffect(() => {
    let timeout: NodeJS.Timeout

    // Initial delay before starting
    timeout = setTimeout(() => {
      setPhase("typing")
    }, delayBeforeTyping)

    return () => clearTimeout(timeout)
  }, [delayBeforeTyping])

  useEffect(() => {
    let interval: NodeJS.Timeout
    let timeout: NodeJS.Timeout

    switch (phase) {
      case "typing":
        if (displayedText.length < text.length) {
          interval = setInterval(() => {
            setDisplayedText(text.substring(0, displayedText.length + 1))
          }, typingSpeed)
        } else {
          setPhase("pausing")
        }
        break

      case "pausing":
        timeout = setTimeout(() => {
          if (repeat) {
            setPhase("erasing")
          }
        }, delayBeforeErasing)
        break

      case "erasing":
        if (displayedText.length > 0) {
          interval = setInterval(() => {
            setDisplayedText(displayedText.substring(0, displayedText.length - 1))
          }, erasingSpeed)
        } else {
          setPhase("typing")
        }
        break
    }

    return () => {
      if (interval) clearInterval(interval)
      if (timeout) clearTimeout(timeout)
    }
  }, [displayedText, phase, text, typingSpeed, erasingSpeed, delayBeforeErasing, repeat])

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: phase !== "waiting" ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      {displayedText}
      {phase !== "pausing" && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.5,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
          className="inline-block h-4 w-[2px] bg-blue-500 dark:bg-blue-400 ml-1"
        />
      )}
    </motion.p>
  )
})
