"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts"

// Generate analytics data
const generateAnalyticsData = (timeframe: string) => {
  const days = timeframe === "1M" ? 30 : timeframe === "3M" ? 90 : timeframe === "6M" ? 180 : 365
  const data = []

  let portfolioValue = 100000
  let benchmarkValue = 100000

  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    // Portfolio performance (slightly better than benchmark)
    const portfolioReturn = (Math.random() - 0.45) * 0.02 + 0.0008
    portfolioValue *= 1 + portfolioReturn

    // Benchmark performance (S&P 500 like)
    const benchmarkReturn = (Math.random() - 0.48) * 0.015 + 0.0006
    benchmarkValue *= 1 + benchmarkReturn

    data.push({
      date: date.toISOString().split("T")[0],
      portfolio: portfolioValue,
      benchmark: benchmarkValue,
      displayDate: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    })
  }

  return data
}

interface AnalyticsChartProps {
  timeframe: string
}

export function AnalyticsChart({ timeframe }: AnalyticsChartProps) {
  const data = generateAnalyticsData(timeframe)

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="text-sm font-medium">{payload[0].payload.displayDate}</p>
          <p className="text-sm text-primary">
            Portfolio: ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 0 })}
          </p>
          <p className="text-sm text-muted-foreground">
            Benchmark: ${payload[1].value.toLocaleString(undefined, { minimumFractionDigits: 0 })}
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="h-[400px] w-full">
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
          <Legend />
          <Line
            type="monotone"
            dataKey="portfolio"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={false}
            name="Your Portfolio"
          />
          <Line
            type="monotone"
            dataKey="benchmark"
            stroke="hsl(var(--muted-foreground))"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            name="S&P 500"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
