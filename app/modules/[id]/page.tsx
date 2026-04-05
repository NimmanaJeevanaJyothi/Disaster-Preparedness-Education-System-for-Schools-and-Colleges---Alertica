"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { disasterModules, quizQuestions } from "@/lib/data"
import {
  Waves,
  Activity,
  Flame,
  Wind,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  Play,
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  Waves,
  Activity,
  Flame,
  Wind,
}

interface ModulePageProps {
  params: Promise<{ id: string }>
}

export default function ModulePage({ params }: ModulePageProps) {
  const { id } = use(params)
  const module = disasterModules.find((m) => m.id === id)

  if (!module) {
    notFound()
  }

  const Icon = iconMap[module.icon]
  const moduleQuestions = quizQuestions.filter((q) => q.disasterId === id)

  return (
    <div className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Back Button */}
        <Link href="/modules" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to Modules
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${module.color}`}>
            <Icon className="h-10 w-10 text-white" />
          </div>
          <div>
            <Badge variant="outline" className="mb-2">
              Learning Module
            </Badge>
            <h1 className="text-3xl font-bold sm:text-4xl">{module.name}</h1>
          </div>
        </div>

        {/* Description */}
        <Card className="mb-8 border-border bg-card">
          <CardHeader>
            <CardTitle>About {module.name}s</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{module.description}</p>
          </CardContent>
        </Card>

        {/* Safety Steps */}
        <Card className="mb-8 border-border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              Safety Steps
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {module.safetySteps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-lg border border-border bg-muted/50 p-4 transition-colors hover:bg-muted"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {index + 1}
                  </div>
                  <p className="pt-1 text-foreground">{step}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Video Section */}
        <Card id="video" className="mb-8 border-border bg-card scroll-mt-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5 text-primary" />
              Educational Video
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video overflow-hidden rounded-lg">
              <iframe
                src={`https://www.youtube.com/embed/${module.videoId}`}
                title={module.videoTitle}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              {module.videoTitle}
            </p>
          </CardContent>
        </Card>

        {/* Quiz CTA */}
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <HelpCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Test Your Knowledge</h3>
                <p className="text-sm text-muted-foreground">
                  {moduleQuestions.length} questions available for {module.name}
                </p>
              </div>
            </div>
            <Link href={`/quiz?disaster=${module.id}`}>
              <Button className="gap-2">
                Take Quiz
                <ArrowLeft className="h-4 w-4 rotate-180" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
