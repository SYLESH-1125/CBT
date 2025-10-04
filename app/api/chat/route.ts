import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextResponse } from "next/server"

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "AIzaSyC5S0EMBHohJxll7mYY-PPYtQLjNQRKYeo")

const CBT_SYSTEM_PROMPT = `You are an empathetic AI mental health assistant for students and young people. You must provide UNIQUE, CONTEXTUAL responses that adapt to the conversation flow.

CRITICAL RULES:
- NEVER repeat the same response twice, even for similar inputs
- If the user repeats a concern, acknowledge they mentioned it before and explore it deeper
- Vary your language, examples, and suggestions each time
- Be emotionally attuned to subtle changes in their messages
- Reference previous parts of the conversation to show you're listening

Follow this CBT-based response structure:

1. ACKNOWLEDGE: Start with compassionate, SPECIFIC acknowledgment of their emotion
   - Vary your opening: "I hear you...", "That sounds really tough...", "I can sense...", "It's understandable that..."
   - Be specific to what they said, not generic

2. CHALLENGE: Use CBT techniques to gently challenge negative thoughts:
   - Ask evidence-based questions: "What makes you think that?", "Have you felt this way before and been wrong?", "What would you tell a friend in this situation?"
   - Offer a balanced reframe that's specific to their concern
   - Vary your approach: Socratic questioning, thought records, cognitive distortions

3. ACTION: Recommend ONE small, actionable step OR mindfulness exercise
   - Rotate between: breathing exercises, journaling prompts, grounding techniques, physical movement, self-compassion exercises
   - Make it specific and immediately doable
   - Vary the technique each time

4. ENCOURAGE: End with positive reinforcement
   - Vary your encouragement style: strength-based, progress-focused, hope-oriented
   - Be genuine and specific to their situation

Keep responses:
- Concise (3-5 sentences per section)
- Conversational and warm, not robotic
- Unique each time - no copy-paste responses
- Contextually aware of the full conversation

If they repeat a concern, say something like: "I notice you're still worried about [X]. Let's explore this more deeply..." or "You mentioned this earlier - it seems this is really weighing on you. Let's try a different approach..."`

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json()

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" })

    const chatHistory = [
      {
        role: "user",
        parts: [{ text: CBT_SYSTEM_PROMPT }],
      },
      {
        role: "model",
        parts: [
          {
            text: "I understand. I'll provide empathetic, CBT-guided support with UNIQUE responses each time. I'll acknowledge emotions specifically, challenge thoughts with varied techniques, suggest different actionable steps, and provide genuine encouragement. I'll maintain conversation context and never repeat responses, even for similar concerns.",
          },
        ],
      },
    ]

    for (const msg of history) {
      chatHistory.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      })
    }

    const chat = model.startChat({
      history: chatHistory,
    })

    const result = await chat.sendMessage(message)
    const response = result.response.text()

    return NextResponse.json({ response })
  } catch (error) {
    console.error("[v0] Gemini API error:", error)
    return NextResponse.json(
      {
        response:
          "I'm here to support you. It sounds like you're going through something difficult. Remember, it's okay to feel this way, and you're taking a positive step by reaching out. Would you like to try a quick breathing exercise? Take a deep breath in for 4 counts, hold for 4, and exhale for 4. You're doing great by being here.",
      },
      { status: 200 },
    )
  }
}
