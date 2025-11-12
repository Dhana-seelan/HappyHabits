"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Edit, Save, Palette, Quote, Trophy, Coins, Calendar, Camera } from "lucide-react"
import { Navigation } from "@/components/layout/navigation"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Sarah Johnson",
    email: "sarah@example.com",
    age: 28,
    personalGoal: "Build daily mindfulness habits and improve my relationship with anxiety",
    motivationalQuote: "Progress, not perfection.",
    avatar: "/placeholder.svg?height=100&width=100",
    theme: "default",
  })

  const userStats = {
    level: 3,
    happyCoins: 245,
    streak: 5,
    tasksCompleted: 47,
    joinDate: "January 2024",
  }

  const avatarOptions = [
    { id: "1", url: "/placeholder.svg?height=60&width=60", name: "Default" },
    { id: "2", url: "/placeholder.svg?height=60&width=60", name: "Nature" },
    { id: "3", url: "/placeholder.svg?height=60&width=60", name: "Ocean" },
    { id: "4", url: "/placeholder.svg?height=60&width=60", name: "Mountain" },
    { id: "5", url: "/placeholder.svg?height=60&width=60", name: "Forest" },
    { id: "6", url: "/placeholder.svg?height=60&width=60", name: "Sunset" },
  ]

  const themeOptions = [
    { id: "default", name: "Default", colors: "from-blue-400 to-purple-500" },
    { id: "ocean", name: "Ocean", colors: "from-blue-400 to-cyan-400" },
    { id: "forest", name: "Forest", colors: "from-green-400 to-emerald-500" },
    { id: "sunset", name: "Sunset", colors: "from-orange-400 to-pink-500" },
    { id: "lavender", name: "Lavender", colors: "from-purple-400 to-pink-400" },
    { id: "mint", name: "Mint", colors: "from-teal-400 to-green-400" },
  ]

  const motivationalQuotes = [
    "Progress, not perfection.",
    "You are stronger than you think.",
    "Every small step counts.",
    "Healing is not linear.",
    "You are worthy of love and kindness.",
    "This too shall pass.",
    "You have survived 100% of your difficult days.",
    "Be gentle with yourself.",
  ]

  const handleSave = () => {
    console.log("Saving profile:", profileData)
    setIsEditing(false)
  }

  const selectAvatar = (avatarUrl: string) => {
    setProfileData((prev) => ({ ...prev, avatar: avatarUrl }))
  }

  const selectTheme = (themeId: string) => {
    setProfileData((prev) => ({ ...prev, theme: themeId }))
  }

  const selectQuote = (quote: string) => {
    setProfileData((prev) => ({ ...prev, motivationalQuote: quote }))
  }

  const getCurrentTheme = () => {
    return themeOptions.find((theme) => theme.id === profileData.theme) || themeOptions[0]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      <div className="lg:ml-64 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <TabsTrigger value="profile" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>Profile</span>
              </TabsTrigger>
              <TabsTrigger value="customize" className="flex items-center space-x-2">
                <Palette className="h-4 w-4" />
                <span>Customize</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-6">
              {/* Profile Header */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
                <div className={`h-32 bg-gradient-to-r ${getCurrentTheme().colors} rounded-t-lg relative`}>
                  <div className="absolute -bottom-12 left-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                        <AvatarImage src={profileData.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="text-2xl bg-white">{profileData.name[0]}</AvatarFallback>
                      </Avatar>
                      {isEditing && (
                        <Button
                          size="sm"
                          className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-blue-500 hover:bg-blue-600"
                        >
                          <Camera className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <CardContent className="pt-16 pb-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-4">
                        <div>
                          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{profileData.name}</h1>
                          <p className="text-gray-600 dark:text-gray-400">Member since {userStats.joinDate}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                            Level {userStats.level}
                          </Badge>
                          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                            <Coins className="h-3 w-3 mr-1" />
                            {userStats.happyCoins}
                          </Badge>
                        </div>
                      </div>

                      {profileData.motivationalQuote && (
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 p-4 rounded-xl mb-4">
                          <div className="flex items-center space-x-2 text-purple-700 dark:text-purple-300">
                            <Quote className="h-4 w-4" />
                            <span className="font-medium italic">"{profileData.motivationalQuote}"</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <Button onClick={() => setIsEditing(!isEditing)} variant="outline" className="rounded-full">
                      <Edit className="h-4 w-4 mr-2" />
                      {isEditing ? "Cancel" : "Edit Profile"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Profile Information */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Your personal details and wellness goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                      {isEditing ? (
                        <Input
                          value={profileData.name}
                          onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                          className="rounded-xl border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400"
                        />
                      ) : (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">{profileData.name}</div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                      {isEditing ? (
                        <Input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                          className="rounded-xl border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400"
                        />
                      ) : (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">{profileData.email}</div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
                      {isEditing ? (
                        <Input
                          type="number"
                          value={profileData.age}
                          onChange={(e) =>
                            setProfileData((prev) => ({ ...prev, age: Number.parseInt(e.target.value) }))
                          }
                          className="rounded-xl border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400"
                        />
                      ) : (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">{profileData.age}</div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Personal Goal</label>
                    {isEditing ? (
                      <Textarea
                        value={profileData.personalGoal}
                        onChange={(e) => setProfileData((prev) => ({ ...prev, personalGoal: e.target.value }))}
                        className="rounded-xl border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring-blue-400 min-h-[100px]"
                      />
                    ) : (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">{profileData.personalGoal}</div>
                    )}
                  </div>

                  {isEditing && (
                    <div className="flex justify-end">
                      <Button onClick={handleSave} className="rounded-full">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Stats */}
              <div className="grid md:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Trophy className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-800 dark:text-blue-200">{userStats.level}</div>
                    <div className="text-sm text-blue-700 dark:text-blue-300">Current Level</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-100 to-orange-200 dark:from-yellow-900/30 dark:to-orange-800/30 border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Coins className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-800 dark:text-orange-200">
                      {userStats.happyCoins}
                    </div>
                    <div className="text-sm text-orange-700 dark:text-orange-300">Happy Coins</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-100 to-emerald-200 dark:from-green-900/30 dark:to-emerald-800/30 border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Calendar className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-800 dark:text-green-200">{userStats.streak}</div>
                    <div className="text-sm text-green-700 dark:text-green-300">Day Streak</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <Trophy className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                      {userStats.tasksCompleted}
                    </div>
                    <div className="text-sm text-purple-700 dark:text-purple-300">Tasks Done</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="customize" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Avatar Selection */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-blue-500" />
                      <span>Avatar Selection</span>
                    </CardTitle>
                    <CardDescription>Choose your profile avatar</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      {avatarOptions.map((avatar) => (
                        <div
                          key={avatar.id}
                          className={`cursor-pointer p-3 rounded-xl border-2 transition-all ${
                            profileData.avatar === avatar.url
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                          onClick={() => selectAvatar(avatar.url)}
                        >
                          <Avatar className="w-full h-16">
                            <AvatarImage src={avatar.url || "/placeholder.svg"} />
                            <AvatarFallback>A{avatar.id}</AvatarFallback>
                          </Avatar>
                          <p className="text-xs text-center mt-2 text-gray-600 dark:text-gray-400">{avatar.name}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Theme Selection */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Palette className="h-5 w-5 text-purple-500" />
                      <span>Theme Colors</span>
                    </CardTitle>
                    <CardDescription>Customize your profile theme</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {themeOptions.map((theme) => (
                        <div
                          key={theme.id}
                          className={`cursor-pointer p-3 rounded-xl border-2 transition-all ${
                            profileData.theme === theme.id
                              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                          onClick={() => selectTheme(theme.id)}
                        >
                          <div className={`w-full h-12 bg-gradient-to-r ${theme.colors} rounded-lg mb-2`}></div>
                          <p className="text-sm font-medium text-center text-gray-800 dark:text-white">{theme.name}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Motivational Quote */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Quote className="h-5 w-5 text-pink-500" />
                      <span>Motivational Quote</span>
                    </CardTitle>
                    <CardDescription>Choose an inspiring quote for your profile</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {motivationalQuotes.map((quote, index) => (
                        <div
                          key={index}
                          className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${
                            profileData.motivationalQuote === quote
                              ? "border-pink-500 bg-pink-50 dark:bg-pink-900/30"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                          onClick={() => selectQuote(quote)}
                        >
                          <p className="text-sm italic text-gray-700 dark:text-gray-300">"{quote}"</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
