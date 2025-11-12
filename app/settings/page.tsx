"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { SettingsIcon, Bell, Shield, User, Palette, Database, Save, Trash2, Download, Upload } from "lucide-react"
import { Navigation } from "@/components/layout/navigation"
import { useTheme } from "@/components/theme-provider"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [notifications, setNotifications] = useState({
    dailyReminders: true,
    weeklyProgress: true,
    communityUpdates: false,
    emergencyAlerts: true,
  })
  const [privacy, setPrivacy] = useState({
    profileVisibility: "friends",
    shareProgress: true,
    anonymousPosting: true,
  })

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }))
  }

  const handlePrivacyChange = (key: string, value: boolean | string) => {
    setPrivacy((prev) => ({ ...prev, [key]: value }))
  }

  const exportData = () => {
    console.log("Exporting user data...")
    // Here you would implement data export functionality
  }

  const deleteAccount = () => {
    if (confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      console.log("Deleting account...")
      // Here you would implement account deletion
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navigation />

      <div className="lg:ml-64 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">Settings</h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your account preferences and privacy settings</p>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger value="general" className="flex items-center space-x-2">
              <SettingsIcon className="h-4 w-4" />
              <span className="hidden sm:inline">General</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center space-x-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="data" className="flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Data</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-blue-500" />
                  <span>Account Information</span>
                </CardTitle>
                <CardDescription>Update your basic account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      defaultValue="Sarah Johnson"
                      className="rounded-xl border-gray-200 dark:border-gray-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      defaultValue="sarah@example.com"
                      className="rounded-xl border-gray-200 dark:border-gray-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Personal Goal</Label>
                  <Textarea
                    id="bio"
                    defaultValue="Build daily mindfulness habits and improve my relationship with anxiety"
                    className="rounded-xl border-gray-200 dark:border-gray-700"
                  />
                </div>
                <Button className="rounded-xl">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Change Password</CardTitle>
                <CardDescription>Update your account password</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    className="rounded-xl border-gray-200 dark:border-gray-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    className="rounded-xl border-gray-200 dark:border-gray-700"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    className="rounded-xl border-gray-200 dark:border-gray-700"
                  />
                </div>
                <Button className="rounded-xl">Update Password</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-green-500" />
                  <span>Notification Preferences</span>
                </CardTitle>
                <CardDescription>Choose what notifications you'd like to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Daily Task Reminders</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Get reminded to complete your daily wellness tasks
                    </p>
                  </div>
                  <Switch
                    checked={notifications.dailyReminders}
                    onCheckedChange={(checked) => handleNotificationChange("dailyReminders", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Weekly Progress Reports</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Receive weekly summaries of your wellness journey
                    </p>
                  </div>
                  <Switch
                    checked={notifications.weeklyProgress}
                    onCheckedChange={(checked) => handleNotificationChange("weeklyProgress", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Community Updates</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Get notified about new challenges and community posts
                    </p>
                  </div>
                  <Switch
                    checked={notifications.communityUpdates}
                    onCheckedChange={(checked) => handleNotificationChange("communityUpdates", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Emergency Alerts</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Important safety and crisis support notifications
                    </p>
                  </div>
                  <Switch
                    checked={notifications.emergencyAlerts}
                    onCheckedChange={(checked) => handleNotificationChange("emergencyAlerts", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-purple-500" />
                  <span>Privacy Settings</span>
                </CardTitle>
                <CardDescription>Control how your information is shared and displayed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-base">Profile Visibility</Label>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    Choose who can see your profile information
                  </p>
                  <select
                    value={privacy.profileVisibility}
                    onChange={(e) => handlePrivacyChange("profileVisibility", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  >
                    <option value="public">Public</option>
                    <option value="friends">Friends Only</option>
                    <option value="private">Private</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Share Progress Updates</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Allow others to see your wellness milestones and achievements
                    </p>
                  </div>
                  <Switch
                    checked={privacy.shareProgress}
                    onCheckedChange={(checked) => handlePrivacyChange("shareProgress", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Anonymous Community Posts</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Post anonymously by default in community discussions
                    </p>
                  </div>
                  <Switch
                    checked={privacy.anonymousPosting}
                    onCheckedChange={(checked) => handlePrivacyChange("anonymousPosting", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Palette className="h-5 w-5 text-pink-500" />
                  <span>Appearance Settings</span>
                </CardTitle>
                <CardDescription>Customize how HappyHabits looks and feels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-base mb-3 block">Theme</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Card
                        className={`cursor-pointer transition-all ${
                          theme === "light"
                            ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/30"
                            : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                        onClick={() => setTheme("light")}
                      >
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 bg-white border-2 border-gray-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded"></div>
                          </div>
                          <p className="font-medium">Light Mode</p>
                          <p className="text-sm text-gray-500">Clean and bright interface</p>
                        </CardContent>
                      </Card>
                      <Card
                        className={`cursor-pointer transition-all ${
                          theme === "dark"
                            ? "ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/30"
                            : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                        onClick={() => setTheme("dark")}
                      >
                        <CardContent className="p-4 text-center">
                          <div className="w-12 h-12 bg-gray-800 border-2 border-gray-600 rounded-lg mx-auto mb-2 flex items-center justify-center">
                            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded"></div>
                          </div>
                          <p className="font-medium">Dark Mode</p>
                          <p className="text-sm text-gray-500">Easy on the eyes</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-blue-500" />
                  <span>Data Management</span>
                </CardTitle>
                <CardDescription>Export your data or manage your account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                    <h3 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">Export Your Data</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-400 mb-3">
                      Download a copy of all your HappyHabits data including mood entries, completed tasks, and progress
                      history.
                    </p>
                    <Button onClick={exportData} variant="outline" className="rounded-xl bg-transparent">
                      <Download className="h-4 w-4 mr-2" />
                      Export Data
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 dark:bg-green-900/30 rounded-xl">
                    <h3 className="font-semibold text-green-800 dark:text-green-300 mb-2">Import Data</h3>
                    <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                      Import wellness data from other apps or previous exports.
                    </p>
                    <Button variant="outline" className="rounded-xl bg-transparent">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Data
                    </Button>
                  </div>

                  <div className="p-4 bg-red-50 dark:bg-red-900/30 rounded-xl border border-red-200 dark:border-red-800">
                    <h3 className="font-semibold text-red-800 dark:text-red-300 mb-2">Danger Zone</h3>
                    <p className="text-sm text-red-700 dark:text-red-400 mb-3">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                    <Button onClick={deleteAccount} variant="destructive" className="rounded-xl">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
