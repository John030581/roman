"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-12 md:py-24 lg:py-32 bg-muted/30 relative"
    >
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center space-y-4 text-center"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-500 to-blue-600 dark:from-blue-300 dark:via-emerald-400 dark:to-blue-500 mb-4">
              About Me
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain"
                ? "I'm a hands-on blockchain developer with 10+ years of experience specializing in smart contracts, DeFi protocols, and AI-powered crypto solutions that generate real business value."
                : "I'm a versatile full-stack developer with 10+ years of experience spanning blockchain, Android systems, web applications, and AI-driven solutions."}
            </p>
          </div>
          <motion.div
            className="mx-auto max-w-3xl space-y-4 text-left"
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
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain"
                ? "With a Bachelor's in Computer Science from Ivan Franko National University of Lviv, I've specialized in blockchain development across EVM and Solana, creating profitable trading systems and secure smart contracts for high-value projects."
                : "With a Bachelor's in Computer Science from Ivan Franko National University of Lviv, I've built expertise across full-stack development, Android systems, and AI applications, delivering scalable solutions for international markets."}
            </motion.p>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain"
                ? "At Digisol Digital Marketing Agency, I developed presale staking smart contracts and AI-powered trading bots that consistently generate returns. My recent work at KR Laboratories focused on integrating AI with blockchain for predictive analytics and automated trading strategies."
                : "My recent work spans from developing computer vision models for industrial defect detection at KR Laboratories to creating scalable web applications and Android TV systems for international markets including the Middle East."}
            </motion.p>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain"
                ? "I've architected and deployed smart contracts for major projects including presale staking systems, DeFi protocols, and automated trading solutions that handle significant transaction volumes securely."
                : "I've delivered production-ready solutions across diverse environments: from Android TV systems for Middle Eastern markets at Shenzhen Culturaview to full-stack web applications and AI-integrated systems for global clients."}
            </motion.p>
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain"
                ? "My expertise combines deep blockchain knowledge with AI integration, creating trading bots and DeFi solutions that leverage machine learning for market analysis and automated decision-making."
                : "My cross-platform expertise includes Android AOSP development, cloud-native architectures, and AI-driven applications spanning computer vision, chatbots, and predictive systems."}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 w-full max-w-4xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2, delayChildren: 0.3 },
              },
            }}
          >
            {process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === "blockchain" ? (
              <>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="relative h-[300px] rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900/80 to-emerald-900/80 backdrop-blur-sm border border-blue-500/30"
                >
                  <div className="p-6 flex flex-col items-center justify-center h-full text-center">
                    <svg
                      className="w-16 h-16 mb-4 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 10l3-3m0 0l3 3m-3-3v6"
                      />
                    </svg>
                    <h3 className="text-xl font-bold text-white">
                      Smart Contract Development
                    </h3>
                    <p className="text-blue-200/80 mt-2">
                      EVM & Solana expertise with proven track record in DeFi protocols and presale systems
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="relative h-[300px] rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900/80 to-emerald-900/80 backdrop-blur-sm border border-blue-500/30"
                >
                  <div className="p-6 flex flex-col items-center justify-center h-full text-center">
                    <svg
                      className="w-16 h-16 mb-4 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    <h3 className="text-xl font-bold text-white">
                      AI Integration
                    </h3>
                    <p className="text-blue-200/80 mt-2">
                      AI-powered trading bots and predictive systems
                    </p>
                  </div>
                </motion.div>
              </>
            ) : (
              <>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="relative h-[300px] rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900/80 to-emerald-900/80 backdrop-blur-sm border border-blue-500/30"
                >
                  <div className="p-6 flex flex-col items-center justify-center h-full text-center">
                    <svg
                      className="w-16 h-16 mb-4 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <h3 className="text-xl font-bold text-white">
                      Cross-Platform Development
                    </h3>
                    <p className="text-blue-200/80 mt-2">
                      Android AOSP, web applications, and cloud-native solutions for global markets
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6 },
                    },
                  }}
                  className="relative h-[300px] rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900/80 to-emerald-900/80 backdrop-blur-sm border border-blue-500/30"
                >
                  <div className="p-6 flex flex-col items-center justify-center h-full text-center">
                    <svg
                      className="w-16 h-16 mb-4 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                    <h3 className="text-xl font-bold text-white">
                      AI Integration
                    </h3>
                    <p className="text-blue-200/80 mt-2">
                      Computer vision, chatbots, and predictive systems for industrial and consumer applications
                    </p>
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
