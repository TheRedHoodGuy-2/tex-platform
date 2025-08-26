"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Clock, CheckCircle, XCircle, Plus, CreditCard, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Mock withdrawal data
const withdrawalHistory = [
  {
    id: "1",
    amount: 500.0,
    method: "Chase Checking ****4567",
    status: "pending",
    requestDate: "2024-01-15T10:30:00Z",
    processedDate: null,
    estimatedDate: "2024-01-17T10:30:00Z",
    fee: 0,
    reference: "WTH-001234",
  },
  {
    id: "2",
    amount: 1000.0,
    method: "Wells Fargo Savings ****2345",
    status: "completed",
    requestDate: "2024-01-10T14:20:00Z",
    processedDate: "2024-01-12T09:15:00Z",
    estimatedDate: "2024-01-12T09:15:00Z",
    fee: 0,
    reference: "WTH-001235",
  },
  {
    id: "3",
    amount: 250.0,
    method: "Chase Checking ****4567",
    status: "completed",
    requestDate: "2024-01-05T16:45:00Z",
    processedDate: "2024-01-07T11:30:00Z",
    estimatedDate: "2024-01-07T11:30:00Z",
    fee: 0,
    reference: "WTH-001236",
  },
  {
    id: "4",
    amount: 2000.0,
    method: "External Bank ****9876",
    status: "failed",
    requestDate: "2024-01-03T09:15:00Z",
    processedDate: "2024-01-04T10:00:00Z",
    estimatedDate: "2024-01-05T09:15:00Z",
    fee: 0,
    reference: "WTH-001237",
    failureReason: "Insufficient funds in investment account",
  },
]

const bankAccounts = [
  {
    id: "1",
    name: "Chase Checking",
    accountNumber: "****4567",
    routingNumber: "021000021",
    isDefault: true,
    verified: true,
  },
  {
    id: "2",
    name: "Wells Fargo Savings",
    accountNumber: "****2345",
    routingNumber: "121042882",
    isDefault: false,
    verified: true,
  },
  {
    id: "3",
    name: "External Bank",
    accountNumber: "****9876",
    routingNumber: "111000025",
    isDefault: false,
    verified: false,
  },
]

export default function WithdrawalsPage() {
  const [selectedTab, setSelectedTab] = useState("new")
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [selectedAccount, setSelectedAccount] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const availableBalance = 5420.75
  const minimumWithdrawal = 50
  const maximumWithdrawal = 10000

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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "completed":
        return "outline"
      case "failed":
        return "destructive"
      default:
        return "outline"
    }
  }

  const totalWithdrawn = withdrawalHistory.filter((w) => w.status === "completed").reduce((sum, w) => sum + w.amount, 0)

  const pendingWithdrawals = withdrawalHistory.filter((w) => w.status === "pending")

  const handleWithdrawal = () => {
    // Handle withdrawal logic here
    console.log("Processing withdrawal:", { withdrawAmount, selectedAccount })
    setIsDialogOpen(false)
    setWithdrawAmount("")
    setSelectedAccount("")
  }

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Withdrawals</h1>
          <p className="text-muted-foreground">Withdraw funds to your bank account</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Withdrawal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
              <DialogDescription>Transfer money from your investment account to your bank</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Withdrawals typically take 1-3 business days to process. No fees for standard transfers.
                </AlertDescription>
              </Alert>

              <div>
                <Label htmlFor="amount">Withdrawal Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min={minimumWithdrawal}
                  max={Math.min(availableBalance, maximumWithdrawal)}
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Min: ${minimumWithdrawal}</span>
                  <span>Available: ${availableBalance.toLocaleString()}</span>
                </div>
              </div>

              <div>
                <Label htmlFor="account">Bank Account</Label>
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank account" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankAccounts
                      .filter((account) => account.verified)
                      .map((account) => (
                        <SelectItem key={account.id} value={account.id}>
                          <div className="flex items-center gap-2">
                            <span>
                              {account.name} {account.accountNumber}
                            </span>
                            {account.isDefault && <Badge variant="outline">Default</Badge>}
                          </div>
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-muted p-3 rounded-lg text-sm">
                <div className="flex justify-between mb-1">
                  <span>Withdrawal Amount:</span>
                  <span>${withdrawAmount || "0.00"}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Processing Fee:</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between font-medium border-t pt-1">
                  <span>Total to Receive:</span>
                  <span>${withdrawAmount || "0.00"}</span>
                </div>
              </div>

              <Button
                className="w-full"
                onClick={handleWithdrawal}
                disabled={
                  !withdrawAmount ||
                  !selectedAccount ||
                  Number.parseFloat(withdrawAmount) < minimumWithdrawal ||
                  Number.parseFloat(withdrawAmount) > availableBalance
                }
              >
                Confirm Withdrawal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats Cards */}
      <motion.div className="grid gap-4 md:grid-cols-3" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${availableBalance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Ready to withdraw</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Withdrawn</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalWithdrawn.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Withdrawals</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingWithdrawals.length}</div>
            <p className="text-xs text-muted-foreground">Processing</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Withdrawal Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="new">New Withdrawal</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="accounts">Bank Accounts</TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Withdrawal</CardTitle>
                  <CardDescription>Fast withdrawal to your default account</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Amount</Label>
                    <Input type="number" placeholder="Enter amount" />
                  </div>
                  <div className="space-y-2">
                    <Label>To Account</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chase Checking ****4567 (Default)" />
                      </SelectTrigger>
                    </Select>
                  </div>
                  <Button className="w-full">Withdraw Funds</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Withdrawal Information</CardTitle>
                  <CardDescription>Important details about withdrawals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Processing Time:</span>
                      <span>1-3 business days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Minimum Amount:</span>
                      <span>${minimumWithdrawal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Maximum Amount:</span>
                      <span>${maximumWithdrawal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Processing Fee:</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Daily Limit:</span>
                      <span>${maximumWithdrawal.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Withdrawal History</CardTitle>
                <CardDescription>All your withdrawal requests and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {withdrawalHistory.map((withdrawal) => (
                    <div key={withdrawal.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        {getStatusIcon(withdrawal.status)}
                        <div>
                          <p className="font-medium">${withdrawal.amount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{withdrawal.method}</p>
                          <p className="text-xs text-muted-foreground">
                            Requested: {new Date(withdrawal.requestDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={getStatusColor(withdrawal.status) as any} className="mb-2">
                          {withdrawal.status}
                        </Badge>
                        <p className="text-xs text-muted-foreground">Ref: {withdrawal.reference}</p>
                        {withdrawal.status === "pending" && (
                          <p className="text-xs text-muted-foreground">
                            Est: {new Date(withdrawal.estimatedDate!).toLocaleDateString()}
                          </p>
                        )}
                        {withdrawal.status === "failed" && withdrawal.failureReason && (
                          <p className="text-xs text-red-500">{withdrawal.failureReason}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="accounts" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Bank Accounts</CardTitle>
                    <CardDescription>Manage your withdrawal destinations</CardDescription>
                  </div>
                  <Button variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Account
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bankAccounts.map((account) => (
                    <div key={account.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-8 w-8 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{account.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {account.accountNumber} • {account.routingNumber}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {account.isDefault && (
                          <Badge variant="outline" className="text-xs">
                            Default
                          </Badge>
                        )}
                        {account.verified ? (
                          <Badge variant="outline" className="text-xs text-green-500">
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Pending
                          </Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
