"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BookOpen, Play, CheckCircle, Clock, Star, Award, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock education data
const courses = [
  {
    id: "1",
    title: "Investment Fundamentals",
    description: "Learn the basics of investing, risk management, and portfolio building",
    duration: "2 hours",
    difficulty: "Beginner",
    progress: 100,
    completed: true,
    rating: 4.8,
    students: 1250,
    modules: 8,
    reward: 50,
    thumbnail: "/placeholder.svg?height=200&width=300",
  },
  {
    id: "2",
    title: "Cryptocurrency Basics",
    description: "Understanding digital currencies, blockchain technology, and crypto investing",
    duration: "1.5 hours",
    difficulty: "Beginner",
    progress: 75,
    completed: false,
    rating: 4.6,
    students: 890,
    modules: 6,
    reward: 75,
    thumbnail: "/placeholder.svg?height=200&width=300",
  },
  {
    id: "3",
    title: "Advanced Portfolio Management",
    description: "Advanced strategies for portfolio optimization and risk management",
    duration: "3 hours",
    difficulty: "Advanced",
    progress: 0,
    completed: false,
    rating: 4.9,
    students: 450,
    modules: 12,
    reward: 150,
    thumbnail: "/placeholder.svg?height=200&width=300",
  },
  {
    id: "4",
    title: "ESG Investing",
    description: "Environmental, Social, and Governance investing principles",
    duration: "2.5 hours",
    difficulty: "Intermediate",
    progress: 30,
    completed: false,
    rating: 4.7,
    students: 680,
    modules: 10,
    reward: 100,
    thumbnail: "/placeholder.svg?height=200&width=300",
  },
]

const articles = [
  {
    id: "1",
    title: "Market Volatility: What Every Investor Should Know",
    excerpt: "Understanding market fluctuations and how to navigate uncertain times",
    readTime: "5 min read",
    category: "Market Analysis",
    publishDate: "2024-01-15",
    featured: true,
  },
  {
    id: "2",
    title: "The Power of Compound Interest",
    excerpt: "How compound interest can dramatically grow your wealth over time",
    readTime: "3 min read",
    category: "Investment Basics",
    publishDate: "2024-01-12",
    featured: false,
  },
  {
    id: "3",
    title: "Diversification Strategies for 2024",
    excerpt: "Building a resilient portfolio across different asset classes",
    readTime: "7 min read",
    category: "Portfolio Management",
    publishDate: "2024-01-10",
    featured: true,
  },
]

const achievements = [
  {
    id: "1",
    title: "First Course Completed",
    description: "Completed your first educational course",
    icon: "🎓",
    earned: true,
    earnedDate: "2024-01-10",
  },
  {
    id: "2",
    title: "Knowledge Seeker",
    description: "Completed 5 educational modules",
    icon: "📚",
    earned: true,
    earnedDate: "2024-01-12",
  },
  {
    id: "3",
    title: "Investment Scholar",
    description: "Completed 3 courses",
    icon: "🏆",
    earned: false,
    progress: 33,
  },
]

export default function EducationPage() {
  const [selectedTab, setSelectedTab] = useState("courses")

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

  const completedCourses = courses.filter((c) => c.completed).length
  const totalRewardsEarned = courses.filter((c) => c.completed).reduce((sum, c) => sum + c.reward, 0)
  const averageProgress = courses.reduce((sum, c) => sum + c.progress, 0) / courses.length

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner":
        return "outline"
      case "intermediate":
        return "secondary"
      case "advanced":
        return "destructive"
      default:
        return "outline"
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
          <h1 className="text-3xl font-bold tracking-tight">Education</h1>
          <p className="text-muted-foreground">Expand your investment knowledge and earn rewards</p>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div className="grid gap-4 md:grid-cols-4" variants={itemVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCourses}</div>
            <p className="text-xs text-muted-foreground">Out of {courses.length} available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageProgress.toFixed(0)}%</div>
            <p className="text-xs text-muted-foreground">Average completion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rewards Earned</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">${totalRewardsEarned}</div>
            <p className="text-xs text-muted-foreground">From education</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{achievements.filter((a) => a.earned).length}</div>
            <p className="text-xs text-muted-foreground">Unlocked</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Education Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-md transition-shadow">
                  <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                    <Play className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <CardDescription className="mt-1">{course.description}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant={getDifficultyColor(course.difficulty) as any} className="text-xs">
                        {course.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {course.modules} modules
                      </Badge>
                      <Badge variant="outline" className="text-xs text-green-500">
                        +${course.reward}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {course.rating}
                        </span>
                      </div>
                      <span className="text-muted-foreground">{course.students} students</span>
                    </div>

                    {course.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    <Button className="w-full" variant={course.completed ? "outline" : "default"}>
                      {course.completed ? (
                        <>
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Completed
                        </>
                      ) : course.progress > 0 ? (
                        "Continue Learning"
                      ) : (
                        "Start Course"
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="articles" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              {articles.map((article) => (
                <Card
                  key={article.id}
                  className={`hover:shadow-md transition-shadow ${article.featured ? "border-primary" : ""}`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{article.title}</CardTitle>
                        <CardDescription className="mt-1">{article.excerpt}</CardDescription>
                      </div>
                      {article.featured && <Badge>Featured</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>{article.readTime}</span>
                        <span>{article.category}</span>
                      </div>
                      <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                    </div>
                    <Button className="w-full mt-4" variant="outline">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Read Article
                    </Button>
                  </CardContent>
                </Card>
              ))}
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
                  <CardContent>
                    {achievement.earned ? (
                      <div className="flex items-center justify-between">
                        <Badge variant="default" className="bg-green-500">
                          <CheckCircle className="w-3 h-3 mr-1" />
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

          <TabsContent value="progress" className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Learning Statistics</CardTitle>
                  <CardDescription>Your educational journey overview</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Courses Completed</span>
                      <span className="text-sm font-medium">
                        {completedCourses}/{courses.length}
                      </span>
                    </div>
                    <Progress value={(completedCourses / courses.length) * 100} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Overall Progress</span>
                      <span className="text-sm font-medium">{averageProgress.toFixed(0)}%</span>
                    </div>
                    <Progress value={averageProgress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">${totalRewardsEarned}</div>
                      <p className="text-xs text-muted-foreground">Rewards Earned</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">{achievements.filter((a) => a.earned).length}</div>
                      <p className="text-xs text-muted-foreground">Achievements</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommended Next Steps</CardTitle>
                  <CardDescription>Continue your learning journey</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {courses
                    .filter((c) => !c.completed)
                    .slice(0, 3)
                    .map((course) => (
                      <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{course.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {course.difficulty} • {course.duration}
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          Start
                        </Button>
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
