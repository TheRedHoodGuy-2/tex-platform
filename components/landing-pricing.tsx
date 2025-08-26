"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * LandingPricing - Displays pricing plans for the platform
 *
 * Features:
 * - Animated reveal on scroll
 * - Responsive grid layout
 * - Feature comparison
 * - Highlighted recommended plan
 * - CTA buttons for each plan
 */
export function LandingPricing() {
  // Use ref and useInView to trigger animations when section is visible
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Pricing plans data
  const plans = [
    {
      name: "Basic",
      description: "Essential investment tools for beginners",
      price: "$0",
      billing: "Free forever",
      features: [
        "Basic investment tracking",
        "Up to 5 investment tasks per day",
        "Standard withdrawal options",
        "Community support",
        "Basic analytics",
      ],
      cta: "Get Started",
      href: "/register?plan=basic",
      popular: false,
    },
    {
      name: "Pro",
      description: "Advanced features for serious investors",
      price: "$19",
      billing: "per month",
      features: [
        "Advanced investment tracking",
        "Unlimited investment tasks",
        "Priority withdrawals",
        "24/7 email support",
        "Advanced analytics and reporting",
        "Portfolio diversification tools",
        "Custom investment strategies",
      ],
      cta: "Start Free Trial",
      href: "/register?plan=pro",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "Custom solutions for large portfolios",
      price: "$49",
      billing: "per month",
      features: [
        "Everything in Pro",
        "Dedicated account manager",
        "Custom API access",
        "White-label options",
        "Advanced security features",
        "Team collaboration tools",
        "Custom reporting",
        "Priority feature requests",
      ],
      cta: "Contact Sales",
      href: "/contact-sales",
      popular: false,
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
    <section id="pricing" className="relative bg-muted/40 py-20 md:py-32" ref={ref}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 -z-10 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>

      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-muted-foreground">
            Choose the plan that's right for you and start growing your investments today.
          </p>
        </div>

        <motion.div
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {plans.map((plan, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card
                className={`h-full transition-all hover:shadow-md ${
                  plan.popular ? "border-primary shadow-sm shadow-primary/10" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-0 right-0 mx-auto w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-sm text-muted-foreground"> {plan.billing}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <Check className="mr-2 h-4 w-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={plan.href} className="w-full">
                    <Button variant={plan.popular ? "default" : "outline"} className="w-full">
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
