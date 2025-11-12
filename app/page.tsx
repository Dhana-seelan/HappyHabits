"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowRight, Users, Shield, BookOpen, Brain, Star, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const features = [
    {
      icon: Brain,
      title: "Guided Meditation",
      description: "Find peace with our collection of guided meditation sessions",
      color: "text-purple-500",
    },
    {
      icon: CheckCircle,
      title: "Daily Tasks",
      description: "Build healthy habits with personalized daily wellness tasks",
      color: "text-green-500",
    },
    {
      icon: Users,
      title: "Supportive Community",
      description: "Connect with others on similar wellness journeys",
      color: "text-blue-500",
    },
    {
      icon: Shield,
      title: "Crisis Support",
      description: "Access immediate help and resources when you need them most",
      color: "text-red-500",
    },
    {
      icon: BookOpen,
      title: "Learning Library",
      description: "Expand your knowledge with courses, books, and resources",
      color: "text-orange-500",
    },
    {
      icon: Heart,
      title: "Mood Tracking",
      description: "Monitor your emotional well-being and track progress over time",
      color: "text-pink-500",
    },
  ]

  const testimonials = [
    {
      name: "Sarah M.",
      text: "HappyHabits has been a game-changer for my mental health journey. The daily tasks keep me motivated and the community support is incredible.",
      rating: 5,
    },
    {
      name: "Alex K.",
      text: "I love how the app makes wellness feel achievable. The meditation sessions are perfect for my busy schedule.",
      rating: 5,
    },
    {
      name: "Jamie L.",
      text: "The mood tracking feature helped me identify patterns I never noticed before. It's been so valuable for my therapy sessions.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              HappyHabits
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Transform your mental health through positive habits, mindfulness, and community support. Start your journey
            to better wellness today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-full px-8 py-4 text-lg"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="lg" className="rounded-full px-8 py-4 text-lg bg-transparent">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
            >
              <CardContent className="p-6">
                <feature.icon className={`h-12 w-12 ${feature.color} mb-4`} />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-semibold text-gray-800 dark:text-white">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-500 to-purple-600 border-0 shadow-2xl">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Wellness Journey?</h2>
              <p className="text-blue-100 mb-8 text-lg">
                Join thousands of users who are already improving their mental health with HappyHabits.
              </p>
              <Link href="/auth/signup">
                <Button size="lg" variant="secondary" className="rounded-full px-8 py-4 text-lg">
                  Sign Up Now - It's Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
