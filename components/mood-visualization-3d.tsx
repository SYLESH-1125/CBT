"use client"

import { useState } from "react"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Text, MeshDistortMaterial, Sparkles } from "@react-three/drei"
import { EffectComposer, Bloom, DepthOfField, Vignette } from "@react-three/postprocessing"
import { useRef, useMemo } from "react"
import * as THREE from "three"

interface MoodEntry {
  date: string
  anxiety: number
  mood: number
  timestamp: number
}

interface Props {
  data: MoodEntry[]
}

function MoodSphere({ position, mood, anxiety, date, index }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  // Animate the sphere
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + index) * 0.1
      if (hovered) {
        meshRef.current.scale.lerp(new THREE.Vector3(1.3, 1.3, 1.3), 0.1)
      } else {
        meshRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1)
      }
    }
  })

  // Color based on mood (warm = happy, cool = sad)
  const color = useMemo(() => {
    const hue = (mood / 10) * 120 // 0 (red) to 120 (green)
    return new THREE.Color().setHSL(hue / 360, 0.8, 0.6)
  }, [mood])

  // Size based on anxiety (higher anxiety = larger)
  const size = 0.3 + (anxiety / 10) * 0.3

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
        {hovered && (
          <>
            <Sparkles count={30} scale={size * 3} size={2} speed={0.4} color={color} />
            <Text position={[0, size + 0.5, 0]} fontSize={0.15} color="white" anchorX="center" anchorY="middle">
              {date}
              {"\n"}Mood: {mood}/10
              {"\n"}Anxiety: {anxiety}/10
            </Text>
          </>
        )}
      </mesh>
    </Float>
  )
}

function MoodPath({ data }: { data: MoodEntry[] }) {
  const points = useMemo(() => {
    return data.map((entry, i) => {
      const x = (i - data.length / 2) * 1.5
      const y = (entry.mood / 10) * 3 - 1.5
      const z = 0
      return new THREE.Vector3(x, y, z)
    })
  }, [data])

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points])
  const tubeGeometry = useMemo(() => new THREE.TubeGeometry(curve, 100, 0.05, 8, false), [curve])

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial
        color="#14b8a6"
        emissive="#14b8a6"
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

function AnimatedBackground() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -5]} rotation={[0, 0, 0]}>
      <planeGeometry args={[20, 20, 32, 32]} />
      <MeshDistortMaterial
        color="#0f172a"
        emissive="#1e293b"
        emissiveIntensity={0.2}
        distort={0.4}
        speed={1.5}
        roughness={0.8}
        metalness={0.2}
        wireframe
      />
    </mesh>
  )
}

function Scene({ data }: Props) {
  return (
    <>
      <color attach="background" args={["#0a0a0a"]} />
      <fog attach="fog" args={["#0a0a0a", 5, 15]} />

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#14b8a6" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f97316" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} castShadow color="#ffffff" />

      {/* Background */}
      <AnimatedBackground />

      {/* Mood spheres */}
      {data.map((entry, i) => {
        const x = (i - data.length / 2) * 1.5
        const y = (entry.mood / 10) * 3 - 1.5
        const z = 0
        return (
          <MoodSphere
            key={entry.timestamp}
            position={[x, y, z]}
            mood={entry.mood}
            anxiety={entry.anxiety}
            date={entry.date}
            index={i}
          />
        )
      })}

      {/* Connecting path */}
      {data.length > 1 && <MoodPath data={data} />}

      {/* Floating particles */}
      <Sparkles count={100} scale={10} size={1} speed={0.2} opacity={0.3} color="#14b8a6" />

      {/* Environment */}
      <Environment preset="night" />

      {/* Camera controls */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        minDistance={5}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.5}
      />

      {/* Post-processing effects */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} />
        <DepthOfField focusDistance={0.01} focalLength={0.05} bokehScale={3} />
        <Vignette eskil={false} offset={0.1} darkness={0.5} />
      </EffectComposer>
    </>
  )
}

export function MoodVisualization3D({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Start tracking your mood to see the visualization
      </div>
    )
  }

  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }} dpr={[1, 2]}>
      <Scene data={data} />
    </Canvas>
  )
}
