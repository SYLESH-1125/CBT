"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Smartphone, Clock, TrendingDown, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface UsageData {
  app: string
  hours: number
  color: string
}

export function UsageAnalytics() {
  const [weeklyUsage, setWeeklyUsage] = useState<{ day: string; hours: number }[]>([])
  const [appUsage, setAppUsage] = useState<UsageData[]>([])
  const [insights, setInsights] = useState<string[]>([])

  useEffect(() => {
    // Simulate usage data (in a real app, this would come from device APIs)
    const mockWeeklyData = [
      { day: "Mon", hours: 5.2 },
      { day: "Tue", hours: 6.8 },
      { day: "Wed", hours: 7.5 },
      { day: "Thu", hours: 6.2 },
      { day: "Fri", hours: 8.1 },
      { day: "Sat", hours: 9.3 },
      { day: "Sun", hours: 7.8 },
    ]

    const mockAppData: UsageData[] = [
      { app: "Social Media", hours: 3.5, color: "hsl(var(--chart-1))" },
      { app: "Entertainment", hours: 2.8, color: "hsl(var(--chart-2))" },
      { app: "Productivity", hours: 1.2, color: "hsl(var(--chart-3))" },
      { app: "Games", hours: 1.8, color: "hsl(var(--chart-4))" },
      { app: "Other", hours: 1.4, color: "hsl(var(--chart-5))" },
    ]

    setWeeklyUsage(mockWeeklyData)
    setAppUsage(mockAppData)

    // Generate insights
    const totalHours = mockWeeklyData.reduce((sum, day) => sum + day.hours, 0)
    const avgHours = totalHours / 7
    const socialMediaHours = mockAppData[0].hours

    const generatedInsights = []
    if (avgHours > 6) {
      generatedInsights.push("Your daily screen time is above average. Consider setting app limits.")
    }
    if (socialMediaHours > 3) {
      generatedInsights.push("High social media usage may increase anxiety. Try mindful scrolling breaks.")
    }
    generatedInsights.push("Weekend usage is higher. Plan offline activities to balance screen time.")

    setInsights(generatedInsights)
  }, [])

  const totalScreenTime = weeklyUsage.reduce((sum, day) => sum + day.hours, 0)
  const avgDailyTime = (totalScreenTime / 7).toFixed(1)

  return (
    <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
      <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4 md:p-6">
            <CardTitle className="text-sm font-medium">Total Screen Time</CardTitle>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <div className="text-xl md:text-2xl font-bold text-primary">{totalScreenTime.toFixed(1)}h</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4 md:p-6">
            <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <div className="text-xl md:text-2xl font-bold text-primary">{avgDailyTime}h</div>
            <p className="text-xs text-muted-foreground">Per day</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4 md:p-6">
            <CardTitle className="text-sm font-medium">Top Category</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <div className="text-lg md:text-2xl font-bold text-primary truncate">{appUsage[0]?.app}</div>
            <p className="text-xs text-muted-foreground">{appUsage[0]?.hours}h this week</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="p-4 md:p-6">
          <CardTitle className="text-base md:text-lg">Weekly Screen Time</CardTitle>
          <CardDescription className="text-xs md:text-sm">Your daily phone usage over the past week</CardDescription>
        </CardHeader>
        <CardContent className="p-3 md:p-6">
          <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
            <BarChart data={weeklyUsage} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="day"
                stroke="hsl(var(--foreground))"
                style={{ fontSize: "14px", fontWeight: 600 }}
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
                stroke="hsl(var(--foreground))"
                style={{ fontSize: "14px", fontWeight: 600 }}
                tick={{ fill: "hsl(var(--foreground))" }}
                label={{
                  value: "Hours",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: "14px", fontWeight: 600 },
                }}
              />
              <Tooltip
                cursor={{ fill: "hsl(var(--accent))", opacity: 0.1 }}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  padding: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
                labelStyle={{
                  color: "hsl(var(--foreground))",
                  fontWeight: 600,
                  fontSize: "14px",
                  marginBottom: "4px",
                }}
                itemStyle={{
                  color: "hsl(var(--primary))",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
                formatter={(value: number) => [`${value} hours`, "Screen Time"]}
              />
              <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="text-base md:text-lg">Usage by Category</CardTitle>
            <CardDescription className="text-xs md:text-sm">How you spend your screen time</CardDescription>
          </CardHeader>
          <CardContent className="p-3 md:p-6">
            <ResponsiveContainer width="100%" height={250} className="md:h-[300px]">
              <PieChart>
                <Pie
                  data={appUsage}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ app, hours, cx, cy, midAngle, innerRadius, outerRadius }) => {
                    const RADIAN = Math.PI / 180
                    const radius = outerRadius + 25
                    const x = cx + radius * Math.cos(-midAngle * RADIAN)
                    const y = cy + radius * Math.sin(-midAngle * RADIAN)
                    return (
                      <text
                        x={x}
                        y={y}
                        fill="hsl(var(--foreground))"
                        textAnchor={x > cx ? "start" : "end"}
                        dominantBaseline="central"
                        style={{ fontSize: "13px", fontWeight: 600 }}
                      >
                        {`${app}: ${hours}h`}
                      </text>
                    )
                  }}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="hours"
                >
                  {appUsage.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    padding: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                  itemStyle={{
                    color: "hsl(var(--foreground))",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                  formatter={(value: number) => `${value} hours`}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="text-base md:text-lg">Insights & Recommendations</CardTitle>
            <CardDescription className="text-xs md:text-sm">Personalized tips based on your usage</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 p-4 md:p-6">
            {insights.map((insight, index) => (
              <Alert key={index}>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs md:text-sm">{insight}</AlertDescription>
              </Alert>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
