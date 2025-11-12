"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { Heart, ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    currentMood: [5],
    goals: [] as string[],
    interests: [] as string[],
    symptoms: "",
    experience: "",
  })

  const totalSteps = 5
  const progress = (step / totalSteps) * 100

  const goals = [
    "Improve daily mood",
    "Build healthy habits",
    "Learn new skills",
    "Connect with others",
    "Manage stress better",
    "Increase motivation",
  ]

  const interests = [
    "Reading",
    "Exercise",
    "Art & Creativity",
    "Music",
    "Cooking",
    "Technology",
    "Nature",
    "Meditation",
    "Learning",
    "Gaming",
  ]

  const handleGoalToggle = (goal: string) => {
    setFormData((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal) ? prev.goals.filter((g) => g !== goal) : [...prev.goals, goal],
    }))
  }

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-4">
            <Heart className="h-6 w-6 text-pink-500" />
            <span className="text-xl font-bold text-gray-800">HappyPath</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Your Journey</h1>
          <p className="text-gray-600">Let's personalize your experience</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>
              Step {step} of {totalSteps}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-0 shadow-xl">
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CardTitle className="text-2xl mb-2">What should we call you?</CardTitle>
                  <CardDescription>This helps us personalize your experience</CardDescription>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CardTitle className="text-2xl mb-2">How are you feeling today?</CardTitle>
                  <CardDescription>Rate your current mood from 1 (very low) to 10 (excellent)</CardDescription>
                </div>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-pink-500 mb-2">{formData.currentMood[0]}</div>
                    <Slider
                      value={formData.currentMood}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, currentMood: value }))}
                      max={10}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2">
                      <span>Very Low</span>
                      <span>Excellent</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CardTitle className="text-2xl mb-2">What are your goals?</CardTitle>
                  <CardDescription>Select all that apply to help us suggest relevant tasks</CardDescription>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {goals.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={goal}
                        checked={formData.goals.includes(goal)}
                        onCheckedChange={() => handleGoalToggle(goal)}
                      />
                      <Label
                        htmlFor={goal}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {goal}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CardTitle className="text-2xl mb-2">What interests you?</CardTitle>
                  <CardDescription>We'll suggest tasks and content based on your interests</CardDescription>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {interests.map((interest) => (
                    <div key={interest} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest}
                        checked={formData.interests.includes(interest)}
                        onCheckedChange={() => handleInterestToggle(interest)}
                      />
                      <Label
                        htmlFor={interest}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {interest}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CardTitle className="text-2xl mb-2">Tell us more (Optional)</CardTitle>
                  <CardDescription>This helps us provide better support and suggestions</CardDescription>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="symptoms">What challenges are you facing?</Label>
                    <Textarea
                      id="symptoms"
                      placeholder="e.g., feeling unmotivated, trouble sleeping, anxiety..."
                      value={formData.symptoms}
                      onChange={(e) => setFormData((prev) => ({ ...prev, symptoms: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Any previous experience with mental health apps?</Label>
                    <Textarea
                      id="experience"
                      placeholder="Tell us about your experience or what you hope to achieve..."
                      value={formData.experience}
                      onChange={(e) => setFormData((prev) => ({ ...prev, experience: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={step === 1}
                className="flex items-center space-x-2 bg-transparent"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </Button>

              {step < totalSteps ? (
                <Button onClick={nextStep} className="flex items-center space-x-2">
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Link href="/dashboard">
                  <Button className="flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-600">
                    <span>Start Journey</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
