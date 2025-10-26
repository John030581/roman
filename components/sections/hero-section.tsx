"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TypewriterEffect } from "@/components/typewriter-effect"
import { TextTypingAnimation } from "@/components/text-typing-animation"
import { WavingHand } from "@/components/waving-hand"
import { FloatingElements } from "@/components/floating-elements"
import Image from "next/image"

export function HeroSection({ isHeroInView }: { isHeroInView: boolean }) {
  const introWords = [
    {
      text: "Hi!",
    },
  ]

  const nameWords = [
    {
      text: "I",
    },
    {
      text: "AM",
    },
    {
      text: "ROMAN",
      className: "text-emerald-500 dark:text-emerald-400 font-bold",
    },
    {
      text: "PAVLYK",
      className: "text-emerald-500 dark:text-emerald-400 font-bold",
    },
  ]

  const roleWords = process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain'
    ? [
        {
          text: "Blockchain",
          className: "text-emerald-500 dark:text-emerald-400",
        },
        {
          text: "Developer",
        },
      ]
    : [
        {
          text: "Full",
          className: "text-blue-500 dark:text-blue-400",
        },
        {
          text: "Stack",
          className: "text-blue-500 dark:text-blue-400",
        },
        {
          text: "Developer",
        },
      ];

  const descriptionTexts = process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain'
    ? [
        "I develop smart contracts, DeFi protocols, and blockchain solutions that drive business value.",
        "Specializing in Solidity, EVM-compatible chains, and secure smart contract architectures.",
        "Building decentralized systems that revolutionize traditional finance and digital ownership.",
      ]
    : [
        "I design and develop scalable web applications and frontend solutions that solve real-world problems.",
        "Specializing in modern web technologies, responsive design, and user experience.",
        "Transforming ideas into innovative digital solutions for businesses and users.",
      ];

  return (
    <div className="container px-4 md:px-6 relative z-10">
      <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
        <motion.div
          initial="hidden"
          animate={isHeroInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="flex flex-col justify-center space-y-8"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
            className="space-y-4"
          >
            <div className="flex flex-wrap gap-2">
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? (
                <>
                  <Badge
                    className="inline-block bg-emerald-500/10 text-emerald-500 border-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-400 dark:border-emerald-400/20"
                    variant="outline"
                  >
                    Blockchain Developer
                  </Badge>
                  <Badge
                    className="inline-block bg-purple-500/10 text-purple-500 border-purple-500/20 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20"
                    variant="outline"
                  >
                    Smart Contract Expert
                  </Badge>
                </>
              ) : (
                <>
                  <Badge
                    className="inline-block bg-blue-500/10 text-blue-500 border-blue-500/20 dark:bg-blue-400/10 dark:text-blue-400 dark:border-blue-400/20"
                    variant="outline"
                  >
                    Full Stack Developer
                  </Badge>
                  <Badge
                    className="inline-block bg-purple-500/10 text-purple-500 border-purple-500/20 dark:bg-purple-400/10 dark:text-purple-400 dark:border-purple-400/20"
                    variant="outline"
                  >
                    Frontend Specialist
                  </Badge>
                </>
              )}
            </div>

            <div className="space-y-3 mb-6">
              <h2 className="text-2xl font-medium tracking-tighter sm:text-3xl flex items-center gap-2">
                <TypewriterEffect words={introWords} className="mb-2" showCursor={false} />
                <WavingHand delay={0.5} />
              </h2>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none animate-gradient-text">
                <TypewriterEffect words={nameWords} showCursor={false} />
              </h1>
              <h2 className="text-2xl font-medium tracking-tighter sm:text-3xl mt-2">
                <TypewriterEffect words={roleWords} showCursor={false} />
              </h2>
            </div>

            <div className="h-[80px] md:h-[60px] mt-6">
              <TextTypingAnimation
                text={descriptionTexts[0]}
                className="max-w-[600px] text-muted-foreground md:text-xl"
                typingSpeed={15}
                erasingSpeed={8}
                delayBeforeTyping={2000}
                delayBeforeErasing={4000}
                repeat={true}
              />
            </div>
          </motion.div>
          <motion.div
            className="flex flex-col gap-2 min-[400px]:flex-row mt-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  delayChildren: 0.3,
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              <Button
                asChild
                className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 dark:from-blue-500 dark:to-blue-700 dark:hover:from-blue-600 dark:hover:to-blue-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group text-white"
              >
                <Link href="#projects" className="relative">
                  <span className="relative z-10 flex items-center">
                    View Featured Projects
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </motion.span>
                  </span>
                  <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center justify-center relative"
        >
          <FloatingElements />
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-700 rounded-full blur-xl opacity-20"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <div className="relative z-10 aspect-square overflow-hidden rounded-full object-cover border-4 border-blue-500/20 shadow-xl">
              <Image
                alt="Roman Pavlyk - AI & Blockchain Engineer"
                src="/profile.jpg"
                width={400}
                height={400}
                priority
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}