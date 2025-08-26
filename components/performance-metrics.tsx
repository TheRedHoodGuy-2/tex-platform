"use client"

import { Progress } from "@/components/ui/progress"

const metrics = [
  {
    label: "Alpha",
    value: "2.4%",
    description: "Excess return vs benchmark",
    progress: 75,
  },
  {
    label: "Beta",
    value: "0.92",
    description: "Market sensitivity",
    progress: 60,
  },
  {
    label: "Information Ratio",
    value: "1.18",
    description: "Risk-adjusted alpha",
    progress: 80,
  },
  {
    label: "Tracking Error",
    value: "4.2%",
    description: "Deviation from benchmark",
    progress: 45,
  },
  {
    label: "Sortino Ratio",
    value: "1.67",
    description: "Downside risk-adjusted return",
    progress: 85,
  },
]

export function PerformanceMetrics() {
  return (
    <div className="space-y-6">
      {metrics.map((metric, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium">{metric.label}</p>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
            <span className="text-sm font-bold">{metric.value}</span>
          </div>
          <Progress value={metric.progress} className="h-2" />
        </div>
      ))}
    </div>
  )
}
