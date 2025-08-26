"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, DollarSign, Percent, Plus, MoreHorizontal, Eye, Edit } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PortfolioChart } from "@/components/portfolio-chart"
import { PortfolioAllocation } from "@/components/portfolio-allocation"

// Mock portfolio data
const portfolioData = {
  totalValue: 125430.5,
  totalInvested: 98500.0,
  totalReturn: 26930.5,
  returnPercentage: 27.34,
  dayChange: 2847.32,
  dayChangePercent: 2.32,
}

const investments = [
  {
    id: "1",
    name: "Tech Growth Fund",
    symbol: "TGF",
    amount: 15000,
    shares: 150,
    currentPrice: 100.25,
    dayChange: 2.5,
    dayChangePercent: 2.55,
    totalReturn: 3500,
    returnPercent: 30.43,
    allocation: 25.5,
  },
  {
    id: "2",
    name: "Green Energy ETF",
    symbol: "GEE",
    amount: 12000,
    shares: 200,
    currentPrice: 60.0,
    dayChange: -1.2,
    dayChangePercent: -1.96,
    totalReturn: 2000,
    returnPercent: 20.0,
    allocation: 20.4,
  },
  {
    id: "3",
    name: "Healthcare Innovation",
    symbol: "HCI",
    amount: 10000,
    shares: 100,
    currentPrice: 100.0,
    dayChange: 0.8,
    dayChangePercent: 0.81,
    totalReturn: 1500,
    returnPercent: 17.65,
    allocation: 17.0,
  },
  {
    id: "4",
    name: "Global Real Estate",
    symbol: "GRE",
    amount: 8000,
    shares: 80,
    currentPrice: 100.0,
    dayChange: 1.5,
    dayChangePercent: 1.52,
    totalReturn: 800,
    returnPercent: 11.11,
    allocation: 13.6,
  },
  {
    id: "5",
    name: "Emerging Markets",
    symbol: "EMF",
    amount: 6000,
    shares: 120,
    currentPrice: 50.0,
    dayChange: -0.5,
    dayChangePercent: -0.99,
    totalReturn: 600,
    returnPercent: 11.11,
    allocation: 10.2,
  },
  {
    id: "6",
    name: "Cryptocurrency Index",
    symbol: "CRI",
    amount: 5000,
    shares: 50,
    currentPrice: 100.0,
    dayChange: 5.0,
    dayChangePercent: 5.26,
    totalReturn: 1200,
    returnPercent: 31.58,
    allocation: 8.5,
  },
]

export default function PortfolioPage() {
  const [selectedTab, setSelectedTab] = useState("overview")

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
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio</h1>
          <p className="text-muted-foreground">Manage and track your investment portfolio</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Investment
        </Button>
      </motion.div>

      {/* Portfolio Summary Cards */}
      <motion.div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${portfolioData.totalValue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {portfolioData.dayChange >= 0 ? (
                <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={portfolioData.dayChange >= 0 ? "text-green-500" : "text-red-500"}>
                ${Math.abs(portfolioData.dayChange).toFixed(2)} ({Math.abs(portfolioData.dayChangePercent).toFixed(2)}%)
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${portfolioData.totalInvested.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Principal amount</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Return</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">+${portfolioData.totalReturn.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Unrealized gains</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Return %</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">+{portfolioData.returnPercentage.toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground">Overall performance</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Portfolio Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Performance</CardTitle>
                  <CardDescription>Your portfolio value over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <PortfolioChart />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performers</CardTitle>
                  <CardDescription>Best performing investments this month</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {investments
                    .sort((a, b) => b.returnPercent - a.returnPercent)
                    .slice(0, 5)
                    .map((investment) => (
                      <div key={investment.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{investment.name}</p>
                          <p className="text-sm text-muted-foreground">{investment.symbol}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-green-500">+{investment.returnPercent.toFixed(2)}%</p>
                          <p className="text-sm text-muted-foreground">${investment.totalReturn.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="holdings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Investment Holdings</CardTitle>
                <CardDescription>Detailed view of all your investments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {investments.map((investment) => (
                    <div key={investment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div>
                            <h3 className="font-medium">{investment.name}</h3>
                            <p className="text-sm text-muted-foreground">{investment.symbol}</p>
                          </div>
                          <Badge variant="outline">{investment.shares} shares</Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <span>Current: ${investment.currentPrice.toFixed(2)}</span>
                          <span className={investment.dayChange >= 0 ? "text-green-500" : "text-red-500"}>
                            {investment.dayChange >= 0 ? "+" : ""}${investment.dayChange.toFixed(2)} (
                            {investment.dayChangePercent.toFixed(2)}%)
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${investment.amount.toLocaleString()}</p>
                        <p className={`text-sm ${investment.totalReturn >= 0 ? "text-green-500" : "text-red-500"}`}>
                          {investment.totalReturn >= 0 ? "+" : ""}${investment.totalReturn.toLocaleString()} (
                          {investment.returnPercent.toFixed(2)}%)
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit Investment
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Sell Position</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="allocation" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Asset Allocation</CardTitle>
                  <CardDescription>Distribution of your portfolio</CardDescription>
                </CardHeader>
                <CardContent>
                  <PortfolioAllocation />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Allocation Breakdown</CardTitle>
                  <CardDescription>Percentage allocation by investment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {investments.map((investment) => (
                    <div key={investment.id} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{investment.name}</span>
                        <span>{investment.allocation.toFixed(1)}%</span>
                      </div>
                      <Progress value={investment.allocation} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
