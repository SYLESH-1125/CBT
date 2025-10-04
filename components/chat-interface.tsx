"use client"

import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Sparkles, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface CBTResponse {
  acknowledgment: string
  challenge: string
  action: string
  encouragement: string
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hi there! I'm here to support you. How are you feeling today? Feel free to share what's on your mind.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [apiQuotaExceeded, setApiQuotaExceeded] = useState(false)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const processCBTResponse = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: messages
            .filter((m) => m.id !== "welcome")
            .map((m) => ({
              role: m.role,
              content: m.content,
            })),
        }),
      })

      if (response.status === 429) {
        setApiQuotaExceeded(true)
        return "⚠️ API Quota Exceeded: I've reached my daily limit of 250 requests. Please wait 24 hours or upgrade your Google Gemini API plan to continue. In the meantime, I'm still here to listen - feel free to share your thoughts."
      }

      const data = await response.json()

      if (data.error && data.error.includes("quota")) {
        setApiQuotaExceeded(true)
        return "⚠️ API Quota Exceeded: I've reached my daily limit. Please wait 24 hours or upgrade your API plan. I'm still here to support you."
      }

      setApiQuotaExceeded(false)
      return data.response
    } catch (error) {
      console.error("[v0] Chat API error:", error)
      return "I'm here for you. Could you tell me more about what you're experiencing?"
    }
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    const response = await processCBTResponse(userMessage.content)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)

    // Save achievement progress
    saveAchievementProgress("chat_sessions")
  }

  const saveAchievementProgress = (type: string) => {
    const progress = JSON.parse(localStorage.getItem("achievements") || "{}")
    progress[type] = (progress[type] || 0) + 1
    localStorage.setItem("achievements", JSON.stringify(progress))
    window.dispatchEvent(new Event("achievementUpdate"))
  }

  return (
    <Card className="max-w-4xl mx-auto h-[calc(100vh-12rem)] md:h-[calc(100vh-16rem)] h-max w-max">
      <CardHeader className="border-b border-border bg-card p-3 md:p-6">
        <CardTitle className="flex items-center gap-2 text-base md:text-lg flex-wrap">
          <Sparkles className="h-4 w-4 md:h-5 md:w-5 text-primary flex-shrink-0" />
          <span className="flex-1 min-w-0">CBT-Guided Support Chat</span>
          {apiQuotaExceeded && (
            <span className="flex items-center gap-1 text-xs text-destructive font-normal">
              <AlertCircle className="h-3 w-3 md:h-4 md:w-4" />
              <span className="hidden sm:inline">API Limit Reached</span>
            </span>
          )}
        </CardTitle>
      </CardHeader>
      {apiQuotaExceeded && (
        <div className="bg-destructive/10 border-b border-destructive/20 px-3 md:px-4 py-2 md:py-3">
          <p className="text-xs md:text-sm text-destructive">
            <strong>API Quota Exceeded:</strong> Your Google Gemini API has reached its free tier limit of 250 requests
            per day. To continue getting AI responses, please wait 24 hours for the quota to reset or upgrade your API
            plan at{" "}
            <a href="https://ai.google.dev/pricing" target="_blank" rel="noopener noreferrer" className="underline">
              Google AI Pricing
            </a>
          </p>
        </div>
      )}
      <CardContent className="p-0 flex flex-col h-[calc(100%-4rem)] md:h-[calc(100%-5rem)]">
        <ScrollArea ref={scrollRef} className="flex-1 p-3 md:p-4">
          <div className="space-y-3 md:space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-[85%] md:max-w-[80%] rounded-lg px-3 md:px-4 py-2 md:py-3",
                    message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground rounded-lg px-3 md:px-4 py-2 md:py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-primary rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="border-t border-border p-3 md:p-4">
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              placeholder="Share your thoughts or feelings..."
              className="min-h-[50px] md:min-h-[60px] resize-none text-sm md:text-base"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              size="icon"
              className="h-[50px] w-[50px] md:h-[60px] md:w-[60px] flex-shrink-0"
            >
              <Send className="h-4 w-4 md:h-5 md:w-5" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Press Enter to send, Shift+Enter for new line</p>
        </div>
      </CardContent>
    </Card>
  )
}
