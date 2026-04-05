"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { matchPairs } from "@/lib/data"
import { cn } from "@/lib/utils"
import { RotateCcw, CheckCircle, Trophy } from "lucide-react"

interface MatchPair {
  disaster: string
  safety: string
}

interface GameItem {
  id: string
  text: string
  type: "disaster" | "safety"
  matched: boolean
  pairId: number
}

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

export function MatchGame() {
  const [disasters, setDisasters] = useState<GameItem[]>([])
  const [safetySteps, setSafetySteps] = useState<GameItem[]>([])
  const [selectedDisaster, setSelectedDisaster] = useState<GameItem | null>(null)
  const [selectedSafety, setSelectedSafety] = useState<GameItem | null>(null)
  const [matchedCount, setMatchedCount] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [wrongMatch, setWrongMatch] = useState(false)

  const initGame = useCallback(() => {
    const disasterItems: GameItem[] = shuffleArray(
      matchPairs.map((pair, index) => ({
        id: `disaster-${index}`,
        text: pair.disaster,
        type: "disaster" as const,
        matched: false,
        pairId: index,
      }))
    )

    const safetyItems: GameItem[] = shuffleArray(
      matchPairs.map((pair, index) => ({
        id: `safety-${index}`,
        text: pair.safety,
        type: "safety" as const,
        matched: false,
        pairId: index,
      }))
    )

    setDisasters(disasterItems)
    setSafetySteps(safetyItems)
    setSelectedDisaster(null)
    setSelectedSafety(null)
    setMatchedCount(0)
    setAttempts(0)
    setIsComplete(false)
  }, [])

  useEffect(() => {
    initGame()
  }, [initGame])

  useEffect(() => {
    if (selectedDisaster && selectedSafety) {
      setAttempts((prev) => prev + 1)

      if (selectedDisaster.pairId === selectedSafety.pairId) {
        // Correct match
        setDisasters((prev) =>
          prev.map((d) => (d.id === selectedDisaster.id ? { ...d, matched: true } : d))
        )
        setSafetySteps((prev) =>
          prev.map((s) => (s.id === selectedSafety.id ? { ...s, matched: true } : s))
        )
        setMatchedCount((prev) => {
          const newCount = prev + 1
          if (newCount === matchPairs.length) {
            setIsComplete(true)
            // Save game result
            const gameResults = JSON.parse(localStorage.getItem("matchResults") || "[]")
            gameResults.push({
              matches: matchPairs.length,
              attempts: attempts + 1,
              date: new Date().toISOString(),
            })
            localStorage.setItem("matchResults", JSON.stringify(gameResults))
          }
          return newCount
        })
        setSelectedDisaster(null)
        setSelectedSafety(null)
      } else {
        // Wrong match
        setWrongMatch(true)
        setTimeout(() => {
          setSelectedDisaster(null)
          setSelectedSafety(null)
          setWrongMatch(false)
        }, 800)
      }
    }
  }, [selectedDisaster, selectedSafety, attempts])

  const handleDisasterClick = (item: GameItem) => {
    if (item.matched || wrongMatch) return
    setSelectedDisaster(item)
  }

  const handleSafetyClick = (item: GameItem) => {
    if (item.matched || wrongMatch) return
    setSelectedSafety(item)
  }

  const accuracy = attempts > 0 ? Math.round((matchedCount / attempts) * 100) : 0

  if (isComplete) {
    return (
      <div className="flex flex-col items-center py-8">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
          <Trophy className="h-10 w-10 text-green-500" />
        </div>
        <h3 className="mb-2 text-2xl font-bold">Perfect Match!</h3>
        <p className="mb-2 text-muted-foreground">
          You completed all {matchPairs.length} matches
        </p>
        <div className="mb-6 flex items-center gap-6 text-center">
          <div>
            <p className="text-2xl font-bold">{attempts}</p>
            <p className="text-sm text-muted-foreground">Attempts</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <p className="text-2xl font-bold">{accuracy}%</p>
            <p className="text-sm text-muted-foreground">Accuracy</p>
          </div>
        </div>
        <Button onClick={initGame} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Play Again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-4">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Matched</p>
            <p className="text-xl font-bold">{matchedCount}/{matchPairs.length}</p>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <p className="text-sm text-muted-foreground">Attempts</p>
            <p className="text-xl font-bold">{attempts}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={initGame} className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>

      {/* Game Board */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Disasters Column */}
        <div className="space-y-3">
          <h4 className="text-center text-sm font-medium text-muted-foreground">
            Disasters
          </h4>
          {disasters.map((item) => (
            <button
              key={item.id}
              onClick={() => handleDisasterClick(item)}
              disabled={item.matched}
              className={cn(
                "flex w-full items-center justify-center rounded-lg border-2 p-4 text-center font-medium transition-all",
                item.matched && "border-green-500/50 bg-green-500/10 text-green-500",
                !item.matched && selectedDisaster?.id === item.id && "border-primary bg-primary/10",
                !item.matched && selectedDisaster?.id !== item.id && "border-border bg-card hover:border-primary/50",
                wrongMatch && selectedDisaster?.id === item.id && "border-red-500 bg-red-500/10"
              )}
            >
              {item.matched && <CheckCircle className="mr-2 h-4 w-4" />}
              {item.text}
            </button>
          ))}
        </div>

        {/* Safety Steps Column */}
        <div className="space-y-3">
          <h4 className="text-center text-sm font-medium text-muted-foreground">
            Safety Actions
          </h4>
          {safetySteps.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSafetyClick(item)}
              disabled={item.matched}
              className={cn(
                "flex w-full items-center justify-center rounded-lg border-2 p-4 text-center font-medium transition-all",
                item.matched && "border-green-500/50 bg-green-500/10 text-green-500",
                !item.matched && selectedSafety?.id === item.id && "border-secondary bg-secondary/10",
                !item.matched && selectedSafety?.id !== item.id && "border-border bg-card hover:border-secondary/50",
                wrongMatch && selectedSafety?.id === item.id && "border-red-500 bg-red-500/10"
              )}
            >
              {item.matched && <CheckCircle className="mr-2 h-4 w-4" />}
              {item.text}
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <p className="text-center text-sm text-muted-foreground">
        Click a disaster on the left, then click its matching safety action on the right
      </p>
    </div>
  )
}
