"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Home, Target, TrendingUp, Users, BookOpen, User, Settings, Coins, Trophy, Menu, X } from "lucide-react"

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Tasks", href: "/tasks", icon: Target },
    { name: "Mood", href: "/mood-tracker", icon: TrendingUp },
    { name: "Community", href: "/community", icon: Users },
    { name: "Library", href: "/library", icon: BookOpen },
    { name: "Profile", href: "/profile", icon: User },
  ]

  const userStats = {
    happyCoins: 245,
    level: 3,
  }

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-pink-500" />
              <span className="text-xl font-bold text-gray-800">HappyPath</span>
            </Link>

            <div className="flex items-center space-x-6">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive ? "bg-pink-100 text-pink-700" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-amber-100 px-3 py-1 rounded-full">
                <Coins className="h-4 w-4 text-amber-600" />
                <span className="font-semibold text-amber-700">{userStats.happyCoins}</span>
              </div>
              <div className="flex items-center space-x-2 bg-purple-100 px-3 py-1 rounded-full">
                <Trophy className="h-4 w-4 text-purple-600" />
                <span className="font-semibold text-purple-700">Level {userStats.level}</span>
              </div>
              <Link href="/settings">
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden bg-white/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-pink-500" />
              <span className="text-xl font-bold text-gray-800">HappyPath</span>
            </Link>

            <div className="flex items-center space-x-2">
              <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                <Coins className="h-3 w-3 mr-1" />
                {userStats.happyCoins}
              </Badge>
              <Button variant="ghost" size="sm" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="pb-4 border-t">
              <div className="grid grid-cols-2 gap-2 mt-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive ? "bg-pink-100 text-pink-700" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}
