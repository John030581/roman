"use client"

import { motion, stagger, useAnimate, useInView } from "framer-motion"
import { useEffect, memo } from "react"

interface Word {
  text: string
  className?: string
}

interface TypewriterEffectProps {
  words: Word[]
  className?: string
  cursorClassName?: string
  showCursor?: boolean
}

export const TypewriterEffect = memo(function TypewriterEffect({
  words,
  className = "",
  cursorClassName = "",
  showCursor = false,
}: TypewriterEffectProps) {
  const [scope, animate] = useAnimate()
  const isInView = useInView(scope, { once: false })

  useEffect(() => {
    if (isInView) {
      animate(
        "span",
        {
          opacity: 1,
        },
        {
          duration: 0.3,
          delay: stagger(0.1),
        },
      )
    }
  }, [isInView, animate])

  const renderWords = () => {
    return (
      <motion.div ref={scope} className="inline">
        {words.map((word, idx) => {
          return (
            <motion.span
              key={`${word.text}-${idx}`}
              className={`dark:text-white text-black opacity-0 ${word.className || ""}`}
            >
              {word.text}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          )
        })}
      </motion.div>
    )
  }

  return (
    <div className={`${className || ""} flex items-center`}>
      {renderWords()}
      {showCursor && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
          className={`inline-block h-8 w-[2px] bg-blue-500 dark:bg-blue-400 ml-1 ${cursorClassName || ""}`}
        />
      )}
    </div>
  )
})
