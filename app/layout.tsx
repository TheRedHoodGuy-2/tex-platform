import type React from "react"
import type { Metadata } from "next"
import { Mona_Sans as FontSans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import { Toaster } from "@/components/ui/toaster"
import { AuthProvider } from "@/components/auth-provider"

// Import our custom font - Inter is a clean, professional font for SaaS applications
const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Tex - Modern Investment Platform",
  description: "Grow your wealth with Tex investment platform",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", fontSans.variable)}>
        {/* 
          ThemeProvider: Manages theme state across the application
          - Enables light/dark mode and custom themes
          - Uses localStorage to persist theme preferences
        */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* 
            AuthProvider: Manages authentication state
            - Handles user sessions
            - Provides authentication context to components
          */}
          <AuthProvider>{children}</AuthProvider>
          {/* Toaster: Global toast notifications */}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
