"use client"

import { useState, useRef, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, ContactShadows, Float, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing"
import { useSpring, animated, config } from "@react-spring/three"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, MicOff, Volume2, VolumeX, AlertCircle } from "lucide-react"
import type * as THREE from "three"
import { cn } from "@/lib/utils"

function ProfessionalRobot({ isListening, isSpeaking }: { isListening: boolean; isSpeaking: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const leftEyeRef = useRef<THREE.Mesh>(null)
  const rightEyeRef = useRef<THREE.Mesh>(null)

  // Smooth spring animations for state changes
  const { scale, headRotation } = useSpring({
    scale: isListening ? 1.1 : isSpeaking ? 1.05 : 1,
    headRotation: isListening ? 0.2 : isSpeaking ? -0.15 : 0,
    config: config.wobbly,
  })

  // Continuous animations
  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (groupRef.current) {
      // Gentle floating/breathing
      groupRef.current.position.y = Math.sin(time * 0.8) * 0.1
    }

    if (headRef.current) {
      // Natural head movements
      headRef.current.rotation.y = Math.sin(time * 0.5) * 0.1
      headRef.current.rotation.x = Math.sin(time * 0.3) * 0.05
    }

    // Eye blinking
    if (leftEyeRef.current && rightEyeRef.current) {
      const blink = Math.sin(time * 0.4) > 0.95 ? 0.1 : 1
      leftEyeRef.current.scale.y = blink
      rightEyeRef.current.scale.y = blink
    }
  })

  const eyeColor = isListening ? "#fbbf24" : isSpeaking ? "#22c55e" : "#3b82f6"

  return (
    <animated.group ref={groupRef} scale={scale}>
      {/* Sparkles effect when active */}
      {(isListening || isSpeaking) && (
        <Sparkles count={50} scale={4} size={3} speed={0.4} color={eyeColor} opacity={0.6} />
      )}

      {/* Body - smooth organic shape */}
      <mesh position={[0, 0, 0]} castShadow>
        <capsuleGeometry args={[0.8, 1.2, 32, 64]} />
        <meshStandardMaterial
          color="#14b8a6"
          metalness={0.6}
          roughness={0.2}
          envMapIntensity={1.5}
          emissive="#0d9488"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Chest glow - heart area */}
      <mesh position={[0, 0.3, 0.82]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial
          color="#fb7185"
          emissive="#fb7185"
          emissiveIntensity={1.2}
          metalness={0.3}
          roughness={0.3}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Head group */}
      <animated.group ref={headRef} position={[0, 1.5, 0]} rotation-z={headRotation}>
        {/* Main head - smooth sphere */}
        <mesh castShadow>
          <sphereGeometry args={[0.75, 64, 64]} />
          <meshStandardMaterial
            color="#0d9488"
            metalness={0.7}
            roughness={0.15}
            envMapIntensity={2}
            emissive="#0d9488"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Face plate - glossy surface */}
        <mesh position={[0, 0, 0.68]}>
          <circleGeometry args={[0.6, 64]} />
          <meshPhysicalMaterial
            color="#f0fdfa"
            metalness={0.1}
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
            reflectivity={0.9}
          />
        </mesh>

        {/* Left eye - large and expressive */}
        <group position={[-0.25, 0.15, 0.7]}>
          {/* Eye white */}
          <mesh castShadow>
            <sphereGeometry args={[0.18, 32, 32]} />
            <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.2} />
          </mesh>
          {/* Iris */}
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={1.5} metalness={0.5} />
          </mesh>
          {/* Pupil */}
          <mesh ref={leftEyeRef} position={[0, 0, 0.18]}>
            <sphereGeometry args={[0.06, 32, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          {/* Eye shine - multiple highlights */}
          <mesh position={[0.06, 0.06, 0.2]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
          <mesh position={[-0.04, 0.08, 0.19]}>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
        </group>

        {/* Right eye - large and expressive */}
        <group position={[0.25, 0.15, 0.7]}>
          {/* Eye white */}
          <mesh castShadow>
            <sphereGeometry args={[0.18, 32, 32]} />
            <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.2} />
          </mesh>
          {/* Iris */}
          <mesh position={[0, 0, 0.12]}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={1.5} metalness={0.5} />
          </mesh>
          {/* Pupil */}
          <mesh ref={rightEyeRef} position={[0, 0, 0.18]}>
            <sphereGeometry args={[0.06, 32, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          {/* Eye shine - multiple highlights */}
          <mesh position={[0.06, 0.06, 0.2]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
          <mesh position={[-0.04, 0.08, 0.19]}>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
          </mesh>
        </group>

        {/* Smile - curved and friendly */}
        <mesh position={[0, -0.15, 0.7]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.28, 0.04, 16, 64, Math.PI]} />
          <meshStandardMaterial color="#fb7185" emissive="#fb7185" emissiveIntensity={0.8} metalness={0.3} />
        </mesh>

        {/* Cheeks - soft blush */}
        <mesh position={[-0.45, -0.05, 0.55]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#fda4af" transparent opacity={0.8} emissive="#fda4af" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.45, -0.05, 0.55]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial color="#fda4af" transparent opacity={0.8} emissive="#fda4af" emissiveIntensity={0.5} />
        </mesh>

        {/* Antenna with glowing orb */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 16]} />
          <meshStandardMaterial color="#0d9488" metalness={0.9} roughness={0.1} />
        </mesh>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={[0, 1.1, 0]}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial
              color={eyeColor}
              emissive={eyeColor}
              emissiveIntensity={2}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
        </Float>
      </animated.group>

      {/* Arms - rounded and smooth */}
      <group position={[-0.85, 0.5, 0]} rotation={[0, 0, -0.4]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.12, 0.6, 16, 32]} />
          <meshStandardMaterial color="#0d9488" metalness={0.6} roughness={0.2} envMapIntensity={1.5} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.4, 0]} castShadow>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#0d9488" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>

      <group position={[0.85, 0.5, 0]} rotation={[0, 0, 0.4]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.12, 0.6, 16, 32]} />
          <meshStandardMaterial color="#0d9488" metalness={0.6} roughness={0.2} envMapIntensity={1.5} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.4, 0]} castShadow>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshStandardMaterial color="#0d9488" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>

      {/* Base - rounded feet */}
      <mesh position={[0, -0.8, 0]} castShadow>
        <capsuleGeometry args={[0.5, 0.2, 32, 64]} />
        <meshStandardMaterial color="#0d9488" metalness={0.7} roughness={0.15} envMapIntensity={1.5} />
      </mesh>
    </animated.group>
  )
}

