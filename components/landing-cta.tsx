"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

/**
 * LandingCTA - Call to action section for the landing page
 *
 * Features:
 * - Animated reveal on scroll
 * - Gradient background
 * - Strong call to action
 * - Responsive design
 */
export function LandingCTA() {
  // Use ref and useInView to trigger animations when section is visible
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <section className="py-20 md:py-32" ref={ref}>
      <div className="container">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 sm:px-12 sm:py-20 md:px-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Decorative elements */}
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl"></div>

          <div className="relative mx-auto max-w-2xl text-center text-primary-foreground">
            <motion.h2 className="text-3xl font-bold tracking-tight sm:text-4xl" variants={itemVariants}>
              Ready to start growing your investments?
            </motion.h2>
            <motion.p className="mt-6 text-lg leading-8" variants={itemVariants}>
              Join thousands of investors who are already using Tex to manage their portfolios, complete tasks, and grow
              their wealth.
            </motion.p>
            <motion.div className="mt-10 flex items-center justify-center gap-6" variants={itemVariants}>
              <Link href="/register">
                <Button size="lg" variant="secondary" className="group text-primary">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/10"
                >
                  Contact Sales
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
