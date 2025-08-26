"use client"

import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

const riskMetrics = [
  {
    label: "Value at Risk (95%)",
    value: "$2,450",
    description: "Potential 1-day loss",
    level: "Medium",
    color: "secondary",
  },
  {
    label: "Expected Shortfall",
    value: "$3,200",
    description: "Average loss beyond VaR",
    level: "Medium",
    color: "secondary",
  },
  {
    label: "Portfolio Beta",
    value: "0.92",
    description: "Market correlation",
    level: "Low",
    color: "outline",
  },
  {
    label: "Concentration Risk",
    value: "25.5%",
    description: "Largest position",
    level: "High",
    color: "destructive",
  },
]

export function RiskAnalysis() {
  return (
    <div className="space-y-6">
      {riskMetrics.map((metric, index) => (
        <div key={index} className="space-y-2">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <p className="text-sm font-medium">{metric.label}</p>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold">{metric.value}</p>
              <Badge variant={metric.color as any} className="text-xs mt-1">
                {metric.level}
              </Badge>
            </div>
          </div>
        </div>
      ))}

      <div className="pt-4 border-t">
        <h4 className="text-sm font-medium mb-3">Risk Score</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Risk Level</span>
            <span className="font-medium">6.2/10</span>
          </div>
          <Progress value={62} className="h-3" />
          <p className="text-xs text-muted-foreground">Moderate risk portfolio with good diversification</p>
        </div>
      </div>
    </div>
  )
}
