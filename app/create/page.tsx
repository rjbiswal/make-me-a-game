"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Gamepad2, Sparkles, ArrowLeft, Wand2, Play, Save, Settings, Palette, Volume2 } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CreateGamePage() {
  const [gamePrompt, setGamePrompt] = useState("")
  const [gameTitle, setGameTitle] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [gameGenerated, setGameGenerated] = useState(false)

  const handleGenerate = async () => {
    if (!gamePrompt.trim()) return

    setIsGenerating(true)
    setGenerationProgress(0)

    // Simulate game generation progress
    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          setGameGenerated(true)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const gameCategories = [
    "Action",
    "Adventure",
    "Puzzle",
    "Racing",
    "Strategy",
    "RPG",
    "Platformer",
    "Shooter",
    "Sports",
    "Simulation",
  ]

  const difficultyLevels = ["Easy", "Medium", "Hard", "Expert"]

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
              <h1 className="text-xl font-bold">Create New Game</h1>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            {gameGenerated && (
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600">
                <Play className="mr-2 h-4 w-4" />
                Test Game
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Game Creation */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="h-5 w-5 text-purple-600" />
                  Describe Your Game
                </CardTitle>
                <CardDescription>
                  Tell us about your game idea in detail. The more specific you are, the better!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Game Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter your game title..."
                    value={gameTitle}
                    onChange={(e) => setGameTitle(e.target.value)}
                    className="bg-white/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prompt">Game Description</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Describe your game idea... For example: 'Create a space adventure game where the player controls a spaceship, collects power-ups, avoids asteroids, and fights alien enemies. The game should have multiple levels with increasing difficulty.'"
                    value={gamePrompt}
                    onChange={(e) => setGamePrompt(e.target.value)}
                    className="min-h-32 bg-white/50"
                  />
                  <p className="text-sm text-gray-500">{gamePrompt.length}/500 characters</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger className="bg-white/50">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {gameCategories.map((category) => (
                          <SelectItem key={category} value={category.toLowerCase()}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select>
                      <SelectTrigger className="bg-white/50">
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        {difficultyLevels.map((level) => (
                          <SelectItem key={level} value={level.toLowerCase()}>
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {isGenerating && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Generating your game...</span>
                      <span>{generationProgress}%</span>
                    </div>
                    <Progress value={generationProgress} className="w-full" />
                  </div>
                )}

                <Button
                  onClick={handleGenerate}
                  disabled={!gamePrompt.trim() || isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                      Generating Game...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Game
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Game Customization */}
            {gameGenerated && (
              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-600" />
                    Customize Your Game
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                      <Palette className="h-6 w-6" />
                      <span className="text-xs">Colors</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                      <Volume2 className="h-6 w-6" />
                      <span className="text-xs">Sounds</span>
                    </Button>
                    <Button variant="outline" className="flex flex-col items-center gap-2 h-20 bg-transparent">
                      <Settings className="h-6 w-6" />
                      <span className="text-xs">Rules</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Panel - Game Preview */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Game Preview</CardTitle>
                <CardDescription>
                  {gameGenerated
                    ? "Your game is ready! Click play to test it out."
                    : "Your game will appear here once generated."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  {gameGenerated ? (
                    <div className="text-center space-y-4">
                      <div className="w-full h-full bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
                        <div className="text-white text-center">
                          <Gamepad2 className="h-16 w-16 mx-auto mb-4" />
                          <h3 className="text-2xl font-bold mb-2">{gameTitle || "Space Adventure"}</h3>
                          <p className="text-sm opacity-90">Click Play to start!</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-500">
                      <Gamepad2 className="h-16 w-16 mx-auto mb-4 opacity-50" />
                      <p>Generate your game to see the preview</p>
                    </div>
                  )}
                </div>

                {gameGenerated && (
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Game Features:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Mobile Optimized</Badge>
                      <Badge variant="secondary">Touch Controls</Badge>
                      <Badge variant="secondary">Sound Effects</Badge>
                      <Badge variant="secondary">Score System</Badge>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Game Stats */}
            {gameGenerated && (
              <Card className="border-0 shadow-lg bg-white/60 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Game Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">File Size:</span>
                      <p className="font-medium">2.3 MB</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Load Time:</span>
                      <p className="font-medium">&lt; 3 seconds</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Platform:</span>
                      <p className="font-medium">Web, Mobile</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <p className="font-medium text-green-600">Ready to Play</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                      <Play className="mr-2 h-4 w-4" />
                      Play Game
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
