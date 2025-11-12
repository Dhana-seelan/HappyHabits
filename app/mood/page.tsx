"use client"

import { useState } from "react"
import { Navigation } from "@/components/layout/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import {
  Smile,
  Meh,
  Frown,
  Plus,
  TrendingUp,
  TrendingDown,
  CalendarIcon,
  BarChart3,
  Heart,
  Brain,
  Sun,
} from "lucide-react"

export default function MoodPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [currentMood, setCurrentMood] = useState("")
  const [moodNote, setMoodNote] = useState("")
  const [energyLevel, setEnergyLevel] = useState("")
  const [sleepQuality, setSleepQuality] = useState("")

  const moods = [
    {
      value: "excellent",
      label: "Excellent",
      icon: Smile,
      color: "text-green-500",
      bg: "bg-green-100 dark:bg-green-900/30",
    },
    { value: "good", label: "Good", icon: Smile, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
    { value: "okay", label: "Okay", icon: Meh, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/30" },
    { value: "poor", label: "Poor", icon: Frown, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-900/30" },
    { value: "terrible", label: "Terrible", icon: Frown, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" },
  ]

  const energyLevels = [
    { value: "high", label: "High Energy" },
    { value: "medium", label: "Medium Energy" },
    { value: "low", label: "Low Energy" },
    { value: "exhausted", label: "Exhausted" },
  ]

  const sleepQualities = [
    { value: "excellent", label: "Excellent Sleep" },
    { value: "good", label: "Good Sleep" },
    { value: "fair", label: "Fair Sleep" },
    { value: "poor", label: "Poor Sleep" },
  ]

  // Mock data for charts
  const weeklyMoodData = [
    { day: "Mon", mood: 4, energy: 3, sleep: 4 },
    { day: "Tue", mood: 3, energy: 4, sleep: 3 },
    { day: "Wed", mood: 5, energy: 4, sleep: 5 },
    { day: "Thu", mood: 3, energy: 2, sleep: 3 },
    { day: "Fri", mood: 4, energy: 4, sleep: 4 },
    { day: "Sat", mood: 5, energy: 5, sleep: 4 },
    { day: "Sun", mood: 4, energy: 3, sleep: 4 },
  ]

  const monthlyTrends = [
    { week: "Week 1", average: 3.8 },
    { week: "Week 2", average: 4.2 },
    { week: "Week 3", average: 3.5 },
    { week: "Week 4", average: 4.1 },
  ]

  const recentEntries = [
    {
      id: 1,
      date: "2024-01-15",
      mood: "good",
      energy: "high",
      sleep: "good",
      note: "Had a productive day at work and went for a nice walk in the evening.",
    },
    {
      id: 2,
      date: "2024-01-14",
      mood: "okay",
      energy: "medium",
      sleep: "fair",
      note: "Feeling a bit stressed about upcoming deadlines.",
    },
    {
      id: 3,
      date: "2024-01-13",
      mood: "excellent",
      energy: "high",
      sleep: "excellent",
      note: "Great day! Spent time with friends and felt very positive.",
    },
  ]

  const logMood = () => {
    if (currentMood) {
      // Here you would typically save to a database
      console.log("Logging mood:", {
        date: selectedDate,
        mood: currentMood,
        energy: energyLevel,
        sleep: sleepQuality,
        note: moodNote,
      })

      // Reset form
      setCurrentMood("")
      setMoodNote("")
      setEnergyLevel("")
      setSleepQuality("")
      setIsDialogOpen(false)
    }
  }

  const getMoodIcon = (moodValue: string) => {
    const mood = moods.find((m) => m.value === moodValue)
    return mood ? mood.icon : Meh
  }

  const getMoodColor = (moodValue: string) => {
    const mood = moods.find((m) => m.value === moodValue)
    return mood ? mood.color : "text-gray-500"
  }

  const getMoodBg = (moodValue: string) => {
    const mood = moods.find((m) => m.value === moodValue)
    return mood ? mood.bg : "bg-gray-100 dark:bg-gray-800"
  }

  const averageMood = weeklyMoodData.reduce((sum, day) => sum + day.mood, 0) / weeklyMoodData.length
  const moodTrend = weeklyMoodData[weeklyMoodData.length - 1].mood - weeklyMoodData[0].mood

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Mood Tracker</h1>
            <p className="text-gray-600 dark:text-gray-300">Track your emotional well-being and identify patterns</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="mt-4 sm:mt-0">
                <Plus className="h-4 w-4 mr-2" />
                Log Mood
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Log Your Mood</DialogTitle>
                <DialogDescription>
                  Record how you're feeling today along with energy and sleep quality.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>How are you feeling?</Label>
                  <div className="grid grid-cols-5 gap-2">
                    {moods.map((mood) => (
                      <Button
                        key={mood.value}
                        variant={currentMood === mood.value ? "default" : "outline"}
                        className="h-16 flex flex-col items-center justify-center"
                        onClick={() => setCurrentMood(mood.value)}
                      >
                        <mood.icon className={`h-6 w-6 ${currentMood === mood.value ? "text-white" : mood.color}`} />
                        <span className="text-xs mt-1">{mood.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="energy">Energy Level</Label>
                    <Select value={energyLevel} onValueChange={setEnergyLevel}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select energy level" />
                      </SelectTrigger>
                      <SelectContent>
                        {energyLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            {level.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sleep">Sleep Quality</Label>
                    <Select value={sleepQuality} onValueChange={setSleepQuality}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select sleep quality" />
                      </SelectTrigger>
                      <SelectContent>
                        {sleepQualities.map((quality) => (
                          <SelectItem key={quality.value} value={quality.value}>
                            {quality.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="note">Notes (optional)</Label>
                  <Textarea
                    id="note"
                    value={moodNote}
                    onChange={(e) => setMoodNote(e.target.value)}
                    placeholder="What's on your mind? Any specific events or feelings you'd like to remember?"
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={logMood} disabled={!currentMood}>
                  Log Mood
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Mood</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{averageMood.toFixed(1)}/5</p>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Weekly Trend</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                      {moodTrend > 0 ? "+" : ""}
                      {moodTrend.toFixed(1)}
                    </p>
                    {moodTrend > 0 ? (
                      <TrendingUp className="h-6 w-6 text-green-500" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-red-500" />
                    )}
                  </div>
                </div>
                <Heart className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Entries This Week</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">7</p>
                </div>
                <CalendarIcon className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Mood Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Mood Trends</CardTitle>
                <CardDescription>Your mood, energy, and sleep patterns over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyMoodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis domain={[1, 5]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="mood" stroke="#3b82f6" strokeWidth={2} name="Mood" />
                    <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} name="Energy" />
                    <Line type="monotone" dataKey="sleep" stroke="#8b5cf6" strokeWidth={2} name="Sleep" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Monthly Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Overview</CardTitle>
                <CardDescription>Average mood by week this month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis domain={[1, 5]} />
                    <Tooltip />
                    <Bar dataKey="average" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Entries & Calendar */}
          <div className="space-y-6">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Mood Calendar</CardTitle>
                <CardDescription>Select a date to view or edit your mood entry</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Recent Entries */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Entries</CardTitle>
                <CardDescription>Your latest mood logs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentEntries.map((entry) => {
                    const MoodIcon = getMoodIcon(entry.mood)
                    return (
                      <div key={entry.id} className="p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <div className={`p-1 rounded-full ${getMoodBg(entry.mood)}`}>
                              <MoodIcon className={`h-4 w-4 ${getMoodColor(entry.mood)}`} />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white capitalize">{entry.mood}</span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(entry.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 mb-2 text-xs">
                          <Badge variant="secondary">
                            <Brain className="h-3 w-3 mr-1" />
                            {entry.energy}
                          </Badge>
                          <Badge variant="secondary">
                            <Sun className="h-3 w-3 mr-1" />
                            {entry.sleep}
                          </Badge>
                        </div>
                        {entry.note && (
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{entry.note}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
