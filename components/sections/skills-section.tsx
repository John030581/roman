"use client"

import { memo } from "react"
import { motion } from "framer-motion"
import { Brain, Blocks, Code } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SkillBadge } from "@/components/ui/skill-badge"
import { TechStack } from "@/components/tech-stack"
import { SkillCard } from "@/components/cards/skill-card"

export const SkillsSection = memo(function SkillsSection() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center space-y-8 text-center"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 dark:from-blue-300 dark:via-emerald-400 dark:to-blue-500">
              Skills & Expertise
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain'
                ? "My blockchain development toolkit and areas of specialization"
                : "My full-stack development toolkit and areas of specialization"
              }
            </p>
          </div>

          <div className="w-full max-w-5xl">
            <Tabs defaultValue={process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? "blockchain" : "frontend"} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? (
                  <>
                    <TabsTrigger value="blockchain" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                      Blockchain & Smart Contracts
                    </TabsTrigger>
                    <TabsTrigger
                      value="fullstack"
                      className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                    >
                      Full Stack Development
                    </TabsTrigger>
                  </>
                ) : (
                  <>
                    <TabsTrigger value="frontend" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                      Frontend Development
                    </TabsTrigger>
                    <TabsTrigger
                      value="backend"
                      className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                    >
                      Backend Development
                    </TabsTrigger>
                  </>
                )}
              </TabsList>

              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? (
                <>
                  <TabsContent value="blockchain" className="space-y-8">
                    <motion.div
                      className="w-full max-w-3xl mx-auto space-y-4"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 },
                        },
                      }}
                    >
                      <SkillBadge name="Smart Contract Development" level="guru" color="emerald" />
                      <SkillBadge name="Solidity" level="guru" color="emerald" />
                      <SkillBadge name="EVM & Solana" level="guru" color="emerald" />
                      <SkillBadge name="DeFi Protocols" level="guru" color="emerald" />
                      <SkillBadge name="Smart Contract Security" level="guru" color="emerald" />
                      <SkillBadge name="Cross-chain Development" level="guru" color="emerald" />
                      <SkillBadge name="Token Design" level="guru" color="emerald" />
                    </motion.div>

                    <TechStack
                      title="Blockchain Tech Stack"
                      technologies={[
                        {
                          name: "Ethereum",
                          icon: <img src="/ethereum-94.png?height=40&width=40" alt="Ethereum" className="h-10 w-10" />,
                        },
                        {
                          name: "Solidity",
                          icon: <img src="/Solidity Programming Language.svg?height=40&width=40" alt="Solidity" className="h-10 w-10" />,
                        },
                        {
                          name: "Solana",
                          icon: <img src="/solana.png?height=40&width=40" alt="Solana" className="h-10 w-10" />,
                        },
                        {
                          name: "Foundry",
                          icon: <img src="/icons8-foundry-48.png?height=40&width=40" alt="Foundry" className="h-10 w-10" />,
                        },
                        {
                          name: "MetaMask",
                          icon: <img src="/metamask-icon.svg?height=40&width=40" alt="MetaMask" className="h-10 w-10" />,
                        },
                      ]}
                    />
                  </TabsContent>
                  <TabsContent value="fullstack" className="space-y-8">
                    <motion.div
                      className="w-full max-w-3xl mx-auto space-y-4"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 },
                        },
                      }}
                    >
                      <SkillBadge name="Full Stack Development" level="guru" color="blue" />
                      <SkillBadge name="JavaScript/TypeScript" level="guru" color="blue" />
                      <SkillBadge name="React/Next.js" level="guru" color="blue" />
                      <SkillBadge name="Node.js" level="guru" color="blue" />
                      <SkillBadge name="Database Design" level="guru" color="blue" />
                      <SkillBadge name="API Development" level="guru" color="blue" />
                    </motion.div>

                    <TechStack
                      title="Web Tech Stack"
                      technologies={[
                        {
                          name: "React",
                          icon: <img src="/React-icon.svg" className="h-10 w-10" />,
                        },
                        {
                          name: "Node.js",
                          icon: <img src="/node-icon.svg" alt="Node.js" className="h-10 w-10" />,
                        },
                        {
                          name: "Next.js",
                          icon: <img src="/nextjs-icon.svg" className="h-10 w-10" />,
                        },
                        {
                          name: "TypeScript",
                          icon: <img src="/ts-icon.png" className="h-10 w-10" />,
                        },
                      ]}
                    />
                  </TabsContent>
                </>
              ) : (
                <>
                  <TabsContent value="frontend" className="space-y-8">
                    <motion.div
                      className="w-full max-w-3xl mx-auto space-y-4"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 },
                        },
                      }}
                    >
                      <SkillBadge name="Frontend Development" level="guru" color="blue" />
                      <SkillBadge name="React.js/Next.js" level="guru" color="blue" />
                      <SkillBadge name="TypeScript/JavaScript" level="guru" color="blue" />
                      <SkillBadge name="CSS/Tailwind" level="guru" color="blue" />
                      <SkillBadge name="Responsive Design" level="guru" color="blue" />
                      <SkillBadge name="UI/UX Design" level="guru" color="blue" />
                    </motion.div>

                    <TechStack
                      title="Frontend Tech Stack"
                      technologies={[
                        {
                          name: "React.js",
                          icon: <img src="/React-icon.svg" className="h-10 w-10" />,
                        },
                        {
                          name: "Next.js",
                          icon: <img src="/nextjs-icon.svg" className="h-10 w-10" />,
                        },
                        {
                          name: "TypeScript",
                          icon: <img src="/ts-icon.png" className="h-10 w-10" />,
                        },
                        {
                          name: "JavaScript",
                          icon: <img src="/js-icon.png" className="h-10 w-10" />,
                        },
                        {
                          name: "Tailwind CSS",
                          icon: <img src="/tailwind-icon.png" className="h-10 w-10" />,
                        },
                      ]}
                    />
                  </TabsContent>
                  <TabsContent value="backend" className="space-y-8">
                    <motion.div
                      className="w-full max-w-3xl mx-auto space-y-4"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 },
                        },
                      }}
                    >
                      <SkillBadge name="Backend Development" level="guru" color="purple" />
                      <SkillBadge name="Node.js" level="guru" color="purple" />
                      <SkillBadge name="Database Design" level="guru" color="purple" />
                      <SkillBadge name="API Development" level="guru" color="purple" />
                      <SkillBadge name="Android Development" level="guru" color="purple" />
                      <SkillBadge name="System Architecture" level="guru" color="purple" />
                    </motion.div>

                    <TechStack
                      title="Backend Tech Stack"
                      technologies={[
                        {
                          name: "Node.js",
                          icon: <img src="/node-icon.svg" alt="Node.js" className="h-10 w-10" />,
                        },
                        {
                          name: "Database",
                          icon: <img src="/mongodb-icon.svg" alt="Database" className="h-10 w-10" />,
                        },
                        {
                          name: "API Design",
                          icon: <img src="/api-icon.png" alt="API" className="h-10 w-10" />,
                        },
                        {
                          name: "Android",
                          icon: <img src="/android-icon.png" alt="Android" className="h-10 w-10" />,
                        },
                      ]}
                    />
                  </TabsContent>
                </>
              )}
            </Tabs>
          </div>

          <motion.div
            className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8 h-full items-stretch"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain' ? (
              <>
                <div className="h-full">
                  <SkillCard
                    icon={<Blocks className="h-8 w-8 text-emerald-500" />}
                    title="Blockchain Development"
                    skills={[
                      "Smart Contract Development",
                      "DeFi Protocol Design",
                      "Cross-chain Development",
                      "Security Auditing",
                    ]}
                    color="emerald"
                  />
                </div>
                <div className="h-full">
                  <SkillCard
                    icon={<Code className="h-8 w-8 text-blue-500" />}
                    title="Smart Contract Languages"
                    skills={["Solidity", "Rust", "Vyper", "Smart Contract Testing"]}
                    color="blue"
                  />
                </div>
                <div className="h-full">
                  <SkillCard
                    icon={<Brain className="h-8 w-8 text-purple-500" />}
                    title="DeFi & Trading"
                    skills={["DeFi Protocols", "Yield Farming", "Trading Bots", "Tokenomics"]}
                    color="purple"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="h-full">
                  <SkillCard
                    icon={<Code className="h-8 w-8 text-blue-500" />}
                    title="Frontend Development"
                    skills={[
                      "React & Next.js",
                      "TypeScript/JavaScript",
                      "Responsive Design",
                      "Performance Optimization",
                    ]}
                    color="blue"
                  />
                </div>
                <div className="h-full">
                  <SkillCard
                    icon={<Blocks className="h-8 w-8 text-emerald-500" />}
                    title="Backend Development"
                    skills={[
                      "Node.js & APIs",
                      "Database Design",
                      "System Architecture",
                      "Scalable Solutions",
                    ]}
                    color="emerald"
                  />
                </div>
                <div className="h-full">
                  <SkillCard
                    icon={<Brain className="h-8 w-8 text-purple-500" />}
                    title="Cross-Platform"
                    skills={["Android Development", "Web Applications", "Full-Stack Solutions", "International Markets"]}
                    color="purple"
                  />
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
})