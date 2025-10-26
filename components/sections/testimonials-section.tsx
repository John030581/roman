"use client"

import { motion } from "framer-motion"
import { TestimonialCarousel } from "@/components/testimonial-carousel"

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-muted/30 relative">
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
              Client Testimonials
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              What clients and colleagues say about working with me
            </p>
          </div>

          <TestimonialCarousel />
        </motion.div>
      </div>
    </section>
  )
}
