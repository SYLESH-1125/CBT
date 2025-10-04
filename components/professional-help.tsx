"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Video, Phone, MessageSquare, Calendar, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function ProfessionalHelp() {
  const [consultationType, setConsultationType] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4 md:space-y-6">
      {submitted && (
        <Alert className="bg-primary/10 border-primary">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <AlertTitle className="text-sm md:text-base">Request Submitted!</AlertTitle>
          <AlertDescription className="text-xs md:text-sm">
            A mental health professional will contact you within 24 hours to schedule your consultation.
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader className="p-4 md:p-6">
          <CardTitle className="text-base md:text-lg">Connect with a Professional</CardTitle>
          <CardDescription className="text-xs md:text-sm">
            Sometimes talking to a licensed therapist or counselor can make all the difference. We're here to help you
            connect.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4 md:p-6">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm md:text-base">
                Full Name
              </Label>
              <Input id="name" placeholder="Enter your name" required className="text-sm md:text-base" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm md:text-base">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                required
                className="text-sm md:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm md:text-base">
                Phone Number
              </Label>
              <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="text-sm md:text-base" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultation-type" className="text-sm md:text-base">
                Preferred Consultation Type
              </Label>
              <Select value={consultationType} onValueChange={setConsultationType} required>
                <SelectTrigger id="consultation-type" className="text-sm md:text-base">
                  <SelectValue placeholder="Select consultation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4" />
                      Video Call
                    </div>
                  </SelectItem>
                  <SelectItem value="phone">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone Call
                    </div>
                  </SelectItem>
                  <SelectItem value="chat">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Text Chat
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="concern" className="text-sm md:text-base">
                What would you like to discuss?
              </Label>
              <Textarea
                id="concern"
                placeholder="Share what's been on your mind (optional but helpful for matching you with the right professional)"
                className="min-h-[80px] md:min-h-[100px] text-sm md:text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability" className="text-sm md:text-base">
                Preferred Availability
              </Label>
              <Select>
                <SelectTrigger id="availability" className="text-sm md:text-base">
                  <SelectValue placeholder="Select your availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="morning">Morning (8am - 12pm)</SelectItem>
                  <SelectItem value="afternoon">Afternoon (12pm - 5pm)</SelectItem>
                  <SelectItem value="evening">Evening (5pm - 9pm)</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full" size="lg">
              <Calendar className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Request Consultation
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-3">
        <Card>
          <CardHeader className="p-4 md:p-6">
            <Video className="h-6 w-6 md:h-8 md:w-8 text-primary mb-2" />
            <CardTitle className="text-sm md:text-base">Video Sessions</CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <p className="text-xs md:text-sm text-muted-foreground">
              Face-to-face consultations from the comfort of your home
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 md:p-6">
            <Phone className="h-6 w-6 md:h-8 md:w-8 text-primary mb-2" />
            <CardTitle className="text-sm md:text-base">Phone Support</CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <p className="text-xs md:text-sm text-muted-foreground">
              Talk to a professional counselor anytime you need
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-4 md:p-6">
            <MessageSquare className="h-6 w-6 md:h-8 md:w-8 text-primary mb-2" />
            <CardTitle className="text-sm md:text-base">Text Therapy</CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <p className="text-xs md:text-sm text-muted-foreground">Message-based support for ongoing guidance</p>
          </CardContent>
        </Card>
      </div>

      <Alert>
        <AlertTitle className="text-sm md:text-base">Crisis Support</AlertTitle>
        <AlertDescription className="text-xs md:text-sm">
          If you're experiencing a mental health emergency, please call the National Suicide Prevention Lifeline at{" "}
          <strong>988</strong> or text "HELLO" to <strong>741741</strong> for immediate support.
        </AlertDescription>
      </Alert>
    </div>
  )
}
