"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Target, Clock, DollarSign, CheckCircle, Star, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock tasks data
const availableTasks = [
  {
    id: "1",
    title: "Complete Investment Survey",
    description: "Answer questions about your investment preferences and risk tolerance",
    reward: 50,
    difficulty: "Easy",
    timeEstimate: "5 minutes",
    category: "Survey",
    deadline: "2024-01-20",
    progress: 0,
    status: "available",
  },
  {
    id: "2",
    title: "Refer a Friend",
    description: "Invite a friend to join Tex and earn rewards when they make their first investment",
    reward: 100,
    difficulty: "Medium",
    timeEstimate: "10 minutes",
    category: "Referral",
    deadline: "2024-01-25",
    progress: 0,
    status: "available",
  },
  {
    id: "3",
    title: "Portfolio Diversification Challenge",
    description: "Invest in at least 3 different asset categories to diversify your portfolio",
    reward: 200,
    difficulty: "Hard",
    timeEstimate: "30 minutes",
    category: "Investment",
    deadline: "2024-01-30",
    progress: 0,
    status: "available",
  },
  {
    id: "4",
    title: "Educational Module: Crypto Basics",
    description: "Complete the cryptocurrency fundamentals course",
    reward: 75,
    difficulty: "Easy",
    timeEstimate: "15 minutes",
    category: "Education",
    deadline: "2024-01-18",
    progress: 0,
    status: "available",
  },
  {
    id: "5",
    title: "Weekly Investment Goal",
    description: "Invest at least $500 this week to maintain your investment momentum",
    reward: 150,
    difficulty: "Medium",
    timeEstimate: "5 minutes",
    category: "Investment",
    deadline: "2024-01-21",
    progress: 0,
    status: "available",
  },
]

const activeTasks = [
  {
    id: "6",
    title: "Market Research Task",
    description: "Research and analyze 5 different investment opportunities",
    reward: 125,
    difficulty: "Medium",
    timeEstimate: "45 minutes",
    category: "Research",
    deadline: "2024-01-22",
    progress: 75,
    status: "in_progress",
    startedAt: "2024-01-15",
  },
  {
    id: "7",
    title: "Risk Assessment Quiz",
    description: "Complete the comprehensive risk assessment questionnaire",
    reward: 60,
    difficulty: "Easy",
    timeEstimate: "10 minutes",
    category: "Assessment",
    deadline: "2024-01-19",
    progress: 40,
    status: "in_progress",
    startedAt: "2024-01-16",
  },
]

const completedTasks = [
  {
    id: "8",
    title: "Account Verification",
    description: "Verify your identity and bank account information",
    reward: 25,
    difficulty: "Easy",
    timeEstimate: "10 minutes",
    category: "Setup",
    completedAt: "2024-01-10",
    status: "completed",
  },
  {
    id: "9",
    title: "First Investment",
    description: "Make your first investment of at least $100",
    reward: 50,
    difficulty: "Easy",
    timeEstimate: "5 minutes",
    category: "Investment",
    completedAt: "2024-01-12",
    status: "completed",
  },
]

export default function TasksPage() {
  const [selectedTab, setSelectedTab] = useState("available")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")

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

  const totalEarned = completedTasks.reduce((sum, task) => sum + task.reward, 0)
  const potentialEarnings = [...availableTasks, ...activeTasks].reduce((sum, task) => sum + task.reward, 0)

  const filteredTasks = availableTasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || task.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesDifficulty =
      selectedDifficulty === "all" || task.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "outline"
      case "medium":
        return "secondary"
      case "hard":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "survey":
        return <Target className="h-4 w-4" />
      case "referral":
        return <Star className="h-4 w-4" />
      case "investment":
        return <DollarSign className="h-4 w-4" />
      case "education":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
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
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">Complete tasks to earn rewards and boost your portfolio</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div className="grid gap-4 md:grid-cols-3" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">${totalEarned}</div>
            <p className="text-xs text-muted-foreground">From completed tasks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Potential Earnings</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${potentialEarnings}</div>
            <p className="text-xs text-muted-foreground">Available to earn</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTasks.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tasks Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="available">Available ({availableTasks.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeTasks.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedTasks.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-4">
            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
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
                  <SelectItem value="survey">Survey</SelectItem>
                  <SelectItem value="referral">Referral</SelectItem>
                  <SelectItem value="investment">Investment</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Available Tasks */}
            <div className="grid gap-4 md:grid-cols-2">
              {filteredTasks.map((task) => (
                <Card key={task.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(task.category)}
                        <div>
                          <CardTitle className="text-lg">{task.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {task.category}
                            </Badge>
                            <Badge variant={getDifficultyColor(task.difficulty) as any} className="text-xs">
                              {task.difficulty}
                            </Badge>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-500">${task.reward}</div>
                        <div className="text-xs text-muted-foreground flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {task.timeEstimate}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{task.description}</p>

                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
                    </div>

                    <Button className="w-full">Start Task</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {activeTasks.map((task) => (
                <Card key={task.id} className="border-primary/20">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(task.category)}
                        <div>
                          <CardTitle className="text-lg">{task.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {task.category}
                            </Badge>
                            <Badge variant={getDifficultyColor(task.difficulty) as any} className="text-xs">
                              {task.difficulty}
                            </Badge>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-500">${task.reward}</div>
                        <div className="text-xs text-muted-foreground">
                          Started: {new Date(task.startedAt!).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{task.description}</p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{task.progress}% complete</span>
                      </div>
                      <Progress value={task.progress} className="h-2" />
                    </div>

                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
                    </div>

                    <Button className="w-full">Continue Task</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {completedTasks.map((task) => (
                <Card key={task.id} className="bg-muted/20">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <div>
                          <CardTitle className="text-lg">{task.title}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {task.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs text-green-500">
                              Completed
                            </Badge>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-green-500">+${task.reward}</div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(task.completedAt!).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
