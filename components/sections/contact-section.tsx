"use client"

import { motion } from "framer-motion"
import { Mail, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-background relative">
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
              Get In Touch
            </h2>
            <p className="mx-auto max-w-[1000px] text-muted-foreground md:text-xl">
              Interested in working together? Let's connect.
            </p>
          </div>
          <motion.div
            className="mx-auto grid w-full max-w-md items-center gap-6"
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
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
              }}
              className="flex items-center gap-4 group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20 transition-colors duration-300 group-hover:scale-110 transform">
                <Mail className="h-6 w-6" />
              </div>
              <a
                href="dkyle1610@gmail.com"
                className="text-lg group-hover:text-blue-500 transition-colors duration-300"
              >
                pavlykroman971@gmail.com
              </a>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
              }}
              className="flex items-center gap-4 group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20 transition-colors duration-300 group-hover:scale-110 transform">
                <Linkedin className="h-6 w-6" />
              </div>
              <a
                href="https://www.linkedin.com/in/roman-pavlyk-bb3298358"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg group-hover:text-blue-500 transition-colors duration-300"
              >
                linkedin.com/in/roman-pavlyk-bb3298358
              </a>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
              }}
              className="flex items-center gap-4 group"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 text-blue-500 group-hover:bg-blue-500/20 transition-colors duration-300 group-hover:scale-110 transform">
                <Github className="h-6 w-6" />
              </div>
              <a
                href="https://github.com/bet81047"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg group-hover:text-blue-500 transition-colors duration-300"
              >
                github.com/bet81047
              </a>
            </motion.div>
          </motion.div>
          <motion.div
            className="w-full max-w-sm pt-4"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Button
              className="w-full bg-gradient-to-r from-blue-600 via-emerald-600 to-blue-600 hover:from-blue-700 hover:via-emerald-600 hover:to-blue-700 dark:from-blue-500 dark:via-emerald-500 dark:to-blue-500 dark:hover:from-blue-600 dark:hover:via-emerald-500 dark:hover:to-blue-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden relative text-white font-bold"
              size="lg"
              asChild
            >
              <a href="mailto:alex@example.com" className="relative z-10">
                <span className="relative z-10">Send Me an Email</span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
