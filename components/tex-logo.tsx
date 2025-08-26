import type React from "react"
import { cn } from "@/lib/utils"

interface TexLogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string
}

// Custom logo component with two-color design
// - First letter 'T' in primary color
// - 'ex' in secondary color
export function TexLogo({ className, ...props }: TexLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("size-6", className)}
      {...props}
    >
      {/* T letter in primary color */}
      <path d="M6 4h12M12 4v16" className="stroke-primary" strokeWidth="2.5" />

      {/* e letter in secondary color */}
      <path d="M15 10.5a3.5 3.5 0 0 1 0 7h-3.5v-7h3.5z" className="stroke-secondary" strokeWidth="2" />

      {/* x letter in secondary color */}
      <path d="M17.5 6.5l3 3.5-3 3.5M20.5 6.5l-3 3.5 3 3.5" className="stroke-secondary" strokeWidth="2" />
    </svg>
  )
}
