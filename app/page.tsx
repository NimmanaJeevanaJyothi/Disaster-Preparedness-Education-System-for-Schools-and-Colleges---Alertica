"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  AlertTriangle,
  BookOpen,
  Gamepad2,
  Video,
  Shield,
  ArrowRight,
  Waves,
  Activity,
  Flame,
  Wind,
} from "lucide-react"
import { disasterModules } from "@/lib/data"

const iconMap: Record<string, React.ElementType> = {
  Waves,
  Activity,
  Flame,
  Wind,
}

const features = [
  {
    icon: BookOpen,
    title: "Interactive Learning",
    description: "Comprehensive modules covering floods, earthquakes, fires, and cyclones with step-by-step safety guides.",
  },
  {
    icon: Gamepad2,
    title: "Educational Games",
    description: "Learn while having fun with Wordle-style word games and safety matching challenges.",
  },
  {
    icon: Video,
    title: "Video Resources",
    description: "Watch curated educational videos explaining disaster safety protocols and procedures.",
  },
  {
    icon: Shield,
    title: "Track Progress",
    description: "Monitor your learning journey with a personal dashboard showing quiz scores and completion rates.",
  },
]

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-32 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <AlertTriangle className="h-4 w-4" />
            Disaster Preparedness Education System
          </div>
          
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Be Prepared.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Stay Safe.
            </span>
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
            ALERTICA empowers students and educators with interactive disaster preparedness training through engaging quizzes, games, and educational content.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/modules">
              <Button size="lg" className="gap-2 text-base">
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/quiz">
              <Button size="lg" variant="outline" className="gap-2 text-base">
                Take a Quiz
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Disaster Types Grid */}
      <section className="border-y border-border bg-card/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
            Learn About Different Disasters
          </h2>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {disasterModules.map((module) => {
              const Icon = iconMap[module.icon]
              return (
                <Link key={module.id} href={`/modules/${module.id}`}>
                  <Card className="group h-full cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                    <CardContent className="flex flex-col items-center p-6 text-center">
                      <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${module.color}`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold">{module.name}</h3>
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {module.description}
                      </p>
                      <span className="mt-4 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Learn More →
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
              Why Choose ALERTICA?
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Our comprehensive platform makes disaster preparedness education engaging and effective.
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="border-border bg-card">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card/50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            Ready to Start Your Safety Journey?
          </h2>
          <p className="mb-8 text-muted-foreground">
            Join thousands of students learning to protect themselves and their communities.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/modules">
              <Button size="lg" className="gap-2">
                Explore Modules
                <BookOpen className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/games">
              <Button size="lg" variant="outline" className="gap-2">
                Play Games
                <Gamepad2 className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
