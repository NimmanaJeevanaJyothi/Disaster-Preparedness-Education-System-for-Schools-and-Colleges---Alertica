"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { WordleGame } from "@/components/games/wordle-game"
import { MatchGame } from "@/components/games/match-game"
import { Gamepad2, Type, Puzzle } from "lucide-react"

export default function GamesPage() {
  const [activeTab, setActiveTab] = useState("wordle")

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4">
            <Gamepad2 className="mr-1 h-3 w-3" />
            Mini Games
          </Badge>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            Learn Through Play
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Reinforce your disaster preparedness knowledge with fun interactive games. Challenge yourself with word puzzles and safety matching.
          </p>
        </div>

        {/* Game Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8 grid w-full grid-cols-2">
            <TabsTrigger value="wordle" className="gap-2">
              <Type className="h-4 w-4" />
              Disaster Wordle
            </TabsTrigger>
            <TabsTrigger value="match" className="gap-2">
              <Puzzle className="h-4 w-4" />
              Safety Match
            </TabsTrigger>
          </TabsList>

          <TabsContent value="wordle">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Type className="h-5 w-5 text-primary" />
                  Disaster Wordle
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Guess the 5-letter disaster-related word in 6 tries. Green means correct position, yellow means wrong position, gray means not in word.
                </p>
              </CardHeader>
              <CardContent>
                <WordleGame />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="match">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Puzzle className="h-5 w-5 text-primary" />
                  Safety Match
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Match each disaster type with its corresponding safety action. Click on a disaster, then click on the matching safety step.
                </p>
              </CardHeader>
              <CardContent>
                <MatchGame />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
