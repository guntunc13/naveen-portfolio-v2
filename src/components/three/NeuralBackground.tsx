import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

/**
 * Interactive neural-network field: slowly drifting nodes, nearest-neighbour
 * connections, signal pulses travelling along edges and gentle mouse parallax.
 * Loaded lazily (React.lazy) so it never blocks first paint.
 */

const NODE_COUNT = 150

/** Soft round sprite so points render as glowing dots instead of squares. */
function makeDotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grd.addColorStop(0, 'rgba(255,255,255,1)')
  grd.addColorStop(0.35, 'rgba(255,255,255,0.85)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}
const LINK_DIST = 2.3
const PULSES = 28

function rand(seed: number) {
  // deterministic PRNG so the layout is stable between renders
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

function Network({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const linesRef = useRef<THREE.LineSegments>(null)
  const pulseRef = useRef<THREE.Points>(null)
  const { pointer, viewport } = useThree()

  const { anchors, phases, edges } = useMemo(() => {
    const r = rand(42)
    const anchors = new Float32Array(NODE_COUNT * 3)
    const phases = new Float32Array(NODE_COUNT)
    for (let i = 0; i < NODE_COUNT; i++) {
      // Spread wider on the right so the text column on the left stays calm.
      anchors[i * 3] = (r() - 0.2) * 16
      anchors[i * 3 + 1] = (r() - 0.5) * 9
      anchors[i * 3 + 2] = (r() - 0.5) * 6
      phases[i] = r() * Math.PI * 2
    }
    const edges: [number, number][] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      let links = 0
      for (let j = i + 1; j < NODE_COUNT && links < 4; j++) {
        const dx = anchors[i * 3] - anchors[j * 3]
        const dy = anchors[i * 3 + 1] - anchors[j * 3 + 1]
        const dz = anchors[i * 3 + 2] - anchors[j * 3 + 2]
        if (dx * dx + dy * dy + dz * dz < LINK_DIST * LINK_DIST) {
          edges.push([i, j])
          links++
        }
      }
    }
    return { anchors, phases, edges }
  }, [])

  const dot = useMemo(makeDotTexture, [])
  const positions = useMemo(() => new Float32Array(anchors), [anchors])
  const linePositions = useMemo(() => new Float32Array(edges.length * 6), [edges])
  const pulseState = useMemo(() => {
    const r = rand(7)
    return Array.from({ length: PULSES }, () => ({ edge: Math.floor(r() * edges.length), t: r(), speed: 0.15 + r() * 0.35 }))
  }, [edges])
  const pulsePositions = useMemo(() => new Float32Array(PULSES * 3), [])

  const nodeColor = dark ? '#7fb0ff' : '#2563eb'
  const lineColor = dark ? '#4d6bff' : '#3b6fe0'
  const pulseColor = dark ? '#67e8f9' : '#7c3aed'

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    for (let i = 0; i < NODE_COUNT; i++) {
      const p = phases[i]
      positions[i * 3] = anchors[i * 3] + Math.sin(t * 0.25 + p) * 0.18
      positions[i * 3 + 1] = anchors[i * 3 + 1] + Math.cos(t * 0.2 + p) * 0.18
      positions[i * 3 + 2] = anchors[i * 3 + 2] + Math.sin(t * 0.15 + p * 2) * 0.12
    }
    for (let e = 0; e < edges.length; e++) {
      const [a, b] = edges[e]
      linePositions.set(positions.subarray(a * 3, a * 3 + 3), e * 6)
      linePositions.set(positions.subarray(b * 3, b * 3 + 3), e * 6 + 3)
    }
    for (let k = 0; k < PULSES; k++) {
      const ps = pulseState[k]
      ps.t += delta * ps.speed
      if (ps.t > 1) {
        ps.t = 0
        // hop to an edge that starts where this one ended → looks like signal propagation
        const end = edges[ps.edge][1]
        const next = edges.findIndex(([a]) => a === end)
        ps.edge = next >= 0 ? next : Math.floor(Math.random() * edges.length)
      }
      const [a, b] = edges[ps.edge]
      for (let c = 0; c < 3; c++) pulsePositions[k * 3 + c] = positions[a * 3 + c] + (positions[b * 3 + c] - positions[a * 3 + c]) * ps.t
    }
    pointsRef.current!.geometry.attributes.position.needsUpdate = true
    linesRef.current!.geometry.attributes.position.needsUpdate = true
    pulseRef.current!.geometry.attributes.position.needsUpdate = true

    // Mouse parallax (eased)
    const g = group.current!
    g.rotation.y += ((pointer.x * 0.18) - g.rotation.y) * 0.04
    g.rotation.x += ((-pointer.y * 0.1) - g.rotation.x) * 0.04
    g.position.x += ((pointer.x * viewport.width * 0.015) - g.position.x) * 0.04
  })

  return (
    <group ref={group}>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={lineColor} transparent opacity={dark ? 0.22 : 0.18} depthWrite={false} />
      </lineSegments>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial map={dot} color={nodeColor} size={0.14} sizeAttenuation transparent opacity={dark ? 0.9 : 0.7} depthWrite={false} />
      </points>
      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial map={dot} color={pulseColor} size={0.24} sizeAttenuation transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  )
}

export default function NeuralBackground({ dark }: { dark: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [dpr, setDpr] = useState(1.5)

  // Pause rendering when the hero is scrolled out of view (saves battery/CPU).
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={dpr}
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        style={{ pointerEvents: 'none' }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        {/* Drop resolution automatically on devices that can't hold the frame rate */}
        <PerformanceMonitor onDecline={() => setDpr(1)} />
        <Network dark={dark} />
      </Canvas>
    </div>
  )
}
