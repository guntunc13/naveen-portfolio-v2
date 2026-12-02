import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const LAYERS = [6, 9, 11, 9, 5]
const CYAN = new THREE.Color('#3fe0f0')
const BLUE = new THREE.Color('#3b6cff')
const VIOLET = new THREE.Color('#8b5cf6')

let dotTex: THREE.Texture | null = null
function getDot() {
  if (dotTex) return dotTex
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const x = c.getContext('2d')!
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.85)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, 64, 64)
  dotTex = new THREE.CanvasTexture(c)
  return dotTex
}

type Graph = { nodes: THREE.Vector3[]; edges: [number, number][] }

function buildGraph(): Graph {
  const nodes: THREE.Vector3[] = []
  const layerIdx: number[][] = []
  const spanX = 9
  // deterministic pseudo-random so the shape is stable between renders
  let seed = 7
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  LAYERS.forEach((count, l) => {
    const x = -spanX / 2 + (spanX / (LAYERS.length - 1)) * l
    const ids: number[] = []
    for (let i = 0; i < count; i++) {
      const y = (i - (count - 1) / 2) * 0.72 + (rand() - 0.5) * 0.25
      const z = (rand() - 0.5) * 2.2
      ids.push(nodes.length)
      nodes.push(new THREE.Vector3(x, y, z))
    }
    layerIdx.push(ids)
  })
  const edges: [number, number][] = []
  for (let l = 0; l < layerIdx.length - 1; l++) {
    for (const a of layerIdx[l]) {
      for (const b of layerIdx[l + 1]) {
        if (rand() < 0.42) edges.push([a, b])
      }
    }
  }
  return { nodes, edges }
}

function Network() {
  const group = useRef<THREE.Group>(null)
  const nodesRef = useRef<THREE.InstancedMesh>(null)
  const pulsesRef = useRef<THREE.Points>(null)
  const { pointer } = useThree()
  const graph = useMemo(buildGraph, [])

  const edgeGeo = useMemo(() => {
    const pos = new Float32Array(graph.edges.length * 6)
    const col = new Float32Array(graph.edges.length * 6)
    graph.edges.forEach(([a, b], i) => {
      const A = graph.nodes[a], B = graph.nodes[b]
      pos.set([A.x, A.y, A.z, B.x, B.y, B.z], i * 6)
      const t = (A.x + 4.5) / 9
      const c = BLUE.clone().lerp(VIOLET, t)
      col.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6)
    })
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [graph])

  // Signals travelling along a subset of edges
  const PULSES = 46
  const pulseState = useMemo(
    () =>
      Array.from({ length: PULSES }, (_, i) => ({
        edge: (i * 37) % graph.edges.length,
        t: (i / PULSES) % 1,
        speed: 0.25 + ((i * 13) % 10) / 30,
      })),
    [graph],
  )
  const pulseGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(PULSES * 3), 3))
    return g
  }, [])

  useEffect(() => {
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    graph.nodes.forEach((p, i) => {
      const s = 0.035 + ((i * 7) % 5) * 0.007
      m.makeScale(s, s, s).setPosition(p)
      nodesRef.current!.setMatrixAt(i, m)
      c.copy(CYAN).lerp(VIOLET, (p.x + 4.5) / 9)
      nodesRef.current!.setColorAt(i, c)
    })
    nodesRef.current!.instanceMatrix.needsUpdate = true
    if (nodesRef.current!.instanceColor) nodesRef.current!.instanceColor.needsUpdate = true
  }, [graph])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    // gentle idle drift + pointer response
    g.rotation.y += (pointer.x * 0.35 + Math.sin(t * 0.15) * 0.12 - g.rotation.y) * 0.04
    g.rotation.x += (-pointer.y * 0.2 - g.rotation.x) * 0.04

    const arr = pulseGeo.attributes.position.array as Float32Array
    pulseState.forEach((p, i) => {
      p.t += delta * p.speed
      if (p.t > 1) {
        p.t = 0
        // continue from the end node into a following edge if one exists
        const end = graph.edges[p.edge][1]
        const next = graph.edges.filter((e) => e[0] === end)
        p.edge = next.length
          ? graph.edges.indexOf(next[Math.floor(Math.random() * next.length)])
          : Math.floor(Math.random() * graph.edges.length)
      }
      const [a, b] = graph.edges[p.edge]
      const A = graph.nodes[a], B = graph.nodes[b]
      arr[i * 3] = A.x + (B.x - A.x) * p.t
      arr[i * 3 + 1] = A.y + (B.y - A.y) * p.t
      arr[i * 3 + 2] = A.z + (B.z - A.z) * p.t
    })
    pulseGeo.attributes.position.needsUpdate = true
  })

  return (
    <group ref={group}>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.18} depthWrite={false} />
      </lineSegments>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, graph.nodes.length]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <points ref={pulsesRef} geometry={pulseGeo}>
        <pointsMaterial map={getDot()} color={CYAN} size={0.16} sizeAttenuation transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  )
}

function Particles({ count = 260 }) {
  const ref = useRef<THREE.Points>(null)
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3)
    let seed = 3
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let i = 0; i < count; i++) {
      p[i * 3] = (rand() - 0.5) * 22
      p[i * 3 + 1] = (rand() - 0.5) * 12
      p[i * 3 + 2] = (rand() - 0.5) * 10 - 2
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    return g
  }, [count])
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.012
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial map={getDot()} color="#7fa6ff" size={0.06} sizeAttenuation transparent opacity={0.5} depthWrite={false} />
    </points>
  )
}

/** Hero background scene. Pauses rendering when scrolled out of view. */
export default function NeuralNetwork() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        <fog attach="fog" args={['#060a18', 7, 16]} />
        <group position={[2.2, 0.2, -0.5]} scale={0.85}>
          <Network />
        </group>
        <Particles />
      </Canvas>
    </div>
  )
}
