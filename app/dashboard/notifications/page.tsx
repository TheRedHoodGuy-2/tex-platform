"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, Check, X, Settings, Filter, MoreHorizontal } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock notifications data
const notifications = [
  {
    id: "1",
    type: "task_completion",
    title: "Task Completed Successfully",
    message: "You earned $125 from completing the 'Market Research' task",
    timestamp: "2024-01-15T10:30:00Z",
    read: false,
    priority: "medium",
    category: "rewards",
  },
  {
    id: "2",
    type: "investment_update",
    title: "Portfolio Performance Update",
    message: "Your portfolio gained 2.3% today (+$847.32)",
    timestamp: "2024-01-15T09:15:00Z",
    read: false,
    priority: "low",
    category: "investments",
  },
  {
    id: "3",
    type: "withdrawal_processed",
    title: "Withdrawal Processed",
    message: "$500 has been transferred to your Chase Checking account",
    timestamp: "2024-01-14T16:45:00Z",
    read: true,
    priority: "high",
    category: "transactions",
  },
  {
    id: "4",
    type: "new_task",
    title: "New Task Available",
    message: "Complete 'Portfolio Review' to earn $50 reward",
    timestamp: "2024-01-14T14:20:00Z",
    read: true,
    priority: "medium",
    category: "tasks",
  },
  {
    id: "5",
    type: "security_alert",
    title: "New Login Detected",
    message: "New login from Chrome on Windows in New York, NY",
    timestamp: "2024-01-13T08:30:00Z",
    read: true,
    priority: "high",
    category: "security",
  },
  {
    id: "6",
    type: "achievement",
    title: "Achievement Unlocked",
    message: "You've earned the 'Consistent Investor' badge!",
    timestamp: "2024-01-12T12:00:00Z",
    read: true,
    priority: "low",
    category: "achievements",
  },
]

// Notification preferences
const notificationPreferences = {
  email: {
    taskCompletion: true,
    investmentUpdates: true,
    withdrawalProcessed: true,
    newTasks: false,
    securityAlerts: true,
    achievements: false,
  },
  push: {
    taskCompletion: true,
    investmentUpdates: false,
    withdrawalProcessed: true,
    newTasks: true,
    securityAlerts: true,
    achievements: true,
  },
  sms: {
    taskCompletion: false,
    investmentUpdates: false,
    withdrawalProcessed: true,
    newTasks: false,
    securityAlerts: true,
    achievements: false,
  },
}

export default function NotificationsPage() {
  const [selectedTab, setSelectedTab] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [preferences, setPreferences] = useState(notificationPreferences)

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

  const unreadCount = notifications.filter((n) => !n.read).length
  const todayCount = notifications.filter(
    (n) => new Date(n.timestamp).toDateString() === new Date().toDateString(),
  ).length

  const filteredNotifications = notifications.filter((notification) => {
    if (selectedTab === "unread" && notification.read) return false
    if (selectedTab === "read" && !notification.read) return false
    if (filterType !== "all" && notification.category !== filterType) return false
    return true
  })

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "task_completion":
        return "✅"
      case "investment_update":
        return "📈"
      case "withdrawal_processed":
        return "💰"
      case "new_task":
        return "🎯"
      case "security_alert":
        return "🔒"
      case "achievement":
        return "🏆"
      default:
        return "📢"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const markAsRead = (id: string) => {
    // Mark notification as read logic
    console.log("Marking notification as read:", id)
  }

  const markAllAsRead = () => {
    // Mark all notifications as read logic
    console.log("Marking all notifications as read")
  }

  const deleteNotification = (id: string) => {
    // Delete notification logic
    console.log("Deleting notification:", id)
  }

  const updatePreference = (channel: string, type: string, value: boolean) => {
    setPreferences((prev) => ({
      ...prev,
      [channel]: {
        ...prev[channel as keyof typeof prev],
        [type]: value,
      },
    }))
  }

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with your investment activity</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
          <Button variant="outline">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div className="grid gap-4 md:grid-cols-3" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayCount}</div>
            <p className="text-xs text-muted-foreground">Received today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notifications.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters */}
      <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="rewards">Rewards</SelectItem>
            <SelectItem value="investments">Investments</SelectItem>
            <SelectItem value="transactions">Transactions</SelectItem>
            <SelectItem value="tasks">Tasks</SelectItem>
            <SelectItem value="security">Security</SelectItem>
            <SelectItem value="achievements">Achievements</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          More Filters
        </Button>
      </motion.div>

      {/* Notifications Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
            <TabsTrigger value="read">Read ({notifications.length - unreadCount})</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab === "settings" ? "settings" : "notifications"} className="space-y-4">
            {selectedTab !== "settings" ? (
              <Card>
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>
                    {filteredNotifications.length} notification{filteredNotifications.length !== 1 ? "s" : ""} found
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`flex items-start gap-4 p-4 border rounded-lg transition-colors ${
                          !notification.read ? "bg-muted/50" : ""
                        }`}
                      >
                        <div className="text-2xl">{getNotificationIcon(notification.type)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{notification.title}</h4>
                            {!notification.read && <div className="w-2 h-2 bg-primary rounded-full" />}
                            <Badge variant={getPriorityColor(notification.priority) as any} className="text-xs">
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(notification.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {!notification.read && (
                              <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                <Check className="mr-2 h-4 w-4" />
                                Mark as Read
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => deleteNotification(notification.id)}>
                              <X className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))}

                    {filteredNotifications.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No notifications found</p>
                        <p className="text-sm">Try adjusting your filters</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 lg:grid-cols-3">
                {/* Email Notifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Email Notifications</CardTitle>
                    <CardDescription>Receive updates via email</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(preferences.email).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <Label htmlFor={`email-${key}`} className="text-sm">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                        </Label>
                        <Switch
                          id={`email-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => updatePreference("email", key, checked)}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Push Notifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Push Notifications</CardTitle>
                    <CardDescription>Receive browser notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(preferences.push).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <Label htmlFor={`push-${key}`} className="text-sm">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                        </Label>
                        <Switch
                          id={`push-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => updatePreference("push", key, checked)}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* SMS Notifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>SMS Notifications</CardTitle>
                    <CardDescription>Receive text messages</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Object.entries(preferences.sms).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <Label htmlFor={`sms-${key}`} className="text-sm">
                          {key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}
                        </Label>
                        <Switch
                          id={`sms-${key}`}
                          checked={value}
                          onCheckedChange={(checked) => updatePreference("sms", key, checked)}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
