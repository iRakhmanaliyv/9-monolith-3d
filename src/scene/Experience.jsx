import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Float, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function Sculpture({ position, scale = 1, rotation = [0, 0, 0], color = '#1a1a1a', accent = false }) {
  const ref = useRef()
  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.12
    ref.current.rotation.x = rotation[0] + Math.sin(state.clock.elapsedTime * 0.35) * 0.04
  })
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={scale} rotation={rotation} castShadow receiveShadow>
        <boxGeometry args={[1, 2.6, 1]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.15}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.18}
          envMapIntensity={1.1}
        />
        {accent && (
          <mesh position={[0, 0, 0.51]}>
            <planeGeometry args={[0.72, 2.2]} />
            <meshBasicMaterial color="#c8ff3d" toneMapped={false} />
          </mesh>
        )}
      </mesh>
    </Float>
  )
}

function Orb({ position, color = '#c8ff3d', scale = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.18
  })
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <sphereGeometry args={[0.32, 32, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} toneMapped={false} />
    </mesh>
  )
}

function Ring() {
  const ref = useRef()
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.z += delta * 0.08
    ref.current.rotation.x += delta * 0.03
  })
  return (
    <mesh ref={ref} position={[1.6, 0.2, -0.5]} rotation={[1.1, 0.2, 0]}>
      <torusGeometry args={[2.1, 0.025, 16, 120]} />
      <meshBasicMaterial color="#efece6" transparent opacity={0.28} />
    </mesh>
  )
}

function CameraRig() {
  const vec = new THREE.Vector3()
  useFrame((state) => {
    vec.set(state.pointer.x * 0.7, 0.2 + state.pointer.y * 0.35, 7.5)
    state.camera.position.lerp(vec, 0.035)
    state.camera.lookAt(0.4, 0, 0)
  })
  return null
}

export default function Experience() {
  return (
    <>
      <color attach="background" args={['#0b0b0b']} />
      <fog attach="fog" args={['#0b0b0b', 8, 18]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 4]} intensity={2.2} color="#fff4dc" />
      <directionalLight position={[-5, 2, -3]} intensity={0.8} color="#c8ff3d" />
      <spotLight position={[0, 7, 2]} intensity={12} angle={0.45} penumbra={1} color="#ffffff" />

      <group position={[1.2, -0.4, 0]}>
        <Sculpture position={[0, 0, 0]} scale={1.15} rotation={[0.08, 0.4, 0]} color="#181818" accent />
        <Sculpture position={[1.45, -0.35, -0.8]} scale={0.72} rotation={[0.12, -0.2, 0.04]} color="#202020" />
        <Sculpture position={[-1.35, -0.55, -1.1]} scale={0.62} rotation={[0.05, 0.8, -0.03]} color="#151515" />
        <Orb position={[1.8, 1.45, 0.8]} scale={0.8} />
        <Orb position={[-1.8, 1.1, 0.4]} scale={0.45} color="#efece6" />
        <Ring />
      </group>

      <ContactShadows position={[0, -2.2, 0]} opacity={0.45} scale={20} blur={2.4} far={5} color="#000000" />
      <Environment preset="city" />
      <CameraRig />
    </>
  )
}
