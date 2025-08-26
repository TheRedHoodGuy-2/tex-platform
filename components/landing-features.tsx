"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { LineChart, BarChart, PieChart, Wallet, BadgeDollarSign, Trophy, Lightbulb, Zap, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * LandingFeatures - Showcases the main features of the platform
 *
 * Features:
 * - Animated reveal on scroll using Framer Motion
 * - Responsive grid layout
 * - Feature cards with icons and descriptions
 * - Subtle hover effects
 */
export function LandingFeatures() {
  // Use ref and useInView to trigger animations when section is visible
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Features data with icons and descriptions
  const features = [
    {
      icon: LineChart,
      title: "Investment Tracking",
      description: "Real-time tracking of your investments with detailed analytics and performance metrics.",
    },
    {
      icon: Wallet,
      title: "Secure Withdrawals",
      description: "Fast and secure withdrawal process with multiple payment options and low fees.",
    },
    {
      icon: BadgeDollarSign,
      title: "Reward Tasks",
      description: "Complete tasks to earn rewards that boost your investment portfolio.",
    },
    {
      icon: BarChart,
      title: "Performance Analytics",
      description: "Advanced analytics to help you understand your investment performance and make better decisions.",
    },
    {
      icon: PieChart,
      title: "Portfolio Diversification",
      description: "Tools to help you diversify your portfolio and reduce risk.",
    },
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Earn achievements and rewards as you reach investment milestones.",
    },
    {
      icon: Lightbulb,
      title: "Investment Education",
      description: "Access to educational resources to improve your investment knowledge.",
    },
    {
      icon: Zap,
      title: "Quick Actions",
      description: "Perform common investment actions quickly with our intuitive interface.",
    },
    {
      icon: Shield,
      title: "Security Features",
      description: "Advanced security features to protect your investments and personal data.",
    },
  ]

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
    <section id="features" className="relative bg-muted/40 py-20 md:py-32" ref={ref}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Powerful Features for Modern Investors</h2>
          <p className="mt-4 text-muted-foreground">
            Our platform provides everything you need to manage your investments and grow your wealth.
          </p>
        </div>

        <motion.div
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full transition-all hover:shadow-md hover:shadow-primary/5">
                <CardHeader>
                  <feature.icon className="h-8 w-8 text-primary" />
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
