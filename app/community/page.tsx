"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, Plus, Heart, Send, Calendar, Target, Shield } from "lucide-react"
import { Navigation } from "@/components/layout/navigation"

export default function CommunityPage() {
  const [newChallenge, setNewChallenge] = useState({
    title: "",
    description: "",
    deadline: "",
  })
  const [newHelpPost, setNewHelpPost] = useState("")
  const [newSupportMessage, setNewSupportMessage] = useState("")

  const challenges = [
    {
      id: "1",
      title: "30-Day Gratitude Challenge",
      description: "Write down 3 things you're grateful for every day for 30 days",
      creator: "Sarah M.",
      participants: 156,
      deadline: "2024-02-15",
      daysLeft: 12,
    },
    {
      id: "2",
      title: "Mindful Movement Week",
      description: "Complete 20 minutes of physical activity daily for one week",
      creator: "Alex K.",
      participants: 89,
      deadline: "2024-01-25",
      daysLeft: 3,
    },
    {
      id: "3",
      title: "Digital Detox Weekend",
      description: "Limit screen time to essentials only for 48 hours",
      creator: "Jamie L.",
      participants: 43,
      deadline: "2024-01-20",
      daysLeft: 1,
    },
  ]

  const helpPosts = [
    {
      id: "1",
      content: "Having a really tough day with anxiety. Any tips for grounding techniques that work for you?",
      timeAgo: "2 hours ago",
      supportCount: 8,
      anonymous: true,
    },
    {
      id: "2",
      content: "Started my first week of therapy and feeling nervous but hopeful. Anyone else been through this?",
      timeAgo: "5 hours ago",
      supportCount: 12,
      anonymous: false,
      author: "M.K.",
    },
    {
      id: "3",
      content: "Struggling to get out of bed this morning. Could use some gentle motivation.",
      timeAgo: "1 day ago",
      supportCount: 24,
      anonymous: true,
    },
    {
      id: "4",
      content: "Celebrating 30 days of consistent self-care! Small steps really do add up.",
      timeAgo: "2 days ago",
      supportCount: 45,
      anonymous: false,
      author: "Taylor R.",
    },
  ]

  const supportMessages = [
    {
      id: "1",
      postId: "1",
      message:
        "Try the 5-4-3-2-1 technique: 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste. Sending you strength! 💙",
      timeAgo: "1 hour ago",
      anonymous: true,
    },
    {
      id: "2",
      postId: "1",
      message: "Deep breathing has helped me so much. In for 4, hold for 4, out for 6. You've got this!",
      timeAgo: "30 minutes ago",
      anonymous: true,
    },
  ]

  const handleCreateChallenge = () => {
    if (newChallenge.title && newChallenge.description && newChallenge.deadline) {
      console.log("Creating challenge:", newChallenge)
      setNewChallenge({ title: "", description: "", deadline: "" })
    }
  }

  const handleSendSupport = (postId: string) => {
    if (newSupportMessage.trim()) {
      console.log("Sending support message:", { postId, message: newSupportMessage })
      setNewSupportMessage("")
    }
  }

  const handleCreateHelpPost = () => {
    if (newHelpPost.trim()) {
      console.log("Creating help post:", newHelpPost)
      setNewHelpPost("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Community</h1>
          <p className="text-gray-600">Connect, support, and grow together on your wellness journey</p>
        </div>

        <Tabs defaultValue="challenges" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="challenges" className="flex items-center space-x-2">
              <Target className="h-4 w-4" />
              <span>Challenges</span>
            </TabsTrigger>
            <TabsTrigger value="help" className="flex items-center space-x-2">
              <Heart className="h-4 w-4" />
              <span>Help Others</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="challenges" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Create Challenge */}
              <div className="lg:col-span-1">
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl sticky top-24">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Plus className="h-5 w-5 text-blue-500" />
                      <span>Create Challenge</span>
                    </CardTitle>
                    <CardDescription>Start a new challenge for the community to join</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Challenge Title</label>
                      <Input
                        placeholder="e.g., 7-Day Meditation Challenge"
                        value={newChallenge.title}
                        onChange={(e) => setNewChallenge((prev) => ({ ...prev, title: e.target.value }))}
                        className="rounded-xl border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Description</label>
                      <Textarea
                        placeholder="Describe the challenge and its goals..."
                        value={newChallenge.description}
                        onChange={(e) => setNewChallenge((prev) => ({ ...prev, description: e.target.value }))}
                        className="rounded-xl border-gray-200 focus:border-blue-400 focus:ring-blue-400 min-h-[100px]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Deadline</label>
                      <Input
                        type="date"
                        value={newChallenge.deadline}
                        onChange={(e) => setNewChallenge((prev) => ({ ...prev, deadline: e.target.value }))}
                        className="rounded-xl border-gray-200 focus:border-blue-400 focus:ring-blue-400"
                      />
                    </div>
                    <Button
                      onClick={handleCreateChallenge}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl"
                    >
                      Create Challenge
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Challenges List */}
              <div className="lg:col-span-2 space-y-4">
                {challenges.map((challenge) => (
                  <Card
                    key={challenge.id}
                    className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-200"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-800 mb-2">{challenge.title}</h3>
                          <p className="text-gray-600 mb-3">{challenge.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Users className="h-4 w-4" />
                              <span>{challenge.participants} joined</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{challenge.daysLeft} days left</span>
                            </div>
                          </div>
                        </div>
                        <Badge
                          className={`ml-4 ${
                            challenge.daysLeft <= 1
                              ? "bg-red-100 text-red-700 hover:bg-red-100"
                              : challenge.daysLeft <= 3
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                                : "bg-green-100 text-green-700 hover:bg-green-100"
                          }`}
                        >
                          {challenge.daysLeft} days left
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Created by {challenge.creator}</span>
                        <Button className="rounded-full">Join Challenge</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="help" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Create Help Post */}
              <div className="lg:col-span-1">
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl sticky top-24">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Heart className="h-5 w-5 text-pink-500" />
                      <span>Ask for Support</span>
                    </CardTitle>
                    <CardDescription>Share what you're going through and receive encouragement</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Share what's on your mind... The community is here to support you."
                      value={newHelpPost}
                      onChange={(e) => setNewHelpPost(e.target.value)}
                      className="rounded-xl border-gray-200 focus:border-pink-400 focus:ring-pink-400 min-h-[120px]"
                    />
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Shield className="h-4 w-4" />
                      <span>Posts are anonymous by default</span>
                    </div>
                    <Button
                      onClick={handleCreateHelpPost}
                      className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 rounded-xl"
                    >
                      Share Post
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Help Posts */}
              <div className="lg:col-span-2 space-y-4">
                {helpPosts.map((post) => (
                  <Card key={post.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4 mb-4">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                            {post.anonymous ? "?" : post.author?.[0] || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-medium text-gray-800">
                              {post.anonymous ? "Anonymous" : post.author}
                            </span>
                            <span className="text-sm text-gray-500">{post.timeAgo}</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{post.content}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center space-x-1 text-pink-600">
                          <Heart className="h-4 w-4" />
                          <span className="text-sm font-medium">{post.supportCount} hearts</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input
                            placeholder="Send a supportive message..."
                            value={newSupportMessage}
                            onChange={(e) => setNewSupportMessage(e.target.value)}
                            className="rounded-full border-gray-200 focus:border-pink-400 focus:ring-pink-400 text-sm"
                          />
                          <Button
                            onClick={() => handleSendSupport(post.id)}
                            size="sm"
                            className="rounded-full bg-pink-500 hover:bg-pink-600"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Support Messages */}
                      {supportMessages
                        .filter((msg) => msg.postId === post.id)
                        .map((message) => (
                          <div key={message.id} className="mt-4 p-3 bg-pink-50 rounded-xl">
                            <div className="flex items-start space-x-3">
                              <Avatar className="w-6 h-6">
                                <AvatarFallback className="bg-pink-200 text-pink-700 text-xs">💝</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="text-sm text-gray-700">{message.message}</p>
                                <span className="text-xs text-gray-500">{message.timeAgo}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
