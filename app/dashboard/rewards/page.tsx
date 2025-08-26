"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Gift, Star, Trophy, Target, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock rewards data
const rewardHistory = [
  {
    id: "1",
    type: "task_completion",
    title: "Market Research Task",
    amount: 125,
    date: "2024-01-15",
    status: "credited",
  },
  {
    id: "2",
    type: "milestone",
    title: "First $1000 Invested",
    amount: 50,
    date: "2024-01-12",
    status: "credited",
  },
  {
    id: "3",
    type: "referral",
    title: "Friend Referral Bonus",
    amount: 100,
    date: "2024-01-10",
    status: "credited",
  },
  {
    id: "4",
    type: "task_completion",
    title: "Account Verification",
    amount: 25,
    date: "2024-01-08",
    status: "credited",
  },
]

const achievements = [
  {
    id: "1",
    title: "First Investor",
    description: "Made your first investment",
    icon: "🎯",
    earned: true,
    reward: 50,
    earnedDate: "2024-01-12",
  },
  {
    id: "2",
    title: "Task Master",
    description: "Completed 10 tasks",
    icon: "✅",
    earned: true,
    reward: 100,
    earnedDate: "2024-01-14",
  },
  {
    id: "3",
    title: "Diversified Portfolio",
    description: "Invest in 5 different categories",
    icon: "📊",
    earned: false,
    reward: 200,
    progress: 60,
  },
  {
    id: "4",
    title: "High Roller",
    description: "Invest $10,000 total",
    icon: "💎",
    earned: false,
    reward: 500,
    progress: 25,
  },
  {
    id: "5",
    title: "Referral Champion",
    description: "Refer 5 friends",
    icon: "👥",
    earned: false,
    reward: 250,
    progress: 20,
  },
  {
    id: "6",
    title: "Consistent Investor",
    description: "Invest for 30 consecutive days",
    icon: "📅",
    earned: false,
    reward: 300,
    progress: 45,
  },
]

const loyaltyProgram = {
  currentTier: "Silver",
  points: 1250,
  nextTier: "Gold",
  pointsToNext: 750,
  benefits: {
    Bronze: ["Basic task rewards", "Standard support"],
    Silver: ["1.2x task rewards", "Priority support", "Monthly bonus"],
    Gold: ["1.5x task rewards", "Premium support", "Weekly bonus", "Exclusive tasks"],
    Platinum: ["2x task rewards", "VIP support", "Daily bonus", "Exclusive investments", "Personal advisor"],
  },
}

export default function RewardsPage() {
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

  const totalEarned = rewardHistory.reduce((sum, reward) => sum + reward.amount, 0)
  const earnedAchievements = achievements.filter((a) => a.earned).length
  const totalAchievements = achievements.length

  return (
    <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        variants={itemVariants}
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Rewards</h1>
          <p className="text-muted-foreground">Track your earnings, achievements, and loyalty status</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div className="grid gap-4 md:grid-cols-4" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <Gift className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">${totalEarned}</div>
            <p className="text-xs text-muted-foreground">All time rewards</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {earnedAchievements}/{totalAchievements}
            </div>
            <p className="text-xs text-muted-foreground">Unlocked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Loyalty Tier</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loyaltyProgram.currentTier}</div>
            <p className="text-xs text-muted-foreground">{loyaltyProgram.points} points</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$275</div>
            <p className="text-xs text-muted-foreground">Rewards earned</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Rewards Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="loyalty">Loyalty</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              {/* Recent Rewards */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Rewards</CardTitle>
                  <CardDescription>Your latest earnings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {rewardHistory.slice(0, 4).map((reward) => (
                    <div key={reward.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{reward.title}</p>
                        <p className="text-sm text-muted-foreground">{new Date(reward.date).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-500">+${reward.amount}</p>
                        <Badge variant="outline" className="text-xs">
                          {reward.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Progress to Next Tier */}
              <Card>
                <CardHeader>
                  <CardTitle>Loyalty Progress</CardTitle>
                  <CardDescription>Progress to {loyaltyProgram.nextTier} tier</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Current: {loyaltyProgram.currentTier}</span>
                      <span>
                        {loyaltyProgram.points} / {loyaltyProgram.points + loyaltyProgram.pointsToNext} points
                      </span>
                    </div>
                    <Progress
                      value={(loyaltyProgram.points / (loyaltyProgram.points + loyaltyProgram.pointsToNext)) * 100}
                      className="h-3"
                    />
                    <p className="text-xs text-muted-foreground">
                      {loyaltyProgram.pointsToNext} points to {loyaltyProgram.nextTier}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Current Benefits:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {loyaltyProgram.benefits[loyaltyProgram.currentTier as keyof typeof loyaltyProgram.benefits].map(
                        (benefit, index) => (
                          <li key={index} className="flex items-center">
                            <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                            {benefit}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={achievement.earned ? "bg-green-50 border-green-200" : ""}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div>
                        <CardTitle className="text-lg">{achievement.title}</CardTitle>
                        <CardDescription>{achievement.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Reward:</span>
                      <span className="text-lg font-bold text-green-500">${achievement.reward}</span>
                    </div>

                    {achievement.earned ? (
                      <div className="flex items-center justify-between">
                        <Badge variant="default" className="bg-green-500">
                          <Trophy className="w-3 h-3 mr-1" />
                          Earned
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(achievement.earnedDate!).toLocaleDateString()}
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Reward History</CardTitle>
                <CardDescription>Complete history of all your rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rewardHistory.map((reward) => (
                    <div key={reward.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          {reward.type === "task_completion" && <Target className="h-5 w-5 text-green-600" />}
                          {reward.type === "milestone" && <Trophy className="h-5 w-5 text-green-600" />}
                          {reward.type === "referral" && <Star className="h-5 w-5 text-green-600" />}
                        </div>
                        <div>
                          <p className="font-medium">{reward.title}</p>
                          <p className="text-sm text-muted-foreground">{new Date(reward.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-green-500">+${reward.amount}</p>
                        <Badge variant="outline" className="text-xs">
                          {reward.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="loyalty" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Loyalty Tiers</CardTitle>
                  <CardDescription>Benefits for each loyalty tier</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(loyaltyProgram.benefits).map(([tier, benefits]) => (
                    <div
                      key={tier}
                      className={`p-4 rounded-lg border ${loyaltyProgram.currentTier === tier ? "bg-primary/5 border-primary" : ""}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{tier}</h4>
                        {loyaltyProgram.currentTier === tier && <Badge variant="default">Current</Badge>}
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center">
                            <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How to Earn Points</CardTitle>
                  <CardDescription>Ways to increase your loyalty tier</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Complete a task</span>
                      <span className="text-sm font-medium">10-50 points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Make an investment</span>
                      <span className="text-sm font-medium">25 points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Refer a friend</span>
                      <span className="text-sm font-medium">100 points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Monthly investment goal</span>
                      <span className="text-sm font-medium">200 points</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Complete education module</span>
                      <span className="text-sm font-medium">50 points</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