export function TakeCareAI() {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [response, setResponse] = useState("")
  const [isMuted, setIsMuted] = useState(false)
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: string; content: string }>>([])
  const [apiQuotaExceeded, setApiQuotaExceeded] = useState(false)

  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = "en-US"

      recognitionRef.current.onresult = async (event: any) => {
        const speechResult = event.results[0][0].transcript
        setTranscript(speechResult)
        setIsListening(false)
        await getAIResponse(speechResult)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error("[v0] Speech recognition error:", event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }

    if (typeof window !== "undefined") {
      synthRef.current = window.speechSynthesis
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      if (synthRef.current) {
        synthRef.current.cancel()
      }
    }
  }, [])

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript("")
      setResponse("")
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const getAIResponse = async (userMessage: string) => {
    try {
      const newHistory = [...conversationHistory, { role: "user", content: userMessage }]

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: newHistory,
        }),
      })

      if (res.status === 429) {
        setApiQuotaExceeded(true)
        const quotaMessage =
          "I've reached my daily API limit of 250 requests. Please wait 24 hours or upgrade your Google Gemini API plan to continue our conversation. I'm still here to listen."
        setResponse(quotaMessage)
        if (!isMuted) {
          speakResponse(quotaMessage)
        }
        return
      }

      const data = await res.json()

      if (data.error && data.error.includes("quota")) {
        setApiQuotaExceeded(true)
        const quotaMessage = "I've reached my daily API limit. Please wait 24 hours or upgrade your API plan."
        setResponse(quotaMessage)
        if (!isMuted) {
          speakResponse(quotaMessage)
        }
        return
      }

      const aiResponse = data.response
      setApiQuotaExceeded(false)
      setResponse(aiResponse)
      setConversationHistory([...newHistory, { role: "assistant", content: aiResponse }])

      if (!isMuted) {
        speakResponse(aiResponse)
      }
    } catch (error) {
      console.error("[v0] Error getting AI response:", error)
      const fallbackResponse = "I'm here to support you. Could you tell me more about what's on your mind?"
      setResponse(fallbackResponse)
      if (!isMuted) {
        speakResponse(fallbackResponse)
      }
    }
  }

  const speakResponse = (text: string) => {
    if (synthRef.current) {
      synthRef.current.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1.1
      utterance.volume = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      synthRef.current.speak(utterance)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (synthRef.current && !isMuted) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <Card className="p-4 md:p-6 bg-card border-border">
        <div className="mb-4">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2 flex items-center gap-2 flex-wrap">
            <span className="flex-1 min-w-0">TakeCare AI Assistant</span>
            {apiQuotaExceeded && (
              <span className="flex items-center gap-1 text-xs md:text-sm text-destructive font-normal">
                <AlertCircle className="h-3 w-3 md:h-4 md:w-4" />
                API Limit Reached
              </span>
            )}
          </h2>
          <p className="text-xs md:text-sm text-muted-foreground">
            Talk to your 3D AI companion. Press the microphone to start speaking.
          </p>
        </div>

        {apiQuotaExceeded && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 md:p-4 mb-4 md:mb-6">
            <p className="text-xs md:text-sm text-destructive">
              <strong>API Quota Exceeded:</strong> Your Google Gemini API has reached its free tier limit of 250
              requests per day. To continue, please wait 24 hours or upgrade at{" "}
              <a href="https://ai.google.dev/pricing" target="_blank" rel="noopener noreferrer" className="underline">
                Google AI Pricing
              </a>
            </p>
          </div>
        )}

        <div className="w-full h-[400px] md:h-[600px] bg-gradient-to-b from-teal-50 to-orange-50 dark:from-teal-950 dark:to-orange-950 rounded-lg mb-4 md:mb-6 relative overflow-hidden shadow-2xl">
          <Canvas shadows camera={{ position: [0, 1, 5], fov: 50 }} gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
            {/* Advanced lighting setup */}
            <ambientLight intensity={0.4} />
            <spotLight
              position={[5, 8, 5]}
              angle={0.3}
              penumbra={1}
              intensity={2}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            <spotLight position={[-5, 5, -5]} angle={0.3} penumbra={1} intensity={1} color="#14b8a6" />
            <pointLight position={[0, 3, 3]} intensity={1.5} color="#fb7185" />

            {/* Professional robot character */}
            <ProfessionalRobot isListening={isListening} isSpeaking={isSpeaking} />

            {/* Contact shadows for realism */}
            <ContactShadows
              position={[0, -1.5, 0]}
              opacity={0.5}
              scale={10}
              blur={2}
              far={4}
              resolution={256}
              color="#000000"
            />

            {/* Environment mapping for reflections */}
            <Environment preset="sunset" background={false} blur={0.8} />

            {/* Camera controls */}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 2}
              target={[0, 0.5, 0]}
              autoRotate={!isListening && !isSpeaking}
              autoRotateSpeed={0.5}
            />

            {/* Post-processing effects for cinematic quality */}
            <EffectComposer>
              <Bloom luminanceThreshold={0.6} luminanceSmoothing={0.9} intensity={1.5} />
              <DepthOfField focusDistance={0.01} focalLength={0.05} bokehScale={3} />
              <Vignette eskil={false} offset={0.1} darkness={0.5} />
            </EffectComposer>
          </Canvas>

          <div className="absolute top-2 md:top-4 left-2 md:left-4 right-2 md:right-4 flex justify-between items-start">
            <div className="bg-background/90 backdrop-blur-md px-3 md:px-4 py-1.5 md:py-2 rounded-lg border border-border shadow-lg">
              <p className="text-xs md:text-sm font-medium text-foreground">
                {isListening && "🎤 Listening..."}
                {isSpeaking && "🗣️ Speaking..."}
                {!isListening && !isSpeaking && "💭 Ready to chat"}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-4 md:mb-6">
          <Button
            size="lg"
            onClick={isListening ? stopListening : startListening}
            className={cn(
              "w-full sm:w-auto",
              isListening ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90",
            )}
            disabled={isSpeaking}
          >
            {isListening ? (
              <>
                <MicOff className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Start Talking
              </>
            )}
          </Button>

          <Button size="lg" variant="outline" onClick={toggleMute} className="w-full sm:w-auto bg-transparent">
            {isMuted ? (
              <>
                <VolumeX className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Unmute
              </>
            ) : (
              <>
                <Volume2 className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                Mute
              </>
            )}
          </Button>
        </div>

        <div className="space-y-3 md:space-y-4">
          {transcript && (
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 md:p-4">
              <p className="text-xs md:text-sm font-medium text-primary mb-1">You said:</p>
              <p className="text-sm md:text-base text-foreground break-words">{transcript}</p>
            </div>
          )}

          {response && (
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 md:p-4">
              <p className="text-xs md:text-sm font-medium text-accent mb-1">TakeCare AI:</p>
              <p className="text-sm md:text-base text-foreground break-words">{response}</p>
            </div>
          )}
        </div>

        {typeof window !== "undefined" && !("webkitSpeechRecognition" in window) && (
          <div className="mt-4 p-3 md:p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-xs md:text-sm text-destructive">
              Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari for the best
              experience.
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}
