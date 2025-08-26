"use client"

import { useState } from "react"
import { Line, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from "recharts"

// Generate portfolio performance data
const generatePortfolioData = () => {
  const data = []
  const baseValue = 98500 // Initial investment
  let currentValue = baseValue

  for (let i = 90; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)

    // Simulate portfolio growth with some volatility
    const growthRate = 0.0008 // ~0.08% daily growth on average
    const volatility = (Math.random() - 0.5) * 0.02 // ±1% daily volatility
    const dailyReturn = growthRate + volatility

    currentValue = currentValue * (1 + dailyReturn)

    data.push({
      date: date.toISOString().split("T")[0],
      value: Math.max(currentValue, baseValue * 0.9), // Don't go below 90% of initial
      invested: baseValue,
      displayDate: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    })
  }

  return data
}

export function PortfolioChart() {
  const [data, setData] = useState(generatePortfolioData())
  const [timeframe, setTimeframe] = useState("3M")

  // Filter data based on timeframe
  const getFilteredData = () => {
    const days = timeframe === "1M" ? 30 : timeframe === "3M" ? 90 : timeframe === "6M" ? 180 : 365
    return data.slice(-days)
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      const profit = data.value - data.invested
      const profitPercent = ((profit / data.invested) * 100).toFixed(2)

      return (
        <div className="rounded-lg border bg-background p-3 shadow-md">
          <p className="text-sm font-medium">{data.displayDate}</p>
          <p className="text-sm text-primary">
            Portfolio: ${data.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-muted-foreground">Invested: ${data.invested.toLocaleString()}</p>
          <p className={`text-sm ${profit >= 0 ? "text-green-500" : "text-red-500"}`}>
            P&L: {profit >= 0 ? "+" : ""}${profit.toLocaleString(undefined, { minimumFractionDigits: 2 })} (
            {profitPercent}%)
          </p>
        </div>
      )
    }
    return null
  }

  const filteredData = getFilteredData()

  return (
    <div className="space-y-4">
      {/* Timeframe selector */}
      <div className="flex gap-2">
        {["1M", "3M", "6M", "1Y"].map((period) => (
          <button
            key={period}
            onClick={() => setTimeframe(period)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              timeframe === period
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="value"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#portfolioGradient)"
            />
            <Line
              type="monotone"
              dataKey="invested"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
