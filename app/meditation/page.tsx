"use client"

import { useState, useRef, useEffect } from "react"
import { Navigation } from "@/components/layout/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  Clock,
  Brain,
  Heart,
  Leaf,
  Moon,
  Sun,
  Waves,
  Mountain,
} from "lucide-react"

export default function MeditationPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(600) // 10 minutes default
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [hasAudioError, setHasAudioError] = useState(false)
  const intervalRef = useRef(null)

  const meditationSessions = [
    {
      id: 1,
      title: "Morning Mindfulness",
      description: "Start your day with clarity and intention",
      duration: 10,
      category: "Mindfulness",
      difficulty: "Beginner",
      icon: Sun,
      color: "bg-yellow-500",
    },
    {
      id: 2,
      title: "Stress Relief",
      description: "Release tension and find inner peace",
      duration: 15,
      category: "Relaxation",
      difficulty: "Beginner",
      icon: Heart,
      color: "bg-red-500",
    },
    {
      id: 3,
      title: "Deep Focus",
      description: "Enhance concentration and mental clarity",
      duration: 20,
      category: "Focus",
      difficulty: "Intermediate",
      icon: Brain,
      color: "bg-purple-500",
    },
    {
      id: 4,
      title: "Sleep Preparation",
      description: "Wind down and prepare for restful sleep",
      duration: 25,
      category: "Sleep",
      difficulty: "Beginner",
      icon: Moon,
      color: "bg-indigo-500",
    },
    {
      id: 5,
      title: "Nature Sounds",
      description: "Connect with nature through guided imagery",
      duration: 30,
      category: "Nature",
      difficulty: "All Levels",
      icon: Leaf,
      color: "bg-green-500",
    },
    {
      id: 6,
      title: "Ocean Waves",
      description: "Relax with the soothing sounds of the ocean",
      duration: 45,
      category: "Ambient",
      difficulty: "All Levels",
      icon: Waves,
      color: "bg-blue-500",
    },
  ]

  const categories = ["All", "Mindfulness", "Relaxation", "Focus", "Sleep", "Nature", "Ambient"]
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredSessions = meditationSessions.filter(
    (session) => activeCategory === "All" || session.category === activeCategory,
  )

  const startSession = (session) => {
    setSelectedSession(session)
    setDuration(session.duration * 60) // Convert to seconds
    setCurrentTime(0)
    setIsPlaying(false)
    setHasAudioError(false)
  }

  const togglePlayPause = () => {
    if (!selectedSession) return

    if (isPlaying) {
      setIsPlaying(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    } else {
      setIsPlaying(true)
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false)
            clearInterval(intervalRef.current)
            return duration
          }
          return prev + 1
        })
      }, 1000)
    }
  }

  const stopSession = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Guided Meditation</h1>
          <p className="text-gray-600 dark:text-gray-300">Find peace and clarity through mindful meditation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Meditation Player */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="text-center">
                <CardTitle>{selectedSession ? selectedSession.title : "Select a Session"}</CardTitle>
                <CardDescription>
                  {selectedSession ? selectedSession.description : "Choose a meditation to begin"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedSession && (
                  <>
                    {/* Session Icon */}
                    <div className="flex justify-center">
                      <div
                        className={`w-20 h-20 rounded-full ${selectedSession.color} flex items-center justify-center`}
                      >
                        <selectedSession.icon className="h-10 w-10 text-white" />
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={stopSession}
                        disabled={!isPlaying && currentTime === 0}
                      >
                        <Square className="h-4 w-4" />
                      </Button>
                      <Button size="lg" onClick={togglePlayPause} className="w-16 h-16 rounded-full">
                        {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
                      </Button>
                      <Button variant="outline" size="sm" onClick={toggleMute}>
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </Button>
                    </div>

                    {/* Session Info */}
                    <div className="text-center space-y-2">
                      <div className="flex justify-center space-x-2">
                        <Badge>{selectedSession.category}</Badge>
                        <Badge className={getDifficultyColor(selectedSession.difficulty)}>
                          {selectedSession.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-center text-sm text-gray-600 dark:text-gray-400">
                        <Clock className="h-4 w-4 mr-1" />
                        {selectedSession.duration} minutes
                      </div>
                    </div>

                    {/* Audio Error Fallback */}
                    {hasAudioError && (
                      <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <p className="text-sm text-yellow-800 dark:text-yellow-300">
                          Audio not available. Use the timer for silent meditation.
                        </p>
                      </div>
                    )}
                  </>
                )}

                {!selectedSession && (
                  <div className="text-center py-8">
                    <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Select a meditation session from the library to begin your practice.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Session Library */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Meditation Library</CardTitle>
                <CardDescription>Choose from our collection of guided meditations</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Category Filter */}
                <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
                  <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
                    {categories.map((category) => (
                      <TabsTrigger key={category} value={category} className="text-xs">
                        {category}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>

                {/* Session Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredSessions.map((session) => (
                    <Card
                      key={session.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedSession?.id === session.id
                          ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                      onClick={() => startSession(session)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div
                            className={`w-12 h-12 rounded-lg ${session.color} flex items-center justify-center flex-shrink-0`}
                          >
                            <session.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 dark:text-white truncate">{session.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                              {session.description}
                            </p>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {session.category}
                                </Badge>
                                <Badge className={`text-xs ${getDifficultyColor(session.difficulty)}`}>
                                  {session.difficulty}
                                </Badge>
                              </div>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                <Clock className="h-3 w-3 mr-1" />
                                {session.duration}m
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredSessions.length === 0 && (
                  <div className="text-center py-12">
                    <Mountain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No sessions found</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Try selecting a different category to see more meditation sessions.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
