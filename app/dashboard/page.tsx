"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  TrendingUp,
  Target,
  Wallet,
  Plus,
  Eye,
  MoreHorizontal,
  Activity,
  CreditCard,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { InvestmentChart } from "@/components/investment-chart"
import { useAuth } from "@/components/auth-provider"

/**
 * DashboardPage - Fully responsive main dashboard
 *
 * Features:
 * - Responsive grid layouts that adapt to screen size
 * - Real-time data updates (simulated)
 * - Interactive charts and tables
 * - Mobile-optimized components
 * - Smooth animations
 * - Comprehensive portfolio overview
 */

// Mock data with more realistic values
const mockPortfolioData = {
  totalValue: 125430.5,
  todayChange: 2847.32,
  todayChangePercent: 2.32,
  totalInvested: 98500.0,
  totalProfit: 26930.5,
  availableBalance: 5420.75,
}

const mockTransactions = [
  {
    id: "1",
    type: "investment",
    description: "Tech Growth Fund",
    amount: 1500.0,
    date: "2024-01-15",
    status: "completed",
    category: "Investment",
  },
  {
    id: "2",
    type: "task_reward",
    description: "Market Research Task",
    amount: 75.0,
    date: "2024-01-14",
    status: "completed",
    category: "Reward",
  },
  {
    id: "3",
    type: "withdrawal",
    description: "Bank Transfer",
    amount: -500.0,
    date: "2024-01-13",
    status: "pending",
    category: "Withdrawal",
  },
  {
    id: "4",
    type: "investment",
    description: "Green Energy ETF",
    amount: 2000.0,
    date: "2024-01-12",
    status: "completed",
    category: "Investment",
  },
  {
    id: "5",
    type: "task_reward",
    description: "Portfolio Review",
    amount: 100.0,
    date: "2024-01-11",
    status: "completed",
    category: "Reward",
  },
]

const mockActiveTasks = [
  {
    id: "1",
    title: "Complete Investment Survey",
    reward: 50.0,
    progress: 75,
    deadline: "2024-01-20",
    difficulty: "Easy",
  },
  {
    id: "2",
    title: "Refer a Friend",
    reward: 100.0,
    progress: 0,
    deadline: "2024-01-25",
    difficulty: "Medium",
  },
  {
    id: "3",
    title: "Portfolio Diversification",
    reward: 200.0,
    progress: 40,
    deadline: "2024-01-30",
    difficulty: "Hard",
  },
  {
    id: "4",
    title: "Educational Module: Crypto Basics",
    reward: 75.0,
    progress: 90,
    deadline: "2024-01-18",
    difficulty: "Easy",
  },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const [portfolioData, setPortfolioData] = useState(mockPortfolioData)

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPortfolioData((prev) => {
        const changePercent = (Math.random() - 0.5) * 0.1 // Small random change
        const newTotalValue = prev.totalValue * (1 + changePercent)
        const newTodayChange = newTotalValue - prev.totalValue
        const newTodayChangePercent = (newTodayChange / prev.totalValue) * 100

        return {
          ...prev,
          totalValue: newTotalValue,
          todayChange: newTodayChange,
          todayChangePercent: newTodayChangePercent,
        }
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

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
    <motion.div className="space-y-4 md:space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Welcome Header */}
      <motion.div variants={itemVariants} className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Welcome back, {user?.name?.split(" ")[0]}!</h1>
        <p className="text-sm md:text-base text-muted-foreground">
          Here's an overview of your investment portfolio and recent activity.
        </p>
      </motion.div>

      {/* Portfolio Overview Cards - Responsive Grid */}
      <motion.div className="grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-4" variants={itemVariants}>
        {/* Total Portfolio Value */}
        <Card className="col-span-2 lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">
              $
              {portfolioData.totalValue.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              {portfolioData.todayChange >= 0 ? (
                <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
              ) : (
                <ArrowDownRight className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={portfolioData.todayChange >= 0 ? "text-green-500" : "text-red-500"}>
                ${Math.abs(portfolioData.todayChange).toFixed(2)} (
                {Math.abs(portfolioData.todayChangePercent).toFixed(2)}%)
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">from yesterday</p>
          </CardContent>
        </Card>

        {/* Total Invested */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">${portfolioData.totalInvested.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all investments</p>
          </CardContent>
        </Card>

        {/* Total Profit */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold text-green-500">
              +${portfolioData.totalProfit.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((portfolioData.totalProfit / portfolioData.totalInvested) * 100).toFixed(1)}% return
            </p>
          </CardContent>
        </Card>

        {/* Available Balance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl md:text-2xl font-bold">${portfolioData.availableBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Ready to invest</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts and Quick Actions - Responsive Layout */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Investment Chart */}
        <motion.div className="lg:col-span-2" variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Portfolio Performance</CardTitle>
              <CardDescription>Your investment performance over the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <InvestmentChart />
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Quick Actions</CardTitle>
              <CardDescription>Common actions to manage your investments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" size="sm">
                <Plus className="mr-2 h-4 w-4" />
                New Investment
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Eye className="mr-2 h-4 w-4" />
                View Portfolio
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Target className="mr-2 h-4 w-4" />
                Browse Tasks
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Wallet className="mr-2 h-4 w-4" />
                Withdraw Funds
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Activity className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Active Tasks and Recent Transactions - Responsive Layout */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {/* Active Tasks */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Active Tasks</CardTitle>
              <CardDescription>Complete tasks to earn rewards and boost your portfolio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockActiveTasks.map((task) => (
                <div key={task.id} className="space-y-3 p-3 rounded-lg border bg-card">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium truncate">{task.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          +${task.reward}
                        </Badge>
                        <Badge
                          variant={
                            task.difficulty === "Easy"
                              ? "default"
                              : task.difficulty === "Medium"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {task.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>{task.progress}% complete</span>
                      <span className="text-muted-foreground">Due {new Date(task.deadline).toLocaleDateString()}</span>
                    </div>
                    <Progress value={task.progress} className="h-2" />
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4">
                View All Tasks
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">Recent Transactions</CardTitle>
              <CardDescription>Your latest investment activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockTransactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex-shrink-0">
                        {transaction.type === "investment" && <TrendingUp className="h-4 w-4 text-blue-500" />}
                        {transaction.type === "task_reward" && <Target className="h-4 w-4 text-green-500" />}
                        {transaction.type === "withdrawal" && <CreditCard className="h-4 w-4 text-orange-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{transaction.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {transaction.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(transaction.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span
                        className={`text-sm font-medium ${transaction.amount >= 0 ? "text-green-500" : "text-red-500"}`}
                      >
                        {transaction.amount >= 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                          <DropdownMenuItem>Download Receipt</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Transactions
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
