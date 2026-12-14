import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'
import Experience from '../scene/Experience'

export default function SceneCanvas() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <Canvas
      className="hero-canvas"
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 7.5], fov: 42 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <Experience />
        {!reduced && (
          <EffectComposer>
            <Bloom intensity={0.35} luminanceThreshold={0.8} luminanceSmoothing={0.2} mipmapBlur />
            <Noise opacity={0.025} />
            <Vignette eskil={false} offset={0.1} darkness={0.75} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  )
}
