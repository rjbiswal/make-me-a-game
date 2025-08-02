"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Gamepad2, ArrowLeft, Camera, Save, Star, Trophy, Calendar, MapPin, Shield, Bell } from "lucide-react"
import Link from "next/link"
import { Switch } from "@/components/ui/switch"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    username: "johndoe",
    email: "john@example.com",
    bio: "Passionate game creator who loves building fun experiences for players of all ages.",
    location: "San Francisco, CA",
    website: "https://johndoe.dev",
    joinDate: "January 2024",
  })

  const [privacySettings, setPrivacySettings] = useState({
    profilePublic: true,
    showEmail: false,
    showGames: true,
    allowMessages: true,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    gameComments: true,
    newFollowers: true,
    gameUpdates: false,
    newsletter: true,
  })

  const achievements = [
    { name: "First Game", description: "Created your first game", earned: true },
    { name: "Popular Creator", description: "Reached 1000+ plays", earned: true },
    { name: "Community Favorite", description: "Received 50+ likes", earned: true },
    { name: "Prolific Creator", description: "Created 10+ games", earned: false },
    { name: "Master Builder", description: "Created 25+ games", earned: false },
  ]

  const stats = {
    totalGames: 12,
    totalPlays: 4231,
    followers: 89,
    following: 45,
    avgRating: 4.7,
    joinDate: "January 2024",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-purple-600" />
              <h1 className="text-xl font-bold">Profile Settings</h1>
            </div>
          </div>

          <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? "default" : "outline"}>
            {isEditing ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            ) : (
              "Edit Profile"
            )}
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Profile Overview */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="relative inline-block mb-4">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/placeholder-user.jpg" alt="Profile" />
                    <AvatarFallback className="text-2xl">
                      {profileData.firstName[0]}
                      {profileData.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0">
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <h2 className="text-2xl font-bold mb-1">
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p className="text-gray-600 mb-2">@{profileData.username}</p>
                <p className="text-sm text-gray-500 mb-4">{profileData.bio}</p>

                <div className="flex items-center justify-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {profileData.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Joined {profileData.joinDate}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-purple-600">{stats.followers}</p>
                    <p className="text-sm text-gray-600">Followers</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">{stats.following}</p>
                    <p className="text-sm text-gray-600">Following</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Games</span>
                  <span className="font-semibold">{stats.totalGames}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Plays</span>
                  <span className="font-semibold">{stats.totalPlays.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{stats.avgRating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Profile Settings */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="privacy">Privacy</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your profile information and public details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                          disabled={!isEditing}
                          className="bg-white/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                          disabled={!isEditing}
                          className="bg-white/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={profileData.username}
                        onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                        disabled={!isEditing}
                        className="bg-white/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        disabled={!isEditing}
                        className="bg-white/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        disabled={!isEditing}
                        className="bg-white/50"
                        rows={3}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={profileData.location}
                          onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                          disabled={!isEditing}
                          className="bg-white/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input
                          id="website"
                          value={profileData.website}
                          onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                          disabled={!isEditing}
                          className="bg-white/50"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="privacy">
                <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Privacy Settings
                    </CardTitle>
                    <CardDescription>Control who can see your profile and games</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Public Profile</Label>
                        <p className="text-sm text-gray-600">Allow others to view your profile and games</p>
                      </div>
                      <Switch
                        checked={privacySettings.profilePublic}
                        onCheckedChange={(checked) =>
                          setPrivacySettings({ ...privacySettings, profilePublic: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Show Email</Label>
                        <p className="text-sm text-gray-600">Display your email address on your profile</p>
                      </div>
                      <Switch
                        checked={privacySettings.showEmail}
                        onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, showEmail: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Show Games</Label>
                        <p className="text-sm text-gray-600">Allow others to see your created games</p>
                      </div>
                      <Switch
                        checked={privacySettings.showGames}
                        onCheckedChange={(checked) => setPrivacySettings({ ...privacySettings, showGames: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Allow Messages</Label>
                        <p className="text-sm text-gray-600">Let other users send you messages</p>
                      </div>
                      <Switch
                        checked={privacySettings.allowMessages}
                        onCheckedChange={(checked) =>
                          setPrivacySettings({ ...privacySettings, allowMessages: checked })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications">
                <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>Choose what notifications you want to receive</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Game Comments</Label>
                        <p className="text-sm text-gray-600">Get notified when someone comments on your games</p>
                      </div>
                      <Switch
                        checked={notificationSettings.gameComments}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, gameComments: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>New Followers</Label>
                        <p className="text-sm text-gray-600">Get notified when someone follows you</p>
                      </div>
                      <Switch
                        checked={notificationSettings.newFollowers}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, newFollowers: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Game Updates</Label>
                        <p className="text-sm text-gray-600">Get notified about platform updates and new features</p>
                      </div>
                      <Switch
                        checked={notificationSettings.gameUpdates}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, gameUpdates: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Newsletter</Label>
                        <p className="text-sm text-gray-600">Receive our weekly newsletter with tips and highlights</p>
                      </div>
                      <Switch
                        checked={notificationSettings.newsletter}
                        onCheckedChange={(checked) =>
                          setNotificationSettings({ ...notificationSettings, newsletter: checked })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="achievements">
                <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      Achievements
                    </CardTitle>
                    <CardDescription>Track your progress and unlock new achievements</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {achievements.map((achievement, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-4 p-4 rounded-lg border ${
                            achievement.earned
                              ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
                              : "bg-gray-50 border-gray-200"
                          }`}
                        >
                          <div className={`p-2 rounded-full ${achievement.earned ? "bg-yellow-500" : "bg-gray-400"}`}>
                            <Trophy className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold ${achievement.earned ? "text-yellow-800" : "text-gray-600"}`}>
                              {achievement.name}
                            </h4>
                            <p className={`text-sm ${achievement.earned ? "text-yellow-700" : "text-gray-500"}`}>
                              {achievement.description}
                            </p>
                          </div>
                          {achievement.earned && <Badge className="bg-yellow-500 hover:bg-yellow-600">Earned</Badge>}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
