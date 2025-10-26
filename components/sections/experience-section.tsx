"use client"

import { motion } from "framer-motion"
import { ExperienceItem } from "@/components/ui/experience-item"

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center space-y-4 text-center"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 dark:from-blue-300 dark:via-emerald-400 dark:to-blue-500">
              Work Experience
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain'
                ? "My professional journey in blockchain development and DeFi engineering"
                : "My professional journey in full-stack development and web engineering"
              }
            </p>
          </div>
          <motion.div
            className="mx-auto w-full max-w-3xl space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? (
              <>
                <ExperienceItem
                  title="Strategic Upskilling"
                  company="Career Break"
                  period="Mar 2025 - Present"
                  description="Mastery in high-income remote tech focusing on Blockchain, AI, and SaaS architecture. Self-taught in profit-driving technologies including advanced Solidity, PyTorch, and Cloud solutions."
                  tags={["Blockchain", "AI", "SaaS Architecture"]}
                />
                <ExperienceItem
                  title="AI & Computer Vision Specialist"
                  company="KR Laboratories"
                  period="2024 - 2025"
                  description="Designed computer vision models for industrial defect detection. Automated customer support with AI-powered chatbots. Optimized edge-device ML inference for real-time applications."
                  tags={["AI", "Computer Vision", "Automation"]}
                />
                <ExperienceItem
                  title="Blockchain Developer"
                  company="Digisol - Digital Marketing Agency"
                  period="2021 - 2024"
                  description="Developed presale staking smart contracts on EVM and Solana with integrated web applications. Specialized in creating AI-powered trading bots and crafting effective smart contracts using Solidity and Rust."
                  tags={["Blockchain", "Solidity", "DeFi"]}
                />
                <ExperienceItem
                  title="Android Developer"
                  company="Shenzhen Culturaview Digital Technology Co Ltd"
                  period="2019 - 2021"
                  description="Developed and optimized the Culturaview Smart Android TV System for Middle Eastern markets, focusing on custom UI and performance enhancements. Ported Android AOSP for set-top boxes, ensuring DRM compliance and debugging low-level issues."
                  tags={["Android", "AOSP", "DRM"]}
                />
              </>
            ) : (
              <>
                <ExperienceItem
                  title="Strategic Upskilling"
                  company="Career Break"
                  period="Mar 2025 - Present"
                  description="Mastery in high-income remote tech including full-stack development, AI integration, and scalable SaaS architecture. Self-taught in profit-driving technologies."
                  tags={["Full Stack", "AI", "SaaS"]}
                />
                <ExperienceItem
                  title="AI & System Developer"
                  company="KR Laboratories"
                  period="2024 - 2025"
                  description="Designed computer vision models for industrial defect detection. Automated customer support with AI-powered chatbots. Optimized edge-device ML inference for real-time applications."
                  tags={["AI", "Computer Vision", "Backend Systems"]}
                />
                <ExperienceItem
                  title="Full Stack Developer"
                  company="Digisol - Digital Marketing Agency"
                  period="2021 - 2024"
                  description="Developed web applications and integrated systems for digital marketing campaigns. Created responsive frontends, scalable backend solutions, and AI-powered features for international clients."
                  tags={["Full Stack", "Web Development", "AI Integration"]}
                />
                <ExperienceItem
                  title="Android Developer"
                  company="Shenzhen Culturaview Digital Technology Co Ltd"
                  period="2019 - 2021"
                  description="Developed and optimized the Culturaview Smart Android TV System for Middle Eastern markets with custom UI and performance enhancements. Ported Android AOSP for set-top boxes, ensuring DRM compliance and debugging low-level system issues."
                  tags={["Android", "AOSP", "DRM"]}
                />
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
