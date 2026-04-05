"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { disasterModules } from "@/lib/data"
import {
  Waves,
  Activity,
  Flame,
  Wind,
  Play,
  BookOpen,
  CheckCircle,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  Waves,
  Activity,
  Flame,
  Wind,
}

export default function ModulesPage() {
  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4">
            Learning Modules
          </Badge>
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            Disaster Preparedness Training
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Explore comprehensive modules on different types of disasters. Learn safety procedures, watch educational videos, and test your knowledge.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {disasterModules.map((module) => {
            const Icon = iconMap[module.icon]
            return (
              <Card
                key={module.id}
                className="group overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${module.color}`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {module.safetySteps.length} Safety Steps
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-xl">{module.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {module.description}
                  </p>

                  {/* Safety Steps Preview */}
                  <div className="mb-6 space-y-2">
                    <h4 className="text-sm font-medium">Key Safety Steps:</h4>
                    {module.safetySteps.slice(0, 3).map((step, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="line-clamp-1">{step}</span>
                      </div>
                    ))}
                    {module.safetySteps.length > 3 && (
                      <p className="text-xs text-muted-foreground">
                        +{module.safetySteps.length - 3} more steps...
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Link href={`/modules/${module.id}`} className="flex-1">
                      <Button className="w-full gap-2">
                        <BookOpen className="h-4 w-4" />
                        Learn More
                      </Button>
                    </Link>
                    <Link href={`/modules/${module.id}#video`}>
                      <Button variant="outline" size="icon">
                        <Play className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h3 className="text-lg font-semibold">Ready to Test Your Knowledge?</h3>
              <p className="text-sm text-muted-foreground">
                Take quizzes after learning each module to reinforce your understanding.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/quiz">
                <Button className="gap-2">
                  Take Quiz
                </Button>
              </Link>
              <Link href="/games">
                <Button variant="outline" className="gap-2">
                  Play Games
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
