"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Smile, Meh, Frown, Calendar, TrendingUp, Activity } from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

interface MoodEntry {
  date: string
  anxiety: number
  mood: number
  timestamp: number
}

export function MoodTracker() {
  const [anxietyLevel, setAnxietyLevel] = useState([5])
  const [moodLevel, setMoodLevel] = useState([5])
  const [moodHistory, setMoodHistory] = useState<MoodEntry[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("moodHistory")
    if (saved) {
      setMoodHistory(JSON.parse(saved))
    }
  }, [])

  const saveMood = () => {
    const entry: MoodEntry = {
      date: new Date().toLocaleDateString(),
      anxiety: anxietyLevel[0],
      mood: moodLevel[0],
      timestamp: Date.now(),
    }

    const updated = [...moodHistory, entry].slice(-30)
    setMoodHistory(updated)
    localStorage.setItem("moodHistory", JSON.stringify(updated))

    const progress = JSON.parse(localStorage.getItem("achievements") || "{}")
    progress.mood_logs = (progress.mood_logs || 0) + 1
    localStorage.setItem("achievements", JSON.stringify(progress))
    window.dispatchEvent(new Event("achievementUpdate"))

    setAnxietyLevel([5])
    setMoodLevel([5])
  }

  const getMoodIcon = (level: number) => {
    if (level <= 3) return <Frown className="h-6 w-6 text-destructive" />
    if (level <= 7) return <Meh className="h-6 w-6 text-muted-foreground" />
    return <Smile className="h-6 w-6 text-primary" />
  }

  const chartData = moodHistory.slice(-14).map((entry) => ({
    date: entry.date.split("/").slice(0, 2).join("/"),
    anxiety: entry.anxiety,
    calmness: 10 - entry.anxiety,
    mood: entry.mood,
  }))

  const avgMood =
    chartData.length > 0 ? (chartData.reduce((sum, d) => sum + d.mood, 0) / chartData.length).toFixed(1) : "0"
  const avgAnxiety =
    chartData.length > 0 ? (chartData.reduce((sum, d) => sum + d.anxiety, 0) / chartData.length).toFixed(1) : "0"

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#E5DDD5] border border-[#D4C4B0] rounded-2xl p-4 shadow-lg">
          <p className="font-bold text-[#6B5B4F] mb-2 text-base">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm flex items-center gap-2 mb-1">
              <span
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: entry.color,
                }}
              />
              <span className="text-[#8B7B6F] font-medium">{entry.name}:</span>
              <span className="font-bold text-base" style={{ color: entry.color }}>
                {entry.value}
              </span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const CustomDot = (props: any) => {
    const { cx, cy, fill } = props
    return (
      <g>
        <circle cx={cx} cy={cy} r={8} fill={fill} opacity={0.3} />
        <circle cx={cx} cy={cy} r={5} fill={fill} stroke="white" strokeWidth={2} />
      </g>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4 md:space-y-6">
      <Card className="bg-white border-[#E5DDD5] shadow-lg">
        <CardHeader className="p-4 md:p-6">
          <CardTitle className="flex items-center gap-2 text-base md:text-lg text-[#2C2416]">
            <Calendar className="h-4 w-4 md:h-5 md:w-5 text-[#8B7355]" />
            Daily Check-In
          </CardTitle>
          <CardDescription className="text-xs md:text-sm text-[#8B7B6F]">
            Track your mood and anxiety levels to identify patterns
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm md:text-base text-[#2C2416]">How anxious do you feel? (1-10)</Label>
                <span className="text-xl md:text-2xl font-semibold text-[#8B7355]">{anxietyLevel[0]}</span>
              </div>
              <Slider
                value={anxietyLevel}
                onValueChange={setAnxietyLevel}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-[#8B7B6F] mt-1">
                <span>Calm</span>
                <span>Very Anxious</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-sm md:text-base text-[#2C2416]">How is your mood? (1-10)</Label>
                <div className="flex items-center gap-2">
                  {getMoodIcon(moodLevel[0])}
                  <span className="text-xl md:text-2xl font-semibold text-[#8B7355]">{moodLevel[0]}</span>
                </div>
              </div>
              <Slider value={moodLevel} onValueChange={setMoodLevel} min={1} max={10} step={1} className="w-full" />
              <div className="flex justify-between text-xs text-[#8B7B6F] mt-1">
                <span>Low</span>
                <span>Great</span>
              </div>
            </div>
          </div>

          <Button onClick={saveMood} className="w-full bg-[#8B7355] hover:bg-[#6B5B4F]" size="lg">
            Save Today's Entry
          </Button>
        </CardContent>
      </Card>

      {chartData.length > 0 && (
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <Card className="bg-white border-[#E5DDD5] shadow-lg">
            <CardHeader className="pb-2 md:pb-3 p-3 md:p-6">
              <CardTitle className="text-sm md:text-lg flex items-center gap-2 text-[#2C2416]">
                <Smile className="h-4 w-4 md:h-5 md:w-5 text-[#8B7355]" />
                <span className="hidden sm:inline">Average Mood</span>
                <span className="sm:hidden">Mood</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 md:p-6 pt-0">
              <div className="text-2xl md:text-4xl font-bold text-[#8B7355]">{avgMood}/10</div>
              <p className="text-xs md:text-sm text-[#8B7B6F] mt-1">Last 14 days</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-[#E5DDD5] shadow-lg">
            <CardHeader className="pb-2 md:pb-3 p-3 md:p-6">
              <CardTitle className="text-sm md:text-lg flex items-center gap-2 text-[#2C2416]">
                <Activity className="h-4 w-4 md:h-5 md:w-5 text-[#8B7355]" />
                <span className="hidden sm:inline">Average Anxiety</span>
                <span className="sm:hidden">Anxiety</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 md:p-6 pt-0">
              <div className="text-2xl md:text-4xl font-bold text-[#8B7355]">{avgAnxiety}/10</div>
              <p className="text-xs md:text-sm text-[#8B7B6F] mt-1">Last 14 days</p>
            </CardContent>
          </Card>
        </div>
      )}

      {chartData.length > 0 && (
        <Card className="bg-white border-[#E5DDD5] shadow-lg overflow-hidden">
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg text-[#2C2416]">
              <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-[#8B7355]" />
              Mood & Calmness Trends
            </CardTitle>
            <CardDescription className="text-xs md:text-sm text-[#8B7B6F]">
              Your emotional journey over the past two weeks
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 md:pt-6 p-3 md:p-6">
            <ResponsiveContainer width="100%" height={300} className="md:h-[400px]">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorCalmness" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fb923c" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#fb923c" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DDD5" opacity={0.5} />
                <XAxis
                  dataKey="date"
                  stroke="#6B5B4F"
                  tick={{ fill: "#6B5B4F", fontSize: 14, fontWeight: 600 }}
                  tickLine={{ stroke: "#E5DDD5" }}
                  axisLine={{ stroke: "#E5DDD5" }}
                  dy={10}
                />
                <YAxis
                  stroke="#6B5B4F"
                  tick={{ fill: "#6B5B4F", fontSize: 14, fontWeight: 600 }}
                  tickLine={{ stroke: "#E5DDD5" }}
                  axisLine={{ stroke: "#E5DDD5" }}
                  domain={[0, 10]}
                  dx={-5}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#8B7355", strokeWidth: 2 }} />
                <Legend
                  wrapperStyle={{ paddingTop: "20px", fontSize: "15px", fontWeight: 700 }}
                  iconType="circle"
                  iconSize={14}
                />
                <Area
                  type="monotone"
                  dataKey="mood"
                  stroke="#14b8a6"
                  strokeWidth={4}
                  fill="url(#colorMood)"
                  name="Mood"
                  animationDuration={1500}
                  dot={<CustomDot fill="#14b8a6" />}
                  activeDot={{ r: 8, strokeWidth: 3, stroke: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="calmness"
                  stroke="#fb923c"
                  strokeWidth={4}
                  fill="url(#colorCalmness)"
                  name="Calmness"
                  animationDuration={1500}
                  dot={<CustomDot fill="#fb923c" />}
                  activeDot={{ r: 8, strokeWidth: 3, stroke: "#fff" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {chartData.length > 0 && (
        <Card className="bg-white border-[#E5DDD5] shadow-lg overflow-hidden">
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg text-[#2C2416]">
              <Activity className="h-4 w-4 md:h-5 md:w-5 text-[#EF4444]" />
              Anxiety Levels
            </CardTitle>
            <CardDescription className="text-xs md:text-sm text-[#8B7B6F]">
              Daily anxiety tracking with visual indicators
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 md:pt-6 p-3 md:p-6">
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                <defs>
                  <linearGradient id="anxietyGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#9CA3AF" stopOpacity={0.8} />
                    <stop offset="50%" stopColor="#EF4444" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#FB923C" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5DDD5" opacity={0.5} />
                <XAxis
                  dataKey="date"
                  stroke="#6B5B4F"
                  tick={{ fill: "#6B5B4F", fontSize: 14, fontWeight: 600 }}
                  tickLine={{ stroke: "#E5DDD5" }}
                  axisLine={{ stroke: "#E5DDD5" }}
                  dy={10}
                />
                <YAxis
                  stroke="#6B5B4F"
                  tick={{ fill: "#6B5B4F", fontSize: 14, fontWeight: 600 }}
                  tickLine={{ stroke: "#E5DDD5" }}
                  axisLine={{ stroke: "#E5DDD5" }}
                  domain={[0, 10]}
                  dx={-5}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="anxiety"
                  fill="url(#anxietyGradient)"
                  radius={[8, 8, 0, 0]}
                  name="Anxiety"
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
