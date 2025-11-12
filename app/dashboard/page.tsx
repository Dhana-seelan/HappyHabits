"use client"

import { useState } from "react"
import { Navigation } from "@/components/layout/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  CheckSquare,
  Brain,
  Heart,
  BarChart3,
  Users,
  Flame,
  Trophy,
  Target,
  TrendingUp,
  Star,
  Plus,
} from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const [currentStreak, setCurrentStreak] = useState(7)
  const [weeklyGoal, setWeeklyGoal] = useState(75)
  const [completedTasks, setCompletedTasks] = useState(12)
  const [totalTasks, setTotalTasks] = useState(16)

  const todaysTasks = [
    { id: 1, title: "Morning meditation", completed: true, points: 50 },
    { id: 2, title: "Gratitude journal", completed: true, points: 30 },
    { id: 3, title: "Take a walk", completed: false, points: 40 },
    { id: 4, title: "Call a friend", completed: false, points: 60 },
  ]

  const quickActions = [
    { name: "Start Meditation", href: "/meditation", icon: Brain, color: "bg-purple-500" },
    { name: "Quick Relief", href: "/relief", icon: Heart, color: "bg-red-500" },
    { name: "Log Mood", href: "/mood", icon: BarChart3, color: "bg-blue-500" },
    { name: "View Tasks", href: "/tasks", icon: CheckSquare, color: "bg-green-500" },
  ]

  const achievements = [
    { name: "7-Day Streak", icon: Flame, earned: true },
    { name: "Meditation Master", icon: Brain, earned: true },
    { name: "Social Butterfly", icon: Users, earned: false },
    { name: "Mood Tracker", icon: BarChart3, earned: true },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome back, Alex! 👋</h1>
          <p className="text-gray-600 dark:text-gray-300">
            You're doing great! Keep up the momentum with your wellness journey.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">Current Streak</p>
                  <p className="text-3xl font-bold">{currentStreak} days</p>
                </div>
                <Flame className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Weekly Goal</p>
                  <p className="text-3xl font-bold">{weeklyGoal}%</p>
                </div>
                <Target className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Tasks Completed</p>
                  <p className="text-3xl font-bold">
                    {completedTasks}/{totalTasks}
                  </p>
                </div>
                <CheckSquare className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Happy Coins</p>
                  <p className="text-3xl font-bold">1,250</p>
                </div>
                <Trophy className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Tasks */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Today's Tasks</CardTitle>
                    <CardDescription>Complete your daily wellness activities</CardDescription>
                  </div>
                  <Button asChild size="sm">
                    <Link href="/tasks">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Task
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todaysTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        task.completed
                          ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                          : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            task.completed ? "bg-green-500 border-green-500" : "border-gray-300 dark:border-gray-600"
                          }`}
                        >
                          {task.completed && <CheckSquare className="h-3 w-3 text-white" />}
                        </div>
                        <span
                          className={`font-medium ${
                            task.completed
                              ? "text-green-800 dark:text-green-300 line-through"
                              : "text-gray-900 dark:text-white"
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>
                      <Badge variant={task.completed ? "default" : "secondary"}>+{task.points} coins</Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Daily Progress</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {completedTasks}/{totalTasks} completed
                    </span>
                  </div>
                  <Progress value={(completedTasks / totalTasks) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Achievements */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Jump into your wellness activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action) => (
                    <Button
                      key={action.name}
                      asChild
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
                    >
                      <Link href={action.href}>
                        <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center`}>
                          <action.icon className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-xs font-medium text-center">{action.name}</span>
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Your recent accomplishments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.name}
                      className={`flex items-center space-x-3 p-3 rounded-lg ${
                        achievement.earned
                          ? "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"
                          : "bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          achievement.earned
                            ? "bg-yellow-500 text-white"
                            : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        <achievement.icon className="h-4 w-4" />
                      </div>
                      <span
                        className={`font-medium ${
                          achievement.earned
                            ? "text-yellow-800 dark:text-yellow-300"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        {achievement.name}
                      </span>
                      {achievement.earned && <Star className="h-4 w-4 text-yellow-500 ml-auto" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mood Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Mood Trend</CardTitle>
                <CardDescription>Your mood over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <span className="text-lg font-semibold text-green-600 dark:text-green-400">Improving</span>
                </div>
                <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                  Your mood has been trending upward this week. Keep up the great work!
                </div>
                <Button asChild className="w-full mt-4 bg-transparent" variant="outline">
                  <Link href="/mood">View Details</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
