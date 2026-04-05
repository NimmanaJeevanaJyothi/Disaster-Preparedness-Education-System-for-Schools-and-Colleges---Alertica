"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { disasterModules } from "@/lib/data"
import {
  LayoutDashboard,
  Trophy,
  Target,
  Gamepad2,
  BookOpen,
  TrendingUp,
  Waves,
  Activity,
  Flame,
  Wind,
  RotateCcw,
} from "lucide-react"
import Link from "next/link"

const iconMap: Record<string, React.ElementType> = {
  Waves,
  Activity,
  Flame,
  Wind,
}

interface QuizResult {
  disasterId: string
  score: number
  totalQuestions: number
  date: string
}

interface WordleResult {
  won: boolean
  attempts: number
  date: string
}

interface MatchResult {
  matches: number
  attempts: number
  date: string
}

export default function DashboardPage() {
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const [wordleResults, setWordleResults] = useState<WordleResult[]>([])
  const [matchResults, setMatchResults] = useState<MatchResult[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const storedQuizResults = JSON.parse(localStorage.getItem("quizResults") || "[]")
    const storedWordleResults = JSON.parse(localStorage.getItem("wordleResults") || "[]")
    const storedMatchResults = JSON.parse(localStorage.getItem("matchResults") || "[]")

    setQuizResults(storedQuizResults)
    setWordleResults(storedWordleResults)
    setMatchResults(storedMatchResults)
    setIsLoaded(true)
  }, [])

  const clearAllData = () => {
    localStorage.removeItem("quizResults")
    localStorage.removeItem("wordleResults")
    localStorage.removeItem("matchResults")
    setQuizResults([])
    setWordleResults([])
    setMatchResults([])
  }

  // Calculate stats
  const totalQuizzesTaken = quizResults.length
  const uniqueDisastersTaken = [...new Set(quizResults.map((r) => r.disasterId))].length
  const totalQuestionsAnswered = quizResults.reduce((acc, r) => acc + r.totalQuestions, 0)
  const totalCorrectAnswers = quizResults.reduce((acc, r) => acc + r.score, 0)
  const overallQuizAccuracy = totalQuestionsAnswered > 0 ? Math.round((totalCorrectAnswers / totalQuestionsAnswered) * 100) : 0

  const wordleGamesPlayed = wordleResults.length
  const wordleWins = wordleResults.filter((r) => r.won).length
  const wordleWinRate = wordleGamesPlayed > 0 ? Math.round((wordleWins / wordleGamesPlayed) * 100) : 0

  const matchGamesPlayed = matchResults.length
  const averageMatchAccuracy = matchGamesPlayed > 0
    ? Math.round(matchResults.reduce((acc, r) => acc + (r.matches / r.attempts) * 100, 0) / matchGamesPlayed)
    : 0

  const completionProgress = Math.round((uniqueDisastersTaken / disasterModules.length) * 100)

  // Get best scores per disaster
  const bestScores = disasterModules.map((module) => {
    const moduleResults = quizResults.filter((r) => r.disasterId === module.id)
    const bestResult = moduleResults.reduce<QuizResult | null>((best, current) => {
      const currentPercent = (current.score / current.totalQuestions) * 100
      const bestPercent = best ? (best.score / best.totalQuestions) * 100 : -1
      return currentPercent > bestPercent ? current : best
    }, null)

    return {
      module,
      bestResult,
      attempts: moduleResults.length,
    }
  })

  if (!isLoaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge variant="outline" className="mb-2">
              <LayoutDashboard className="mr-1 h-3 w-3" />
              Progress Dashboard
            </Badge>
            <h1 className="text-3xl font-bold">Your Learning Journey</h1>
          </div>
          <Button variant="outline" size="sm" onClick={clearAllData} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset Progress
          </Button>
        </div>

        {/* Overview Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalQuizzesTaken}</p>
                <p className="text-sm text-muted-foreground">Quizzes Taken</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                <Target className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{overallQuizAccuracy}%</p>
                <p className="text-sm text-muted-foreground">Quiz Accuracy</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10">
                <Gamepad2 className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{wordleGamesPlayed + matchGamesPlayed}</p>
                <p className="text-sm text-muted-foreground">Games Played</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Trophy className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{wordleWinRate}%</p>
                <p className="text-sm text-muted-foreground">Wordle Win Rate</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Module Completion */}
        <Card className="mb-8 border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Module Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Overall Progress</span>
                <span className="font-medium">{completionProgress}%</span>
              </div>
              <Progress value={completionProgress} className="h-3" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {bestScores.map(({ module, bestResult, attempts }) => {
                const Icon = iconMap[module.icon]
                const percentage = bestResult
                  ? Math.round((bestResult.score / bestResult.totalQuestions) * 100)
                  : 0

                return (
                  <div
                    key={module.id}
                    className="flex items-center gap-4 rounded-lg border border-border bg-muted/50 p-4"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${module.color}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{module.name}</h4>
                        {bestResult && (
                          <Badge variant={percentage >= 70 ? "default" : "secondary"}>
                            {percentage}%
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {attempts > 0 ? `${attempts} ${attempts === 1 ? "attempt" : "attempts"}` : "Not started"}
                      </p>
                      {bestResult && (
                        <Progress value={percentage} className="mt-2 h-1.5" />
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Games Stats */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Wordle Stats */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-lg">Disaster Wordle</span>
                </span>
                <Link href="/games">
                  <Button variant="outline" size="sm">Play</Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {wordleGamesPlayed > 0 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">{wordleGamesPlayed}</p>
                      <p className="text-xs text-muted-foreground">Played</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">{wordleWins}</p>
                      <p className="text-xs text-muted-foreground">Won</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">{wordleWinRate}%</p>
                      <p className="text-xs text-muted-foreground">Win Rate</p>
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-muted-foreground">Win Rate</p>
                    <Progress value={wordleWinRate} className="h-2" />
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="mb-4 text-muted-foreground">No games played yet</p>
                  <Link href="/games">
                    <Button>Start Playing</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Match Stats */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-lg">Safety Match</span>
                </span>
                <Link href="/games">
                  <Button variant="outline" size="sm">Play</Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {matchGamesPlayed > 0 ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">{matchGamesPlayed}</p>
                      <p className="text-xs text-muted-foreground">Played</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">
                        {matchResults.reduce((acc, r) => acc + r.matches, 0)}
                      </p>
                      <p className="text-xs text-muted-foreground">Matches</p>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="text-xl font-bold">{averageMatchAccuracy}%</p>
                      <p className="text-xs text-muted-foreground">Accuracy</p>
                    </div>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-muted-foreground">Average Accuracy</p>
                    <Progress value={averageMatchAccuracy} className="h-2" />
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="mb-4 text-muted-foreground">No games played yet</p>
                  <Link href="/games">
                    <Button>Start Playing</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Empty State */}
        {totalQuizzesTaken === 0 && wordleGamesPlayed === 0 && matchGamesPlayed === 0 && (
          <Card className="mt-8 border-primary/30 bg-primary/5">
            <CardContent className="py-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Start Your Journey</h3>
              <p className="mb-6 text-muted-foreground">
                Take quizzes and play games to track your progress here.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/modules">
                  <Button className="gap-2">
                    <BookOpen className="h-4 w-4" />
                    Learn Modules
                  </Button>
                </Link>
                <Link href="/quiz">
                  <Button variant="outline" className="gap-2">
                    <Target className="h-4 w-4" />
                    Take Quiz
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
