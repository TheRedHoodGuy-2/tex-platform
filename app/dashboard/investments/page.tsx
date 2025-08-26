"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Filter, TrendingUp, TrendingDown, MoreHorizontal, Eye, ShoppingCart } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock investment opportunities
const availableInvestments = [
  {
    id: "1",
    name: "AI Technology Fund",
    symbol: "AITF",
    price: 125.5,
    change: 3.2,
    changePercent: 2.62,
    category: "Technology",
    risk: "High",
    minInvestment: 100,
    description: "Invests in artificial intelligence and machine learning companies",
    ytdReturn: 28.5,
  },
  {
    id: "2",
    name: "Sustainable Energy ETF",
    symbol: "SEETF",
    price: 89.75,
    change: -1.5,
    changePercent: -1.64,
    category: "Energy",
    risk: "Medium",
    minInvestment: 50,
    description: "Focuses on renewable energy and clean technology",
    ytdReturn: 15.2,
  },
  {
    id: "3",
    name: "Global Healthcare",
    symbol: "GHC",
    price: 156.8,
    change: 2.1,
    changePercent: 1.36,
    category: "Healthcare",
    risk: "Low",
    minInvestment: 200,
    description: "Diversified healthcare and pharmaceutical investments",
    ytdReturn: 12.8,
  },
  {
    id: "4",
    name: "Emerging Markets",
    symbol: "EMF",
    price: 67.25,
    change: 1.8,
    changePercent: 2.75,
    category: "International",
    risk: "High",
    minInvestment: 75,
    description: "Exposure to developing market economies",
    ytdReturn: 22.1,
  },
  {
    id: "5",
    name: "Real Estate Investment Trust",
    symbol: "REIT",
    price: 98.4,
    change: 0.5,
    changePercent: 0.51,
    category: "Real Estate",
    risk: "Medium",
    minInvestment: 150,
    description: "Commercial and residential real estate portfolio",
    ytdReturn: 8.9,
  },
  {
    id: "6",
    name: "Cryptocurrency Index",
    symbol: "CRYPTO",
    price: 234.6,
    change: 12.5,
    changePercent: 5.63,
    category: "Crypto",
    risk: "Very High",
    minInvestment: 25,
    description: "Diversified cryptocurrency exposure",
    ytdReturn: 45.7,
  },
]

// Mock current investments
const currentInvestments = [
  {
    id: "1",
    name: "Tech Growth Fund",
    symbol: "TGF",
    shares: 150,
    avgPrice: 87.5,
    currentPrice: 100.25,
    totalValue: 15037.5,
    totalReturn: 1912.5,
    returnPercent: 14.57,
    dayChange: 2.5,
    dayChangePercent: 2.55,
  },
  {
    id: "2",
    name: "Green Energy ETF",
    symbol: "GEE",
    shares: 200,
    avgPrice: 50.0,
    currentPrice: 60.0,
    totalValue: 12000,
    totalReturn: 2000,
    returnPercent: 20.0,
    dayChange: -1.2,
    dayChangePercent: -1.96,
  },
]

export default function InvestmentsPage() {
  const [selectedTab, setSelectedTab] = useState("browse")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [investmentAmount, setInvestmentAmount] = useState("")
  const [selectedInvestment, setSelectedInvestment] = useState<any>(null)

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

  const filteredInvestments = availableInvestments.filter((investment) => {
    const matchesSearch =
      investment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      investment.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === "all" || investment.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Investments</h1>
          <p className="text-muted-foreground">Discover and manage your investment opportunities</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Quick Invest
        </Button>
      </motion.div>

      {/* Investment Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="browse">Browse Investments</TabsTrigger>
            <TabsTrigger value="portfolio">My Investments</TabsTrigger>
            <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-4">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search investments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="energy">Energy</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="international">International</SelectItem>
                  <SelectItem value="real estate">Real Estate</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>

            {/* Investment Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredInvestments.map((investment) => (
                <Card key={investment.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{investment.name}</CardTitle>
                        <CardDescription>{investment.symbol}</CardDescription>
                      </div>
                      <Badge
                        variant={
                          investment.risk === "Low"
                            ? "outline"
                            : investment.risk === "Medium"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {investment.risk}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">${investment.price.toFixed(2)}</span>
                      <div
                        className={`flex items-center ${investment.change >= 0 ? "text-green-500" : "text-red-500"}`}
                      >
                        {investment.change >= 0 ? (
                          <TrendingUp className="h-4 w-4 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 mr-1" />
                        )}
                        <span className="text-sm">
                          {investment.change >= 0 ? "+" : ""}
                          {investment.change.toFixed(2)} ({investment.changePercent.toFixed(2)}%)
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">YTD Return:</span>
                        <span className="text-green-500">+{investment.ytdReturn}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Min Investment:</span>
                        <span>${investment.minInvestment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <span>{investment.category}</span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">{investment.description}</p>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1" onClick={() => setSelectedInvestment(investment)}>
                            <ShoppingCart className="mr-2 h-4 w-4" />
                            Invest
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Invest in {selectedInvestment?.name}</DialogTitle>
                            <DialogDescription>
                              Enter the amount you'd like to invest in {selectedInvestment?.symbol}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="amount">Investment Amount ($)</Label>
                              <Input
                                id="amount"
                                type="number"
                                placeholder="Enter amount"
                                value={investmentAmount}
                                onChange={(e) => setInvestmentAmount(e.target.value)}
                                min={selectedInvestment?.minInvestment}
                              />
                              <p className="text-xs text-muted-foreground mt-1">
                                Minimum investment: ${selectedInvestment?.minInvestment}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button className="flex-1">Confirm Investment</Button>
                              <Button variant="outline" className="flex-1">
                                Add to Watchlist
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="outline" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Investment Portfolio</CardTitle>
                <CardDescription>Your current investment positions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentInvestments.map((investment) => (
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
                          <span>Avg: ${investment.avgPrice.toFixed(2)}</span>
                          <span>Current: ${investment.currentPrice.toFixed(2)}</span>
                          <span className={investment.dayChange >= 0 ? "text-green-500" : "text-red-500"}>
                            {investment.dayChange >= 0 ? "+" : ""}${investment.dayChange.toFixed(2)} (
                            {investment.dayChangePercent.toFixed(2)}%)
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${investment.totalValue.toLocaleString()}</p>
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
                          <DropdownMenuItem>Buy More</DropdownMenuItem>
                          <DropdownMenuItem>Sell Position</DropdownMenuItem>
                          <DropdownMenuItem>View Details</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="watchlist" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Investment Watchlist</CardTitle>
                <CardDescription>Investments you're tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Your watchlist is empty</p>
                  <p className="text-sm">Add investments to track their performance</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
