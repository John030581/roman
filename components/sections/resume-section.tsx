"use client"

import { motion } from "framer-motion"
import { FileText, Download, Calendar, Briefcase, GraduationCap, Mail, Phone, Link } from "lucide-react"
import { QualificationCard } from "@/components/ui/qualification-card"
import { QualificationCategory } from "@/components/ui/qualification-category"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ResumeSection() {
  const isBlockchainPortfolio = process.env.NEXT_PUBLIC_PORTFOLIO_TYPE === 'blockchain';

  const qualifications = isBlockchainPortfolio ? [
    {
      title: "Blockchain",
      icon: "🔗",
      items: [
        "Expert Solidity, Rust, Foundry, Hardhat",
        "DeFi Protocols (AMM, Lending, Staking, Derivatives)",
        "Smart Contract Security & Auditing",
        "Tokenomics & NFT Standards",
        "AI-Powered Trading Bots"
      ]
    },
    {
      title: "AI & Machine Learning",
      icon: "🧠",
      items: [
        "Computer Vision Models",
        "PyTorch & ML Frameworks",
        "Automated Chatbot Systems",
        "Edge-Device ML Inference"
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      items: [
        "AWS, GCP, Azure Infrastructure",
        "Containerization & Orchestration",
        "CI/CD Pipelines",
        "Infrastructure as Code"
      ]
    }
  ] : [
    {
      title: "Development",
      icon: "💻",
      items: [
        "Full Stack Web Development (React, Node.js)",
        "Mobile App Development (Android/iOS)",
        "Android AOSP & Custom UI",
        "Scalable Backend Systems"
      ]
    },
    {
      title: "AI & Machine Learning",
      icon: "🧠",
      items: [
        "Computer Vision Models",
        "PyTorch & ML Frameworks",
        "Automated Chatbot Systems",
        "Edge-Device ML Inference"
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: "☁️",
      items: [
        "AWS, GCP, Azure Infrastructure",
        "Containerization & Orchestration",
        "CI/CD Pipelines",
        "Infrastructure as Code"
      ]
    }
  ];

  return (
    <section id="resume" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30 relative">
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
              Resume
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Over 10 years of experience delivering {isBlockchainPortfolio ? 'blockchain and crypto solutions, specializing in smart contracts and AI-driven applications' : 'innovative software solutions, specializing in Android, full-stack development, and AI-driven applications'}. Download my resume or view my qualifications below.
            </p>
          </div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-md mx-auto mb-8"
          >
            <Card className="border-blue-500/20 bg-background/50">
              <CardContent className="p-5 text-left">
                <h3 className="text-lg font-bold mb-4">Contact</h3>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-blue-500" />
                    +38 0509522518
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-500" />
                    <a href="mailto:pavlykroman971@gmail.com">pavlykroman971@gmail.com</a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Link className="h-4 w-4 text-blue-500" />
                    <a href="https://linkedin.com/in/roman-pavlyk-bb3298358" target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/roman-pavlyk
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-md mx-auto mb-8"
          >
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg group relative overflow-hidden"
              size="lg"
              asChild
            >
              <a href="/RomanPavlyk.pdf" download>
                <span className="flex items-center justify-center gap-2 relative z-10">
                  <FileText className="h-5 w-5" />
                  Download Resume (PDF)
                  <Download className="h-5 w-5 transition-transform group-hover:translate-y-1" />
                </span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              </a>
            </Button>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 w-full max-w-4xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            {/* Education Column */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-6 w-6 text-blue-500" />
                <h3 className="text-xl font-bold">Education</h3>
              </div>

              <Card className="border-blue-500/20 hover:border-blue-500/40 transition-colors duration-300 bg-background/50">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-500">Ivan Franko National University of Lviv</h4>
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                      <Calendar className="h-3 w-3 mr-1" /> 2010-2014
                    </Badge>
                  </div>
                  <p className="font-medium">Bachelor of Science in Computer Science</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Comprehensive education in software engineering and system development.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Experience Column */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="h-6 w-6 text-emerald-500" />
                <h3 className="text-xl font-bold">Experience</h3>
              </div>

              <Card className="border-emerald-500/20 hover:border-emerald-500/40 transition-colors duration-300 bg-background/50">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-emerald-500">Career Break</h4>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      <Calendar className="h-3 w-3 mr-1" /> Mar 2025-Present
                    </Badge>
                  </div>
                  <p className="font-medium">Strategic Upskilling</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Mastery in high-income remote tech (Blockchain, AI, SaaS architecture). Self-taught in profit-driving tech (Solidity, PyTorch, Cloud).
                  </p>
                </CardContent>
              </Card>

              <Card className="border-emerald-500/20 hover:border-emerald-500/40 transition-colors duration-300 bg-background/50">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-emerald-500">KR Laboratories</h4>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      <Calendar className="h-3 w-3 mr-1" /> 2024-2025
                    </Badge>
                  </div>
                  <p className="font-medium">AI & Computer Vision Specialist</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Designed computer vision models for industrial defect detection, automated customer support with chatbots, and optimized edge-device ML inference.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-emerald-500/20 hover:border-emerald-500/40 transition-colors duration-300 bg-background/50">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-emerald-500">Digisol - Digital Marketing Agency</h4>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      <Calendar className="h-3 w-3 mr-1" /> 2021-2024
                    </Badge>
                  </div>
                  <p className="font-medium">{isBlockchainPortfolio ? 'Blockchain Developer' : 'Full Stack & Blockchain Developer'}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {isBlockchainPortfolio
                      ? 'Developed presale staking smart contracts on EVM, Solana, and integrated web apps for crypto marketing campaigns. Specialized in AI-powered trading bots and smart contracts using Solidity and Rust.'
                      : 'Developed presale staking smart contracts on EVM, Solana, integrated web apps for marketing campaigns, and built scalable full-stack applications.'}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-emerald-500/20 hover:border-emerald-500/40 transition-colors duration-300 bg-background/50">
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-emerald-500">Shenzhen Culturaview</h4>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                      <Calendar className="h-3 w-3 mr-1" /> 2019-2021
                    </Badge>
                  </div>
                  <p className="font-medium">Android Developer</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Developed and optimized Android TV systems for Middle Eastern markets with custom UI, ported Android AOSP, and integrated third-party streaming apps.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full max-w-4xl pt-8"
          >
            <Card className="border-blue-500/20 bg-gradient-to-b from-background to-blue-950/5 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4 text-center">Key Qualifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {qualifications.map((category, index) => (
                    <QualificationCategory
                      key={index}
                      title={category.title}
                      icon={category.icon}
                    >
                      <div className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <QualificationCard key={itemIndex}>
                            {item}
                          </QualificationCard>
                        ))}
                      </div>
                    </QualificationCategory>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}