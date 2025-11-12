"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Headphones, Wind, Heart, Brain } from "lucide-react"

export function WellnessTools() {
  const [breathingActive, setBreathingActive] = useState(false)
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [breathingProgress, setBreathingProgress] = useState(0)
  const [breathingCycle, setBreathingCycle] = useState(0)

  const breathingPatterns = [
    { name: "4-7-8 Breathing", inhale: 4, hold: 7, exhale: 8, description: "Great for anxiety and sleep" },
    { name: "Box Breathing", inhale: 4, hold: 4, exhale: 4, description: "Used by Navy SEALs for focus" },
    { name: "Simple Breathing", inhale: 4, hold: 0, exhale: 6, description: "Basic relaxation technique" },
  ]

  const [selectedPattern, setSelectedPattern] = useState(breathingPatterns[0])

  const meditations = [
    {
      title: "5-Minute Morning Meditation",
      duration: "5:00",
      description: "Start your day with mindful awareness",
      category: "Morning",
      difficulty: "Beginner",
    },
    {
      title: "Body Scan Relaxation",
      duration: "12:00",
      description: "Progressive muscle relaxation technique",
      category: "Relaxation",
      difficulty: "Beginner",
    },
    {
      title: "Anxiety Relief Meditation",
      duration: "8:00",
      description: "Calm your mind during stressful moments",
      category: "Anxiety",
      difficulty: "Intermediate",
    },
    {
      title: "Sleep Preparation",
      duration: "15:00",
      description: "Wind down for better sleep quality",
      category: "Sleep",
      difficulty: "Beginner",
    },
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (breathingActive) {
      const totalDuration = selectedPattern.inhale + selectedPattern.hold + selectedPattern.exhale
      let currentTime = 0

      interval = setInterval(() => {
        currentTime += 0.1

        if (currentTime <= selectedPattern.inhale) {
          setBreathingPhase("inhale")
          setBreathingProgress((currentTime / selectedPattern.inhale) * 100)
        } else if (currentTime <= selectedPattern.inhale + selectedPattern.hold) {
          setBreathingPhase("hold")
          setBreathingProgress(100)
        } else if (currentTime <= totalDuration) {
          setBreathingPhase("exhale")
          const exhaleProgress = (currentTime - selectedPattern.inhale - selectedPattern.hold) / selectedPattern.exhale
          setBreathingProgress(100 - exhaleProgress * 100)
        } else {
          currentTime = 0
          setBreathingCycle((prev) => prev + 1)
        }
      }, 100)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [breathingActive, selectedPattern])

  const startBreathing = () => {
    setBreathingActive(true)
    setBreathingCycle(0)
  }

  const stopBreathing = () => {
    setBreathingActive(false)
    setBreathingProgress(0)
    setBreathingPhase("inhale")
  }

  const getPhaseInstruction = () => {
    switch (breathingPhase) {
      case "inhale":
        return "Breathe In"
      case "hold":
        return "Hold"
      case "exhale":
        return "Breathe Out"
      default:
        return "Ready"
    }
  }

  return (
    <div className="space-y-6">
      {/* Breathing Exercise */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wind className="h-5 w-5 text-blue-500" />
            <span>Breathing Exercise</span>
          </CardTitle>
          <CardDescription>Guided breathing exercises to reduce stress and anxiety</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Pattern Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {breathingPatterns.map((pattern) => (
              <Card
                key={pattern.name}
                className={`cursor-pointer transition-all ${
                  selectedPattern.name === pattern.name ? "border-blue-500 bg-blue-50" : "hover:border-gray-300"
                }`}
                onClick={() => setSelectedPattern(pattern)}
              >
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm">{pattern.name}</h3>
                  <p className="text-xs text-gray-600 mt-1">{pattern.description}</p>
                  <div className="text-xs text-blue-600 mt-2">
                    {pattern.inhale}-{pattern.hold}-{pattern.exhale}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Breathing Visualization */}
          <div className="text-center space-y-6">
            <div className="relative w-48 h-48 mx-auto">
              <div
                className={`w-full h-full rounded-full border-4 transition-all duration-1000 ${
                  breathingPhase === "inhale"
                    ? "border-blue-500 scale-110"
                    : breathingPhase === "hold"
                      ? "border-purple-500 scale-110"
                      : "border-green-500 scale-90"
                }`}
                style={{
                  background: `conic-gradient(from 0deg, ${
                    breathingPhase === "inhale" ? "#3b82f6" : breathingPhase === "hold" ? "#8b5cf6" : "#10b981"
                  } ${breathingProgress}%, transparent ${breathingProgress}%)`,
                }}
              >
                <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-800">{getPhaseInstruction()}</div>
                    <div className="text-sm text-gray-600">Cycle {breathingCycle}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm text-gray-600">Pattern: {selectedPattern.name}</div>
              <div className="flex justify-center space-x-4">
                {!breathingActive ? (
                  <Button onClick={startBreathing} className="bg-blue-500 hover:bg-blue-600">
                    <Play className="h-4 w-4 mr-2" />
                    Start Breathing
                  </Button>
                ) : (
                  <Button onClick={stopBreathing} variant="outline">
                    <Pause className="h-4 w-4 mr-2" />
                    Stop
                  </Button>
                )}
                <Button onClick={() => setBreathingCycle(0)} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Guided Meditations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-purple-500" />
            <span>Guided Meditations</span>
          </CardTitle>
          <CardDescription>Audio meditations for different situations and needs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {meditations.map((meditation, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold">{meditation.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{meditation.description}</p>
                    </div>
                    <Badge variant="outline" className="ml-2">
                      {meditation.duration}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <Badge variant="secondary" className="text-xs">
                        {meditation.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {meditation.difficulty}
                      </Badge>
                    </div>
                    <Button size="sm">
                      <Headphones className="h-4 w-4 mr-2" />
                      Play
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Relief Tools */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-red-500" />
            <span>Quick Relief Tools</span>
          </CardTitle>
          <CardDescription>Immediate support tools for difficult moments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-20 flex-col bg-transparent">
                  <Wind className="h-6 w-6 mb-2" />
                  <span className="text-sm">5-4-3-2-1</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>5-4-3-2-1 Grounding Technique</DialogTitle>
                  <DialogDescription>Use your senses to ground yourself in the present moment</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-semibold mb-2">5 things you can SEE</h3>
                    <p className="text-sm text-gray-600">Look around and name 5 things you can see</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-semibold mb-2">4 things you can TOUCH</h3>
                    <p className="text-sm text-gray-600">Notice 4 things you can physically feel</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h3 className="font-semibold mb-2">3 things you can HEAR</h3>
                    <p className="text-sm text-gray-600">Listen for 3 different sounds</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h3 className="font-semibold mb-2">2 things you can SMELL</h3>
                    <p className="text-sm text-gray-600">Identify 2 different scents</p>
                  </div>
                  <div className="p-4 bg-pink-50 rounded-lg">
                    <h3 className="font-semibold mb-2">1 thing you can TASTE</h3>
                    <p className="text-sm text-gray-600">Notice any taste in your mouth</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Heart className="h-6 w-6 mb-2" />
              <span className="text-sm">Self-Compassion</span>
            </Button>

            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Brain className="h-6 w-6 mb-2" />
              <span className="text-sm">Positive Affirmations</span>
            </Button>

            <Button variant="outline" className="h-20 flex-col bg-transparent">
              <Headphones className="h-6 w-6 mb-2" />
              <span className="text-sm">Calming Sounds</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
