"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { wordleWords } from "@/lib/data"
import { cn } from "@/lib/utils"
import { RotateCcw, Delete, Check } from "lucide-react"

type LetterState = "correct" | "present" | "absent" | "empty"

interface LetterGuess {
  letter: string
  state: LetterState
}

const KEYBOARD_ROWS = [
  ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
  ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "BACKSPACE"],
]

export function WordleGame() {
  const [targetWord, setTargetWord] = useState("")
  const [guesses, setGuesses] = useState<LetterGuess[][]>([])
  const [currentGuess, setCurrentGuess] = useState("")
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [usedLetters, setUsedLetters] = useState<Record<string, LetterState>>({})
  const [shake, setShake] = useState(false)

  const initGame = useCallback(() => {
    const randomWord = wordleWords[Math.floor(Math.random() * wordleWords.length)]
    setTargetWord(randomWord)
    setGuesses([])
    setCurrentGuess("")
    setGameOver(false)
    setWon(false)
    setUsedLetters({})
  }, [])

  useEffect(() => {
    initGame()
  }, [initGame])

  const checkGuess = (guess: string): LetterGuess[] => {
    const result: LetterGuess[] = []
    const targetLetters = targetWord.split("")
    const guessLetters = guess.split("")
    const usedIndices: number[] = []

    // First pass: check correct positions
    guessLetters.forEach((letter, index) => {
      if (letter === targetLetters[index]) {
        result[index] = { letter, state: "correct" }
        usedIndices.push(index)
      }
    })

    // Second pass: check present letters
    guessLetters.forEach((letter, index) => {
      if (result[index]) return

      const targetIndex = targetLetters.findIndex(
        (t, i) => t === letter && !usedIndices.includes(i)
      )

      if (targetIndex !== -1) {
        result[index] = { letter, state: "present" }
        usedIndices.push(targetIndex)
      } else {
        result[index] = { letter, state: "absent" }
      }
    })

    return result
  }

  const submitGuess = () => {
    if (currentGuess.length !== 5) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
      return
    }

    const result = checkGuess(currentGuess)
    setGuesses([...guesses, result])

    // Update used letters
    const newUsedLetters = { ...usedLetters }
    result.forEach(({ letter, state }) => {
      if (!newUsedLetters[letter] || state === "correct") {
        newUsedLetters[letter] = state
      } else if (state === "present" && newUsedLetters[letter] !== "correct") {
        newUsedLetters[letter] = state
      }
    })
    setUsedLetters(newUsedLetters)

    if (currentGuess === targetWord) {
      setWon(true)
      setGameOver(true)
      // Save game result
      const gameResults = JSON.parse(localStorage.getItem("wordleResults") || "[]")
      gameResults.push({ won: true, attempts: guesses.length + 1, date: new Date().toISOString() })
      localStorage.setItem("wordleResults", JSON.stringify(gameResults))
    } else if (guesses.length >= 5) {
      setGameOver(true)
      // Save game result
      const gameResults = JSON.parse(localStorage.getItem("wordleResults") || "[]")
      gameResults.push({ won: false, attempts: 6, date: new Date().toISOString() })
      localStorage.setItem("wordleResults", JSON.stringify(gameResults))
    }

    setCurrentGuess("")
  }

  const handleKeyPress = (key: string) => {
    if (gameOver) return

    if (key === "ENTER") {
      submitGuess()
    } else if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1))
    } else if (currentGuess.length < 5 && /^[A-Z]$/.test(key)) {
      setCurrentGuess((prev) => prev + key)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const key = e.key.toUpperCase()
      if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        handleKeyPress(key)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  })

  const getLetterStyle = (state: LetterState) => {
    switch (state) {
      case "correct":
        return "bg-green-500 border-green-500 text-white"
      case "present":
        return "bg-yellow-500 border-yellow-500 text-white"
      case "absent":
        return "bg-muted border-muted text-muted-foreground"
      default:
        return "border-border bg-background"
    }
  }

  const getKeyStyle = (letter: string) => {
    const state = usedLetters[letter]
    if (!state) return "bg-muted hover:bg-muted/80"
    return getLetterStyle(state)
  }

  // Render empty rows for remaining guesses
  const emptyRows = 6 - guesses.length - (gameOver ? 0 : 1)

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Game Board */}
      <div className="flex flex-col gap-2">
        {/* Completed guesses */}
        {guesses.map((guess, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {guess.map((letterGuess, colIndex) => (
              <div
                key={colIndex}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-lg border-2 text-xl font-bold uppercase transition-all sm:h-14 sm:w-14",
                  getLetterStyle(letterGuess.state)
                )}
              >
                {letterGuess.letter}
              </div>
            ))}
          </div>
        ))}

        {/* Current guess */}
        {!gameOver && (
          <div className={cn("flex gap-2", shake && "animate-shake")}>
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-lg border-2 text-xl font-bold uppercase transition-all sm:h-14 sm:w-14",
                  currentGuess[index] ? "border-primary bg-primary/10" : "border-border bg-background"
                )}
              >
                {currentGuess[index] || ""}
              </div>
            ))}
          </div>
        )}

        {/* Empty rows */}
        {Array.from({ length: emptyRows }).map((_, rowIndex) => (
          <div key={`empty-${rowIndex}`} className="flex gap-2">
            {Array.from({ length: 5 }).map((_, colIndex) => (
              <div
                key={colIndex}
                className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-border bg-background sm:h-14 sm:w-14"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Game Over Message */}
      {gameOver && (
        <div className="text-center">
          <p className={cn("mb-2 text-lg font-bold", won ? "text-green-500" : "text-red-500")}>
            {won ? "Congratulations!" : "Game Over!"}
          </p>
          <p className="mb-4 text-muted-foreground">
            {won ? `You got it in ${guesses.length} ${guesses.length === 1 ? "try" : "tries"}!` : `The word was ${targetWord}`}
          </p>
          <Button onClick={initGame} className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Play Again
          </Button>
        </div>
      )}

      {/* Keyboard */}
      {!gameOver && (
        <div className="flex flex-col items-center gap-2">
          {KEYBOARD_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-1">
              {row.map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeyPress(key)}
                  className={cn(
                    "flex h-12 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors sm:h-14 sm:px-4",
                    key === "ENTER" || key === "BACKSPACE" ? "px-2 text-xs sm:px-3 sm:text-sm" : "",
                    getKeyStyle(key)
                  )}
                >
                  {key === "BACKSPACE" ? (
                    <Delete className="h-5 w-5" />
                  ) : key === "ENTER" ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    key
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
