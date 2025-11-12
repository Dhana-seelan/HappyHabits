"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Shield, Users, BookOpen, BarChart3, Plus, Edit, Trash2, Save, Eye, TrendingUp } from "lucide-react"
import { Navigation } from "@/components/layout/navigation"

export default function AdminPage() {
  const [isAddingItem, setIsAddingItem] = useState(false)
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    type: "course",
    category: "",
    duration: "",
    difficulty: "Beginner",
    price: 0,
  })

  const libraryItems = [
    {
      id: "1",
      title: "Mindfulness for Beginners",
      type: "course",
      category: "Mental Health",
      difficulty: "Beginner",
      price: 0,
      enrolled: 1234,
      rating: 4.8,
    },
    {
      id: "2",
      title: "The Anxiety Workbook",
      type: "book",
      category: "Mental Health",
      difficulty: "Intermediate",
      price: 25,
      enrolled: 856,
      rating: 4.6,
    },
    {
      id: "3",
      title: "5-Minute Meditation",
      type: "video",
      category: "Mindfulness",
      difficulty: "Beginner",
      price: 0,
      enrolled: 2341,
      rating: 4.9,
    },
  ]

  const userStats = {
    totalUsers: 15847,
    activeUsers: 8923,
    newUsersThisWeek: 234,
    averageMoodScore: 6.8,
    totalTasksCompleted: 45672,
    communityPosts: 1234,
  }

  const taskCategories = [
    { id: "1", name: "Mindfulness", taskCount: 12, color: "purple" },
    { id: "2", name: "Physical", taskCount: 8, color: "green" },
    { id: "3", name: "Social", taskCount: 6, color: "blue" },
    { id: "4", name: "Learning", taskCount: 10, color: "orange" },
    { id: "5", name: "Creative", taskCount: 7, color: "pink" },
  ]

  const handleAddItem = () => {
    console.log("Adding new library item:", newItem)
    setIsAddingItem(false)
    setNewItem({
      title: "",
      description: "",
      type: "course",
      category: "",
      duration: "",
      difficulty: "Beginner",
      price: 0,
    })
  }

  const handleDeleteItem = (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      console.log("Deleting item:", id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      <div className="lg:ml-64 container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-8 w-8 text-red-500" />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300">Manage users, content, and platform settings</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Users</span>
            </TabsTrigger>
            <TabsTrigger value="library" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Library</span>
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Tasks</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Total Users</p>
                      <p className="text-3xl font-bold text-blue-800 dark:text-blue-200">
                        {userStats.totalUsers.toLocaleString()}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-700 dark:text-green-300">Active Users</p>
                      <p className="text-3xl font-bold text-green-800 dark:text-green-200">
                        {userStats.activeUsers.toLocaleString()}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-purple-700 dark:text-purple-300">New This Week</p>
                      <p className="text-3xl font-bold text-purple-800 dark:text-purple-200">
                        {userStats.newUsersThisWeek}
                      </p>
                    </div>
                    <Plus className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-yellow-100 to-orange-200 dark:from-yellow-900/30 dark:to-orange-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Avg Mood Score</p>
                      <p className="text-3xl font-bold text-orange-800 dark:text-orange-200">
                        {userStats.averageMoodScore}/10
                      </p>
                    </div>
                    <div className="text-2xl">😊</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-pink-100 to-rose-200 dark:from-pink-900/30 dark:to-rose-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-rose-700 dark:text-rose-300">Tasks Completed</p>
                      <p className="text-3xl font-bold text-rose-800 dark:text-rose-200">
                        {userStats.totalTasksCompleted.toLocaleString()}
                      </p>
                    </div>
                    <Shield className="h-8 w-8 text-rose-600 dark:text-rose-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-100 to-indigo-200 dark:from-indigo-900/30 dark:to-indigo-800/30 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">Community Posts</p>
                      <p className="text-3xl font-bold text-indigo-800 dark:text-indigo-200">
                        {userStats.communityPosts.toLocaleString()}
                      </p>
                    </div>
                    <Users className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View and manage user accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Input
                      placeholder="Search users..."
                      className="flex-1 rounded-xl border-gray-200 dark:border-gray-700"
                    />
                    <Button className="rounded-xl">Search</Button>
                  </div>
                  <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                    <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p>User management interface would be implemented here</p>
                    <p className="text-sm">Features: View profiles, manage accounts, send notifications</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="library" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Library Management</CardTitle>
                    <CardDescription>Add, edit, and remove library content</CardDescription>
                  </div>
                  <Dialog open={isAddingItem} onOpenChange={setIsAddingItem}>
                    <DialogTrigger asChild>
                      <Button className="rounded-xl">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add Library Item</DialogTitle>
                        <DialogDescription>Create a new course, book, video, or podcast</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="title">Title</Label>
                          <Input
                            id="title"
                            value={newItem.title}
                            onChange={(e) => setNewItem((prev) => ({ ...prev, title: e.target.value }))}
                            className="rounded-xl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={newItem.description}
                            onChange={(e) => setNewItem((prev) => ({ ...prev, description: e.target.value }))}
                            className="rounded-xl"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="type">Type</Label>
                            <select
                              id="type"
                              value={newItem.type}
                              onChange={(e) => setNewItem((prev) => ({ ...prev, type: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
                            >
                              <option value="course">Course</option>
                              <option value="book">Book</option>
                              <option value="video">Video</option>
                              <option value="podcast">Podcast</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <Input
                              id="category"
                              value={newItem.category}
                              onChange={(e) => setNewItem((prev) => ({ ...prev, category: e.target.value }))}
                              className="rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="difficulty">Difficulty</Label>
                            <select
                              id="difficulty"
                              value={newItem.difficulty}
                              onChange={(e) => setNewItem((prev) => ({ ...prev, difficulty: e.target.value }))}
                              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800"
                            >
                              <option value="Beginner">Beginner</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Advanced">Advanced</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="price">Price (coins)</Label>
                            <Input
                              id="price"
                              type="number"
                              value={newItem.price}
                              onChange={(e) =>
                                setNewItem((prev) => ({ ...prev, price: Number.parseInt(e.target.value) }))
                              }
                              className="rounded-xl"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setIsAddingItem(false)} className="rounded-xl">
                            Cancel
                          </Button>
                          <Button onClick={handleAddItem} className="rounded-xl">
                            <Save className="h-4 w-4 mr-2" />
                            Add Item
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {libraryItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-800 dark:text-white">{item.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {item.type}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {item.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <span>{item.enrolled} enrolled</span>
                          <span>★ {item.rating}</span>
                          <span>{item.price > 0 ? `${item.price} coins` : "Free"}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteItem(item.id)}
                          className="rounded-xl text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Task Categories</CardTitle>
                <CardDescription>Manage task categories and their associated tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {taskCategories.map((category) => (
                    <Card key={category.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-800 dark:text-white">{category.name}</h3>
                          <Badge
                            className={`bg-${category.color}-100 text-${category.color}-700 hover:bg-${category.color}-100`}
                          >
                            {category.taskCount} tasks
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm" className="rounded-xl flex-1 bg-transparent">
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
