"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { disasterModules, quizQuestions, type QuizQuestion } from "@/lib/data"
import {
  Waves,
  Activity,
  Flame,
  Wind,
  CheckCircle,
  XCircle,
  Trophy,
  RotateCcw,
  ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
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

function QuizContent() {
  const searchParams = useSearchParams()
  const initialDisaster = searchParams.get("disaster")

  const [selectedDisaster, setSelectedDisaster] = useState<string | null>(initialDisaster)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [questions, setQuestions] = useState<QuizQuestion[]>([])

  useEffect(() => {
    if (selectedDisaster) {
      const filtered = quizQuestions.filter((q) => q.disasterId === selectedDisaster)
      setQuestions(filtered)
      setCurrentQuestionIndex(0)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setScore(0)
      setIsComplete(false)
    }
  }, [selectedDisaster])

  const currentQuestion = questions[currentQuestionIndex]
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return
    setSelectedAnswer(answerIndex)
    setIsAnswered(true)

    if (answerIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      // Quiz complete - save result
      const result: QuizResult = {
        disasterId: selectedDisaster!,
        score: score + (selectedAnswer === currentQuestion.correctAnswer ? 0 : 0), // Already counted
        totalQuestions: questions.length,
        date: new Date().toISOString(),
      }

      const existingResults = JSON.parse(localStorage.getItem("quizResults") || "[]")
      existingResults.push({
        ...result,
        score: score,
      })
      localStorage.setItem("quizResults", JSON.stringify(existingResults))

      setIsComplete(true)
    }
  }

  const handleRestart = () => {
    setSelectedDisaster(null)
    setCurrentQuestionIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setScore(0)
    setIsComplete(false)
    setQuestions([])
  }

  // Disaster Selection Screen
  if (!selectedDisaster) {
    return (
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-4">
              Quiz System
            </Badge>
            <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
              Test Your Knowledge
            </h1>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Select a disaster type to start the quiz. Each quiz contains multiple-choice questions to test your understanding.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {disasterModules.map((module) => {
              const Icon = iconMap[module.icon]
              const questionCount = quizQuestions.filter((q) => q.disasterId === module.id).length
              return (
                <Card
                  key={module.id}
                  className="cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
                  onClick={() => setSelectedDisaster(module.id)}
                >
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${module.color}`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{module.name} Quiz</h3>
                      <p className="text-sm text-muted-foreground">
                        {questionCount} questions
                      </p>
                    </div>
                    <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground" />
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Quiz Complete Screen
  if (isComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    const module = disasterModules.find((m) => m.id === selectedDisaster)!
    const Icon = iconMap[module.icon]

    return (
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-lg">
          <Card className="border-border bg-card text-center">
            <CardContent className="p-8">
              <div className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full ${percentage >= 70 ? "bg-green-500/20" : percentage >= 50 ? "bg-yellow-500/20" : "bg-red-500/20"}`}>
                <Trophy className={`h-10 w-10 ${percentage >= 70 ? "text-green-500" : percentage >= 50 ? "text-yellow-500" : "text-red-500"}`} />
              </div>

              <h2 className="mb-2 text-2xl font-bold">Quiz Complete!</h2>
              <p className="mb-6 text-muted-foreground">
                {module.name} Safety Quiz
              </p>

              <div className="mb-6 rounded-xl border border-border bg-muted/50 p-6">
                <div className="mb-4 text-5xl font-bold">
                  {score}/{questions.length}
                </div>
                <p className="text-lg font-medium">
                  {percentage}% Correct
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {percentage >= 70 ? "Excellent! You're well prepared!" : percentage >= 50 ? "Good job! Keep learning!" : "Review the module and try again!"}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={handleRestart} variant="outline" className="flex-1 gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Try Another Quiz
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full gap-2">
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Loading state while questions are being loaded
  if (!currentQuestion || questions.length === 0) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  // Quiz Question Screen
  const module = disasterModules.find((m) => m.id === selectedDisaster)!
  const Icon = iconMap[module.icon]

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${module.color}`}>
              <Icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">{module.name} Quiz</h2>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </p>
            </div>
          </div>
          <Badge variant="secondary">
            Score: {score}
          </Badge>
        </div>

        {/* Progress */}
        <Progress value={progress} className="mb-8 h-2" />

        {/* Question Card */}
        <Card className="mb-6 border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg leading-relaxed">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = index === currentQuestion.correctAnswer
              const isSelected = index === selectedAnswer

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={isAnswered}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-all",
                    !isAnswered && "hover:border-primary/50 hover:bg-muted/50",
                    isAnswered && isCorrect && "border-green-500 bg-green-500/10",
                    isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500/10",
                    !isAnswered && isSelected && "border-primary bg-primary/10"
                  )}
                >
                  <div className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium",
                    isAnswered && isCorrect && "border-green-500 bg-green-500 text-white",
                    isAnswered && isSelected && !isCorrect && "border-red-500 bg-red-500 text-white",
                    !isAnswered && "border-muted-foreground/30"
                  )}>
                    {isAnswered && isCorrect ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : isAnswered && isSelected && !isCorrect ? (
                      <XCircle className="h-5 w-5" />
                    ) : (
                      String.fromCharCode(65 + index)
                    )}
                  </div>
                  <span className={cn(
                    isAnswered && isCorrect && "font-medium text-green-500",
                    isAnswered && isSelected && !isCorrect && "text-red-500"
                  )}>
                    {option}
                  </span>
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Next Button */}
        {isAnswered && (
          <Button onClick={handleNext} className="w-full gap-2">
            {currentQuestionIndex < questions.length - 1 ? (
              <>
                Next Question
                <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              "See Results"
            )}
          </Button>
        )}
      </div>
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <QuizContent />
    </Suspense>
  )
}
