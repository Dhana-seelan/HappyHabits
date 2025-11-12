"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Heart, TrendingUp, Calendar, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function MoodTrackerPage() {
  const [mood, setMood] = useState([7])
  const [notes, setNotes] = useState("")
  const [selectedFactors, setSelectedFactors] = useState<string[]>([])

  const moodEmojis = ["😢", "😟", "😐", "🙂", "😊", "😄", "🤩", "🥳", "😍", "🌟"]
  const moodLabels = ["Terrible", "Very Bad", "Bad", "Poor", "Okay", "Good", "Great", "Excellent", "Amazing", "Perfect"]

  const factors = [
    "Sleep Quality",
    "Exercise",
    "Social Connection",
    "Work/Study",
    "Weather",
    "Nutrition",
    "Stress Level",
    "Medication",
    "Relaxation",
    "Achievement",
  ]

  const recentMoods = [
    { date: "2024-01-07", mood: 8, emoji: "😊" },
    { date: "2024-01-06", mood: 6, emoji: "🙂" },
    { date: "2024-01-05", mood: 7, emoji: "😊" },
    { date: "2024-01-04", mood: 5, emoji: "😐" },
    { date: "2024-01-03", mood: 9, emoji: "😄" },
    { date: "2024-01-02", mood: 7, emoji: "😊" },
    { date: "2024-01-01", mood: 8, emoji: "😊" },
  ]

  const toggleFactor = (factor: string) => {
    setSelectedFactors((prev) => (prev.includes(factor) ? prev.filter((f) => f !== factor) : [...prev, factor]))
  }

  const handleSaveMood = () => {
    // Here you would save the mood data
    console.log("Saving mood:", { mood: mood[0], notes, factors: selectedFactors })
    // Redirect back to dashboard or show success message
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-pink-500" />
              <span className="text-xl font-bold text-gray-800">HappyPath</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">How are you feeling today?</h1>
            <p className="text-gray-600">Track your mood to understand patterns and celebrate progress</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Mood Input */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Mood</CardTitle>
                  <CardDescription>Rate how you're feeling right now</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-8xl mb-4">{moodEmojis[mood[0] - 1]}</div>
                    <div className="text-2xl font-bold text-gray-800 mb-2">{moodLabels[mood[0] - 1]}</div>
                    <div className="text-lg text-gray-600 mb-6">{mood[0]}/10</div>
                    <Slider
                      value={mood}
                      onValueChange={setMood}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full max-w-md mx-auto"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2 max-w-md mx-auto">
                      <span>Very Low</span>
                      <span>Perfect</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>What's influencing your mood?</CardTitle>
                  <CardDescription>Select factors that are affecting how you feel today</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {factors.map((factor) => (
                      <Badge
                        key={factor}
                        variant={selectedFactors.includes(factor) ? "default" : "outline"}
                        className="cursor-pointer p-2 justify-center hover:bg-primary/10"
                        onClick={() => toggleFactor(factor)}
                      >
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Notes (Optional)</CardTitle>
                  <CardDescription>Add any thoughts or details about your day</CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    placeholder="What happened today? How are you feeling? Any insights or reflections..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[100px]"
                  />
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-4">
                <Link href="/dashboard">
                  <Button variant="outline">Cancel</Button>
                </Link>
                <Button onClick={handleSaveMood} className="bg-gradient-to-r from-pink-500 to-purple-600">
                  Save Mood Entry
                </Button>
              </div>
            </div>

            {/* Mood History */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <span>Recent Moods</span>
                  </CardTitle>
                  <CardDescription>Your mood over the past week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentMoods.map((entry, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{entry.emoji}</span>
                          <div>
                            <p className="text-sm font-medium">
                              {new Date(entry.date).toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                            <p className="text-xs text-gray-500">Mood: {entry.mood}/10</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <span>Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm font-medium text-green-800">Average Mood</p>
                      <p className="text-2xl font-bold text-green-600">7.1/10</p>
                      <p className="text-xs text-green-600">↑ 0.5 from last week</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium text-blue-800">Best Day</p>
                      <p className="text-sm text-blue-600">January 3rd (9/10)</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm font-medium text-purple-800">Streak</p>
                      <p className="text-sm text-purple-600">5 days of tracking</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
