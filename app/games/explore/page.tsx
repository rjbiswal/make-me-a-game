"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Gamepad2, Search, Play, Star, Clock, Heart, Share2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ExploreGamesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popular")

  const featuredGames = [
    {
      id: 1,
      title: "Cosmic Runner",
      description: "An endless runner through space with amazing power-ups",
      creator: "SpaceGamer",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 15420,
      rating: 4.9,
      category: "Action",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: true,
      createdAt: "2 days ago",
    },
    {
      id: 2,
      title: "Puzzle Kingdom",
      description: "Solve challenging puzzles to save the magical kingdom",
      creator: "PuzzleMaster",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 8934,
      rating: 4.7,
      category: "Puzzle",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: true,
      createdAt: "1 week ago",
    },
    {
      id: 3,
      title: "Racing Legends",
      description: "High-speed racing with customizable cars and tracks",
      creator: "RaceKing",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 12567,
      rating: 4.8,
      category: "Racing",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: true,
      createdAt: "3 days ago",
    },
  ]

  const allGames = [
    ...featuredGames,
    {
      id: 4,
      title: "Adventure Quest",
      description: "Epic adventure through mystical lands",
      creator: "AdventureSeeker",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 6789,
      rating: 4.6,
      category: "Adventure",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: false,
      createdAt: "5 days ago",
    },
    {
      id: 5,
      title: "Tower Defense Pro",
      description: "Defend your base with strategic tower placement",
      creator: "StrategyMind",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 9876,
      rating: 4.5,
      category: "Strategy",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: false,
      createdAt: "1 week ago",
    },
    {
      id: 6,
      title: "Platformer Hero",
      description: "Classic platforming action with modern twists",
      creator: "RetroGamer",
      creatorAvatar: "/placeholder-user.jpg",
      plays: 4321,
      rating: 4.4,
      category: "Platformer",
      thumbnail: "/placeholder.svg?height=200&width=300",
      featured: false,
      createdAt: "2 weeks ago",
    },
  ]

  const categories = [
    "All",
    "Action",
    "Adventure",
    "Puzzle",
    "Racing",
    "Strategy",
    "Platformer",
    "RPG",
    "Sports",
    "Simulation",
  ]

  const filteredGames = allGames.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || game.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-8 w-8 text-purple-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Explore Games
            </h1>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard">
              <Button variant="outline">Dashboard</Button>
            </Link>
            <Link href="/create">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                Create Game
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/50"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 bg-white/50">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48 bg-white/50">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="plays">Most Played</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Featured Games */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-6 w-6 text-purple-600" />
            <h2 className="text-2xl font-bold">Featured Games</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGames.map((game) => (
              <Card
                key={game.id}
                className="border-0 shadow-xl bg-white/60 backdrop-blur-sm overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 relative overflow-hidden">
                  <img
                    src={game.thumbnail || "/placeholder.svg"}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-blue-600">Featured</Badge>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-purple-600 hover:bg-white"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Play Now
                    </Button>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{game.title}</CardTitle>
                      <CardDescription className="line-clamp-2 mb-3">{game.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={game.creatorAvatar || "/placeholder.svg"} alt={game.creator} />
                      <AvatarFallback>{game.creator[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-600">by {game.creator}</span>
                    <Badge variant="secondary" className="ml-auto">
                      {game.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Play className="h-4 w-4" />
                      {game.plays.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {game.rating}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {game.createdAt}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      <Play className="mr-2 h-4 w-4" />
                      Play
                    </Button>
                    <Button size="sm" variant="outline">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Games */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">All Games</h2>
            <p className="text-gray-600">{filteredGames.length} games found</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <Card
                key={game.id}
                className="border-0 shadow-lg bg-white/60 backdrop-blur-sm overflow-hidden group hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 relative overflow-hidden">
                  <img
                    src={game.thumbnail || "/placeholder.svg"}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {game.featured && (
                    <Badge className="absolute top-2 right-2 bg-gradient-to-r from-purple-600 to-blue-600">
                      Featured
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <Button className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-purple-600 hover:bg-white">
                      <Play className="mr-2 h-4 w-4" />
                      Play
                    </Button>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base line-clamp-1">{game.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-sm">{game.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-2 mb-3">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={game.creatorAvatar || "/placeholder.svg"} alt={game.creator} />
                      <AvatarFallback className="text-xs">{game.creator[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-600 truncate">{game.creator}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Play className="h-3 w-3" />
                      {game.plays > 1000 ? `${(game.plays / 1000).toFixed(1)}k` : game.plays}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      {game.rating}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {game.category}
                    </Badge>
                  </div>

                  <Button
                    size="sm"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    <Play className="mr-2 h-3 w-3" />
                    Play Game
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Games
          </Button>
        </div>
      </div>
    </div>
  )
}
