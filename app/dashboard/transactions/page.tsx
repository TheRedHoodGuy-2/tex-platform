"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft, TrendingUp, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock transactions data
const allTransactions = [
  {
    id: "1",
    type: "investment",
    description: "Tech Growth Fund Purchase",
    amount: -1500.0,
    balance: 3920.75,
    date: "2024-01-15T10:30:00Z",
    status: "completed",
    category: "Investment",
    reference: "INV-001234",
  },
  {
    id: "2",
    type: "deposit",
    description: "Bank Transfer Deposit",
    amount: 2000.0,
    balance: 5420.75,
    date: "2024-01-14T14:20:00Z",
    status: "completed",
    category: "Deposit",
    reference: "DEP-001235",
  },
  {
    id: "3",
    type: "reward",
    description: "Market Research Task Reward",
    amount: 125.0,
    balance: 3420.75,
    date: "2024-01-13T16:45:00Z",
    status: "completed",
    category: "Reward",
    reference: "RWD-001236",
  },
  {
    id: "4",
    type: "withdrawal",
    description: "Bank Transfer Withdrawal",
    amount: -500.0,
    balance: 3295.75,
    date: "2024-01-12T09:15:00Z",
    status: "pending",
    category: "Withdrawal",
    reference: "WTH-001237",
  },
  {
    id: "5",
    type: "investment",
    description: "Green Energy ETF Purchase",
    amount: -1200.0,
    balance: 3795.75,
    date: "2024-01-11T11:30:00Z",
    status: "completed",
    category: "Investment",
    reference: "INV-001238",
  },
  {
    id: "6",
    type: "reward",
    description: "First Investment Milestone",
    amount: 50.0,
    balance: 4995.75,
    date: "2024-01-10T13:20:00Z",
    status: "completed",
    category: "Reward",
    reference: "RWD-001239",
  },
  {
    id: "7",
    type: "deposit",
    description: "Initial Account Funding",
    amount: 5000.0,
    balance: 4945.75,
    date: "2024-01-08T08:00:00Z",
    status: "completed",
    category: "Deposit",
    reference: "DEP-001240",
  },
]

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedTab, setSelectedTab] = useState("all")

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

  // Filter transactions
  const filteredTransactions = allTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "all" || transaction.type === selectedType
    const matchesStatus = selectedStatus === "all" || transaction.status === selectedStatus
    const matchesTab = selectedTab === "all" || transaction.type === selectedTab
    return matchesSearch && matchesType && matchesStatus && matchesTab
  })

  // Calculate summary stats
  const totalDeposits = allTransactions
    .filter((t) => t.type === "deposit" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalWithdrawals = Math.abs(
    allTransactions
      .filter((t) => t.type === "withdrawal" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const totalInvestments = Math.abs(
    allTransactions
      .filter((t) => t.type === "investment" && t.status === "completed")
      .reduce((sum, t) => sum + t.amount, 0),
  )

  const totalRewards = allTransactions
    .filter((t) => t.type === "reward" && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0)

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />
      case "withdrawal":
        return <ArrowUpRight className="h-4 w-4 text-red-500" />
      case "investment":
        return <TrendingUp className="h-4 w-4 text-blue-500" />
      case "reward":
        return <DollarSign className="h-4 w-4 text-purple-500" />
      default:
        return <DollarSign className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "outline"
      case "pending":
        return "secondary"
      case "failed":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "deposit":
        return "bg-green-100 text-green-800"
      case "withdrawal":
        return "bg-red-100 text-red-800"
      case "investment":
        return "bg-blue-100 text-blue-800"
      case "reward":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">View and manage all your account transactions</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </motion.div>

      {/* Summary Cards */}
      <motion.div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deposits</CardTitle>
            <ArrowDownLeft className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">${totalDeposits.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Money added</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Withdrawals</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">${totalWithdrawals.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Money withdrawn</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-500">${totalInvestments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">In investments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rewards</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-500">${totalRewards.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From tasks</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters and Search */}
      <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Transaction Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="deposit">Deposits</SelectItem>
            <SelectItem value="withdrawal">Withdrawals</SelectItem>
            <SelectItem value="investment">Investments</SelectItem>
            <SelectItem value="reward">Rewards</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          More Filters
        </Button>
      </motion.div>

      {/* Transaction Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="deposit">Deposits</TabsTrigger>
            <TabsTrigger value="withdrawal">Withdrawals</TabsTrigger>
            <TabsTrigger value="investment">Investments</TabsTrigger>
            <TabsTrigger value="reward">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>
                  {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""} found
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        {getTransactionIcon(transaction.type)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{transaction.description}</p>
                            <Badge className={`text-xs ${getTypeColor(transaction.type)}`}>{transaction.type}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{new Date(transaction.date).toLocaleDateString()}</span>
                            <span>{new Date(transaction.date).toLocaleTimeString()}</span>
                            <span>Ref: {transaction.reference}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium text-lg ${transaction.amount >= 0 ? "text-green-500" : "text-red-500"}`}
                        >
                          {transaction.amount >= 0 ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={getStatusColor(transaction.status) as any} className="text-xs">
                            {transaction.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Balance: ${transaction.balance.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {filteredTransactions.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No transactions found</p>
                      <p className="text-sm">Try adjusting your search or filters</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
