"use client"

import { useState } from "react"
import { Navigation } from "@/components/layout/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Wind,
  Zap,
  Waves,
  Sun,
  Flower,
  Shield,
  Phone,
  MessageCircle,
  AlertTriangle,
  Clock,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react"

export default function ReliefPage() {
  const [activeExercise, setActiveExercise] = useState(null)
  const [isExerciseActive, setIsExerciseActive] = useState(false)
  const [exerciseTimer, setExerciseTimer] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState("breathing")

  const breathingExercises = [
    {
      id: 1,
      title: "4-7-8 Breathing",
      description: "Inhale for 4, hold for 7, exhale for 8",
      duration: 240,
      difficulty: "Beginner",
      icon: Wind,
      color: "bg-blue-500",
      instructions: [
        "Sit comfortably with your back straight",
        "Place your tongue against the roof of your mouth",
        "Inhale through your nose for 4 counts",
        "Hold your breath for 7 counts",
        "Exhale through your mouth for 8 counts",
        "Repeat 3-4 times",
      ],
    },
    {
      id: 2,
      title: "Box Breathing",
      description: "Equal counts for inhale, hold, exhale, hold",
      duration: 300,
      difficulty: "Beginner",
      icon: Waves,
      color: "bg-teal-500",
      instructions: [
        "Sit in a comfortable position",
        "Inhale for 4 counts",
        "Hold for 4 counts",
        "Exhale for 4 counts",
        "Hold empty for 4 counts",
        "Repeat for 5 minutes",
      ],
    },
    {
      id: 3,
      title: "Belly Breathing",
      description: "Deep diaphragmatic breathing",
      duration: 360,
      difficulty: "Beginner",
      icon: Heart,
      color: "bg-pink-500",
      instructions: [
        "Lie down or sit comfortably",
        "Place one hand on chest, one on belly",
        "Breathe slowly through your nose",
        "Feel your belly rise more than your chest",
        "Exhale slowly through pursed lips",
        "Continue for 6 minutes",
      ],
    },
  ]

  const groundingExercises = [
    {
      id: 4,
      title: "5-4-3-2-1 Technique",
      description: "Ground yourself using your senses",
      duration: 180,
      difficulty: "Beginner",
      icon: Shield,
      color: "bg-green-500",
      instructions: [
        "Name 5 things you can see",
        "Name 4 things you can touch",
        "Name 3 things you can hear",
        "Name 2 things you can smell",
        "Name 1 thing you can taste",
        "Take deep breaths throughout",
      ],
    },
    {
      id: 5,
      title: "Progressive Muscle Relaxation",
      description: "Tense and release muscle groups",
      duration: 600,
      difficulty: "Intermediate",
      icon: Zap,
      color: "bg-purple-500",
      instructions: [
        "Start with your toes, tense for 5 seconds",
        "Release and notice the relaxation",
        "Move up to your calves, then thighs",
        "Continue through your whole body",
        "End with your face and scalp",
        "Rest in complete relaxation",
      ],
    },
  ]

  const quickTools = [
    {
      id: 6,
      title: "Positive Affirmations",
      description: "Boost your mood with positive thoughts",
      duration: 120,
      difficulty: "Beginner",
      icon: Sun,
      color: "bg-yellow-500",
      instructions: [
        "Find a quiet space",
        "Repeat: 'I am calm and in control'",
        "Say: 'This feeling will pass'",
        "Affirm: 'I am stronger than my anxiety'",
        "Believe: 'I deserve peace and happiness'",
        "Continue for 2 minutes",
      ],
    },
    {
      id: 7,
      title: "Visualization",
      description: "Imagine a peaceful, safe place",
      duration: 300,
      difficulty: "Beginner",
      icon: Flower,
      color: "bg-indigo-500",
      instructions: [
        "Close your eyes and breathe deeply",
        "Imagine your favorite peaceful place",
        "Notice the colors, sounds, and smells",
        "Feel the temperature and textures",
        "Stay in this place as long as needed",
        "Return when you feel calmer",
      ],
    },
  ]

  const emergencyContacts = [
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "24/7 crisis support via text",
      icon: MessageCircle,
    },
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "24/7 phone support",
      icon: Phone,
    },
    {
      name: "Emergency Services",
      number: "911",
      description: "For immediate emergencies",
      icon: AlertTriangle,
    },
  ]

  const getAllExercises = () => {
    switch (selectedCategory) {
      case "breathing":
        return breathingExercises
      case "grounding":
        return groundingExercises
      case "quick":
        return quickTools
      default:
        return [...breathingExercises, ...groundingExercises, ...quickTools]
    }
  }

  const startExercise = (exercise) => {
    setActiveExercise(exercise)
    setIsExerciseActive(true)
    setExerciseTimer(exercise.duration)
  }

  const stopExercise = () => {
    setIsExerciseActive(false)
    setActiveExercise(null)
    setExerciseTimer(0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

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
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Quick Relief Tools</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Immediate techniques to help you manage stress, anxiety, and overwhelming emotions
          </p>
        </div>

        {/* Emergency Banner */}
        <Card className="mb-8 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
              <h2 className="text-lg font-semibold text-red-800 dark:text-red-300">Need Immediate Help?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white dark:bg-gray-800 rounded-lg">
                  <contact.icon className="h-5 w-5 text-red-600 dark:text-red-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{contact.name}</p>
                    <p className="text-sm font-mono text-red-600 dark:text-red-400">{contact.number}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{contact.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Exercise Player */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader className="text-center">
                <CardTitle>{activeExercise ? activeExercise.title : "Select an Exercise"}</CardTitle>
                <CardDescription>
                  {activeExercise ? activeExercise.description : "Choose a relief technique to begin"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {activeExercise && (
                  <>
                    {/* Exercise Icon */}
                    <div className="flex justify-center">
                      <div
                        className={`w-20 h-20 rounded-full ${activeExercise.color} flex items-center justify-center`}
                      >
                        <activeExercise.icon className="h-10 w-10 text-white" />
                      </div>
                    </div>

                    {/* Timer */}
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        {formatTime(exerciseTimer)}
                      </div>
                      <Badge className={getDifficultyColor(activeExercise.difficulty)}>
                        {activeExercise.difficulty}
                      </Badge>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center space-x-4">
                      <Button variant="outline" size="sm" onClick={stopExercise}>
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                      <Button
                        size="lg"
                        onClick={() => setIsExerciseActive(!isExerciseActive)}
                        className="w-16 h-16 rounded-full"
                      >
                        {isExerciseActive ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
                      </Button>
                    </div>

                    {/* Instructions */}
                    <div className="space-y-2">
                      <h3 className="font-medium text-gray-900 dark:text-white">Instructions:</h3>
                      <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        {activeExercise.instructions.map((instruction, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <span className="text-blue-500 font-medium">{index + 1}.</span>
                            <span>{instruction}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {!activeExercise && (
                  <div className="text-center py-8">
                    <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Select a relief technique to begin your practice and find immediate calm.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Exercise Library */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Relief Techniques</CardTitle>
                <CardDescription>Choose from proven methods to manage stress and anxiety</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Category Tabs */}
                <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="breathing">Breathing</TabsTrigger>
                    <TabsTrigger value="grounding">Grounding</TabsTrigger>
                    <TabsTrigger value="quick">Quick Tools</TabsTrigger>
                  </TabsList>
                </Tabs>

                {/* Exercise Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {getAllExercises().map((exercise) => (
                    <Card
                      key={exercise.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        activeExercise?.id === exercise.id
                          ? "ring-2 ring-red-500 bg-red-50 dark:bg-red-900/20"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                      onClick={() => startExercise(exercise)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div
                            className={`w-12 h-12 rounded-lg ${exercise.color} flex items-center justify-center flex-shrink-0`}
                          >
                            <exercise.icon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 dark:text-white truncate">{exercise.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                              {exercise.description}
                            </p>
                            <div className="flex items-center justify-between mt-3">
                              <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                <Clock className="h-3 w-3 mr-1" />
                                {Math.ceil(exercise.duration / 60)}m
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {getAllExercises().length === 0 && (
                  <div className="text-center py-12">
                    <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No exercises found</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Try selecting a different category to see more relief techniques.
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
