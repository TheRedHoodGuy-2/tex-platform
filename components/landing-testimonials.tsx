"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { Star } from "lucide-react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"

/**
 * LandingTestimonials - Displays customer testimonials
 *
 * Features:
 * - Animated reveal on scroll
 * - Responsive grid layout
 * - Star ratings
 * - Customer avatars and information
 */
export function LandingTestimonials() {
  // Use ref and useInView to trigger animations when section is visible
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // Testimonial data
  const testimonials = [
    {
      name: "Alex Johnson",
      role: "Small Business Owner",
      content:
        "Tex has completely transformed how I manage my investments. The task-based rewards system makes growing my portfolio fun and engaging.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      name: "Sarah Williams",
      role: "Marketing Director",
      content:
        "I've tried several investment platforms, but Tex stands out with its intuitive interface and powerful analytics. The dashboard gives me all the information I need at a glance.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content:
        "As someone who values security, I appreciate the robust protection measures Tex has implemented. The withdrawal process is smooth and fast, which is rare in this industry.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 4,
    },
    {
      name: "Emily Rodriguez",
      role: "Financial Analyst",
      content:
        "The educational resources provided by Tex have helped me make more informed investment decisions. The platform's task system has accelerated my portfolio growth significantly.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      name: "David Kim",
      role: "Entrepreneur",
      content:
        "Tex's multi-theme support and customization options make it a pleasure to use. The performance is excellent, and the customer support team is always helpful.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      name: "Lisa Thompson",
      role: "Retail Investor",
      content:
        "I started using Tex as a beginner investor, and the platform has made the learning curve much less steep. The achievement system keeps me motivated to continue investing.",
      avatar: "/placeholder.svg?height=80&width=80",
      rating: 4,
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
    <section id="testimonials" className="bg-background py-20 md:py-32" ref={ref}>
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Trusted by Investors Worldwide</h2>
          <p className="mt-4 text-muted-foreground">
            Don't just take our word for it. Here's what our users have to say about their experience with Tex.
          </p>
        </div>

        <motion.div
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full transition-all hover:shadow-md">
                <CardContent className="pt-6">
                  {/* Star rating */}
                  <div className="mb-4 flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonial.rating ? "fill-primary text-primary" : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">"{testimonial.content}"</p>
                </CardContent>
                <CardFooter>
                  <div className="flex items-center space-x-4">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
