"use client"

import { useState, useEffect } from "react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

/**
 * InvestmentChart - Interactive chart showing portfolio performance
 *
 * Features:
 * - Real-time data updates (simulated)
 * - Responsive design
 * - Custom tooltip
 * - Smooth animations
 * - Professional styling
 */

// Generate mock chart data
const generateChartData = () => {
  const data = []
  const baseValue = 100000
  let currentValue = baseValue

  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    // Simulate market volatility
    const change = (Math.random() - 0.5) * 2000
    currentValue += change

    data.push({
      date: date.toISOString().split("T")[0],
      value: Math.max(currentValue, baseValue * 0.8), // Prevent going too low
      displayDate: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    })
  }

  return data
}

export function InvestmentChart() {
  const [data, setData] = useState(generateChartData())

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData]
        const lastValue = newData[newData.length - 1].value
        const change = (Math.random() - 0.5) * 1000

        // Add new data point
        const today = new Date()
        newData.push({
          date: today.toISOString().split("T")[0],
          value: Math.max(lastValue + change, 80000),
          displayDate: today.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        })

        // Keep only last 31 days
        return newData.slice(-31)
      })
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="text-sm font-medium">{payload[0].payload.displayDate}</p>
          <p className="text-sm text-primary">
            Portfolio Value: ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <XAxis
            dataKey="displayDate"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
