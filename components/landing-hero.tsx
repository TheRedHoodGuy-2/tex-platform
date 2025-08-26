"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Shield, Clock } from "lucide-react"

/**
 * LandingHero - The main hero section for the landing page
 *
 * Features:
 * - Animated text reveal using Framer Motion
 * - Gradient background with subtle animation
 * - Responsive design for all screen sizes
 * - Call-to-action buttons
 * - Stats counter with animation
 */
export function LandingHero() {
  // Stats with animated counters
  const [stats, setStats] = useState([
    { label: "Active Users", value: 0, target: 10000, prefix: "", suffix: "+" },
    { label: "Total Invested", value: 0, target: 25, prefix: "$", suffix: "M+" },
    { label: "Avg. Return", value: 0, target: 12.5, prefix: "", suffix: "%" },
  ])

  // Animate the stats counters on component mount
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prevStats) =>
        prevStats.map((stat) => {
          // Calculate the increment based on the target value
          const increment = stat.target / 50
          const newValue = Math.min(stat.value + increment, stat.target)

          // Stop the interval when all stats reach their targets
          if (newValue === stat.target) {
            clearInterval(interval)
          }

          return {
            ...stat,
            value: newValue,
          }
        }),
      )
    }, 30)

    return () => clearInterval(interval)
  }, [])

  // Animation variants for text elements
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
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 -z-10 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

      <div className="container relative">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Main heading with animation */}
          <motion.h1
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            variants={itemVariants}
          >
            <span className="block text-primary">Invest</span> in your future with
            <span className="relative ml-2 inline-block">
              Tex
              {/* Decorative underline with glow effect */}
              <span className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-primary/70 blur-sm"></span>
              <span className="absolute -bottom-[3px] left-0 h-[2px] w-full rounded-full bg-primary"></span>
            </span>
          </motion.h1>

          {/* Subheading with animation */}
          <motion.p className="mt-6 text-lg text-muted-foreground md:text-xl" variants={itemVariants}>
            A modern investment platform that helps you grow your wealth through tasks, smart investments, and
            personalized strategies.
          </motion.p>

          {/* CTA buttons with animation */}
          <motion.div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            variants={itemVariants}
          >
            <Link href="/register">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </Link>
          </motion.div>

          {/* Feature highlights with icons */}
          <motion.div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3" variants={itemVariants}>
            <div className="flex flex-col items-center rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md">
              <TrendingUp className="mb-2 h-6 w-6 text-primary" />
              <h3 className="text-sm font-medium">Smart Investments</h3>
              <p className="text-xs text-muted-foreground">AI-powered investment recommendations</p>
            </div>
            <div className="flex flex-col items-center rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md">
              <Shield className="mb-2 h-6 w-6 text-primary" />
              <h3 className="text-sm font-medium">Secure Platform</h3>
              <p className="text-xs text-muted-foreground">Enterprise-grade security for your assets</p>
            </div>
            <div className="flex flex-col items-center rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md">
              <Clock className="mb-2 h-6 w-6 text-primary" />
              <h3 className="text-sm font-medium">24/7 Access</h3>
              <p className="text-xs text-muted-foreground">Manage your investments anytime, anywhere</p>
            </div>
          </motion.div>

          {/* Stats counter section */}
          <motion.div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3" variants={itemVariants}>
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <span className="text-3xl font-bold text-primary md:text-4xl">
                  {stat.prefix}
                  {stat.value.toLocaleString(undefined, {
                    maximumFractionDigits: 1,
                    minimumFractionDigits: stat.target % 1 !== 0 ? 1 : 0,
                  })}
                  {stat.suffix}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
