"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChatInterface } from "@/components/chat-interface"
import { MoodTracker } from "@/components/mood-tracker"
import { UsageAnalytics } from "@/components/usage-analytics"
import { ProfessionalHelp } from "@/components/professional-help"
import { AchievementBadges } from "@/components/achievement-badges"
import { TakeCareAI } from "@/components/takecare-ai"
import { MessageCircle, TrendingUp, BarChart3, Stethoscope, Award, Bot } from "lucide-react"

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat")

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 z-50 border-background bg-popover">
        <div className="container mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl md:text-2xl font-semibold text-foreground text-balance truncate">
                DYNAMITE THERAPY
                <br />
              </h1>
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                Your personal mental wellness companion
              </p>
            </div>
            <div className="flex-shrink-0">
              <AchievementBadges />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-3 md:px-4 py-4 md:py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-4 md:mb-6 h-auto gap-1 p-1">
            <TabsTrigger
              value="chat"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Chat</span>
            </TabsTrigger>
            <TabsTrigger
              value="takecare"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <Bot className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">TakeCare</span>
            </TabsTrigger>
            <TabsTrigger
              value="mood"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <TrendingUp className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Mood</span>
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <BarChart3 className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger
              value="help"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <Stethoscope className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Help</span>
            </TabsTrigger>
            <TabsTrigger
              value="achievements"
              className="flex items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 text-xs md:text-sm"
            >
              <Award className="h-4 w-4 flex-shrink-0" />
              <span className="hidden sm:inline">Badges</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-0">
            <ChatInterface />
          </TabsContent>

          <TabsContent value="takecare" className="mt-0">
            <TakeCareAI />
          </TabsContent>

          <TabsContent value="mood" className="mt-0">
            <MoodTracker />
          </TabsContent>

          <TabsContent value="analytics" className="mt-0">
            <UsageAnalytics />
          </TabsContent>

          <TabsContent value="help" className="mt-0">
            <ProfessionalHelp />
          </TabsContent>

          <TabsContent value="achievements" className="mt-0">
            <div className="max-w-4xl mx-auto">
              <AchievementBadges detailed />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
