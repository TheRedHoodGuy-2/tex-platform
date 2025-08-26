"use client"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

/**
 * ThemeProvider - Wrapper around next-themes with proper configuration
 *
 * Features:
 * - Supports multiple themes (light, dark, pink-flower, ocean-blue)
 * - Prevents hydration mismatch
 * - Persists theme preference
 * - System theme detection
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
