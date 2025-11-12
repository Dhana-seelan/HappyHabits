"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BookOpen,
  Play,
  Clock,
  Star,
  Search,
  Headphones,
  FileText,
  Video,
  Lock,
  CheckCircle,
  Filter,
} from "lucide-react"
import { Navigation } from "@/components/layout/navigation"

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")

  const courses = [
    {
      id: "1",
      title: "Mindfulness for Beginners",
      description: "Learn the basics of mindfulness meditation and daily practice",
      duration: "2 hours",
      lessons: 8,
      difficulty: "Beginner",
      category: "Mental Health",
      rating: 4.8,
      enrolled: 1234,
      price: 0,
      image: "/placeholder.svg?height=200&width=300",
      completed: false,
    },
    {
      id: "2",
      title: "Cognitive Behavioral Therapy Basics",
      description: "Understanding and applying CBT techniques for better mental health",
      duration: "3 hours",
      lessons: 12,
      difficulty: "Intermediate",
      category: "Mental Health",
      rating: 4.9,
      enrolled: 856,
      price: 50,
      image: "/placeholder.svg?height=200&width=300",
      completed: false,
    },
    {
      id: "3",
      title: "Stress Management Techniques",
      description: "Practical strategies for managing stress in daily life",
      duration: "1.5 hours",
      lessons: 6,
      difficulty: "Beginner",
      category: "Wellness",
      rating: 4.7,
      enrolled: 2341,
      price: 0,
      image: "/placeholder.svg?height=200&width=300",
      completed: true,
    },
    {
      id: "4",
      title: "Building Resilience",
      description: "Develop mental strength and bounce back from challenges",
      duration: "2.5 hours",
      lessons: 10,
      difficulty: "Intermediate",
      category: "Personal Growth",
      rating: 4.6,
      enrolled: 987,
      price: 30,
      image: "/placeholder.svg?height=200&width=300",
      completed: false,
    },
  ]

  const books = [
    {
      id: "1",
      title: "The Anxiety and Worry Workbook",
      author: "Dr. David A. Clark",
      pages: 320,
      category: "Mental Health",
      rating: 4.5,
      image: "/placeholder.svg?height=150&width=100",
      price: 0,
    },
    {
      id: "2",
      title: "Mindful Self-Compassion",
      author: "Kristin Neff",
      pages: 256,
      category: "Mindfulness",
      rating: 4.8,
      image: "/placeholder.svg?height=150&width=100",
      price: 25,
    },
    {
      id: "3",
      title: "The Happiness Trap",
      author: "Russ Harris",
      pages: 240,
      category: "Psychology",
      rating: 4.6,
      image: "/placeholder.svg?height=150&width=100",
      price: 20,
    },
  ]

  const videos = [
    {
      id: "1",
      title: "5-Minute Morning Meditation",
      duration: "5:23",
      views: "12K",
      category: "Meditation",
      thumbnail: "/placeholder.svg?height=120&width=200",
      price: 0,
    },
    {
      id: "2",
      title: "Breathing Exercises for Anxiety",
      duration: "8:45",
      views: "25K",
      category: "Wellness",
      thumbnail: "/placeholder.svg?height=120&width=200",
      price: 0,
    },
    {
      id: "3",
      title: "Progressive Muscle Relaxation",
      duration: "12:30",
      views: "18K",
      category: "Relaxation",
      thumbnail: "/placeholder.svg?height=120&width=200",
      price: 10,
    },
  ]

  const podcasts = [
    {
      id: "1",
      title: "The Mental Health Podcast",
      description: "Weekly discussions on mental health topics",
      episodes: 156,
      category: "Mental Health",
      rating: 4.8,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "2",
      title: "Mindful Living",
      description: "Practical mindfulness for everyday life",
      episodes: 89,
      category: "Wellness",
      rating: 4.7,
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      id: "3",
      title: "The Happiness Lab",
      description: "Science-backed strategies for well-being",
      episodes: 234,
      category: "Psychology",
      rating: 4.9,
      image: "/placeholder.svg?height=100&width=100",
    },
  ]

  const categories = ["All", "Mental Health", "Wellness", "Mindfulness", "Psychology", "Personal Growth"]

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      <div className="lg:ml-64 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Content Library</h1>
          <p className="text-gray-600 dark:text-gray-300">Expand your knowledge and develop new skills</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search courses, books, videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:border-blue-400 focus:ring-blue-400"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Tabs defaultValue="courses" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger value="courses" className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </TabsTrigger>
            <TabsTrigger value="books" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Books</span>
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex items-center space-x-2">
              <Video className="h-4 w-4" />
              <span>Videos</span>
            </TabsTrigger>
            <TabsTrigger value="podcasts" className="flex items-center space-x-2">
              <Headphones className="h-4 w-4" />
              <span>Podcasts</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <Card
                  key={course.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  <div className="relative">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {course.completed && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                    )}
                    {course.price > 0 ? (
                      <div className="absolute top-2 left-2 bg-purple-500 text-white px-2 py-1 rounded text-sm">
                        {course.price} coins
                      </div>
                    ) : (
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm">
                        Free
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2 text-gray-800 dark:text-white">{course.title}</CardTitle>
                    <CardDescription className="line-clamp-2 text-gray-600 dark:text-gray-300">
                      {course.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{course.lessons} lessons</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{course.rating}</span>
                        <span className="text-sm text-gray-500">({course.enrolled})</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {course.difficulty}
                      </Badge>
                    </div>
                    <Button className="w-full rounded-xl">
                      {course.price > 0 ? (
                        <>
                          <Lock className="h-4 w-4 mr-2" />
                          Unlock Course
                        </>
                      ) : course.completed ? (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Continue
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Start Course
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="books">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {books.map((book) => (
                <Card
                  key={book.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  <div className="relative">
                    <img
                      src={book.image || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                    {book.price > 0 ? (
                      <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-sm">
                        {book.price} coins
                      </div>
                    ) : (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm">
                        Free
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-1 line-clamp-2">{book.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">By {book.author}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{book.pages} pages</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{book.rating}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs mb-3">
                      {book.category}
                    </Badge>
                    <Button size="sm" className="w-full rounded-xl">
                      {book.price > 0 ? (
                        <>
                          <Lock className="h-4 w-4 mr-2" />
                          Unlock
                        </>
                      ) : (
                        <>
                          <FileText className="h-4 w-4 mr-2" />
                          Read
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video) => (
                <Card
                  key={video.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  <div className="relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-black/50 rounded-full p-3">
                        <Play className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                    {video.price > 0 && (
                      <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-1 rounded text-sm">
                        {video.price} coins
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">{video.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <span>{video.views} views</span>
                      <Badge variant="outline" className="text-xs">
                        {video.category}
                      </Badge>
                    </div>
                    <Button size="sm" className="w-full rounded-xl">
                      {video.price > 0 ? (
                        <>
                          <Lock className="h-4 w-4 mr-2" />
                          Unlock
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Watch
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="podcasts">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {podcasts.map((podcast) => (
                <Card
                  key={podcast.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={podcast.image || "/placeholder.svg"}
                        alt={podcast.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">{podcast.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{podcast.description}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <span>{podcast.episodes} episodes</span>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span>{podcast.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <Badge variant="outline" className="text-xs">
                            {podcast.category}
                          </Badge>
                          <Button size="sm" className="rounded-xl">
                            <Headphones className="h-4 w-4 mr-2" />
                            Listen
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
