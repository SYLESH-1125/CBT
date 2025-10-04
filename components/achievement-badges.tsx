"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Award, Star, Heart, Zap, Target, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  target: number
  current: number
  unlocked: boolean
}

export function AchievementBadges({ detailed = false }: { detailed?: boolean }) {
  const [achievements, setAchievements] = useState<Achievement[]>([])
  const [motivationalNote, setMotivationalNote] = useState("")

  useEffect(() => {
    const updateAchievements = () => {
      const progress = JSON.parse(localStorage.getItem("achievements") || "{}")
      const chatSessions = progress.chat_sessions || 0
      const moodLogs = progress.mood_logs || 0

      const achievementList: Achievement[] = [
        {
          id: "first-chat",
          title: "First Step",
          description: "Started your first conversation",
          icon: <Star className="h-5 w-5" />,
          target: 1,
          current: chatSessions,
          unlocked: chatSessions >= 1,
        },
        {
          id: "chat-warrior",
          title: "Chat Warrior",
          description: "Completed 10 chat sessions",
          icon: <Zap className="h-5 w-5" />,
          target: 10,
          current: chatSessions,
          unlocked: chatSessions >= 10,
        },
        {
          id: "mood-tracker",
          title: "Mood Tracker",
          description: "Logged your mood 7 days in a row",
          icon: <Heart className="h-5 w-5" />,
          target: 7,
          current: moodLogs,
          unlocked: moodLogs >= 7,
        },
        {
          id: "consistency-king",
          title: "Consistency Champion",
          description: "Used the app for 30 days",
          icon: <Target className="h-5 w-5" />,
          target: 30,
          current: moodLogs,
          unlocked: moodLogs >= 30,
        },
        {
          id: "wellness-master",
          title: "Wellness Master",
          description: "Unlocked all achievements",
          icon: <Trophy className="h-5 w-5" />,
          target: 4,
          current: [chatSessions >= 1, chatSessions >= 10, moodLogs >= 7, moodLogs >= 30].filter(Boolean).length,
          unlocked: chatSessions >= 10 && moodLogs >= 30,
        },
      ]

      setAchievements(achievementList)

      // Generate motivational note
      const unlockedCount = achievementList.filter((a) => a.unlocked).length
      const notes = [
        "You're making amazing progress! Keep going!",
        "Every step forward is a victory. Proud of you!",
        "Your commitment to self-care is inspiring!",
        "You're building healthy habits. Well done!",
        "Taking care of your mental health is brave!",
      ]
      setMotivationalNote(notes[unlockedCount % notes.length])
    }

    updateAchievements()
    window.addEventListener("achievementUpdate", updateAchievements)
    return () => window.removeEventListener("achievementUpdate", updateAchievements)
  }, [])

  const unlockedCount = achievements.filter((a) => a.unlocked).length

  if (!detailed) {
    return (
      <div className="flex items-center gap-1 md:gap-2">
        <Award className="h-4 w-4 md:h-5 md:w-5 text-primary" />
        <Badge variant="secondary" className="text-xs md:text-sm">
          {unlockedCount}/{achievements.length}
        </Badge>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="pt-4 md:pt-6 p-4 md:p-6">
          <div className="flex items-center gap-3 mb-2">
            <Award className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base md:text-lg text-foreground">Your Progress</h3>
              <p className="text-xs md:text-sm text-muted-foreground">{motivationalNote}</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs md:text-sm mb-2">
              <span className="text-foreground">Achievements Unlocked</span>
              <span className="font-semibold text-primary">
                {unlockedCount}/{achievements.length}
              </span>
            </div>
            <Progress value={(unlockedCount / achievements.length) * 100} className="h-2" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:gap-4 grid-cols-1 md:grid-cols-2">
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            className={cn("transition-all", achievement.unlocked ? "bg-primary/10 border-primary/30" : "opacity-60")}
          >
            <CardHeader className="p-4 md:p-6">
              <div className="flex items-start justify-between">
                <div
                  className={cn(
                    "p-2 md:p-3 rounded-lg",
                    achievement.unlocked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {achievement.icon}
                </div>
                {achievement.unlocked && (
                  <Badge className="bg-primary text-primary-foreground text-xs">Unlocked!</Badge>
                )}
              </div>
              <CardTitle className="text-sm md:text-base mt-3">{achievement.title}</CardTitle>
              <CardDescription className="text-xs md:text-sm">{achievement.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0">
              <div className="space-y-2">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium text-foreground">
                    {Math.min(achievement.current, achievement.target)}/{achievement.target}
                  </span>
                </div>
                <Progress
                  value={(Math.min(achievement.current, achievement.target) / achievement.target) * 100}
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
