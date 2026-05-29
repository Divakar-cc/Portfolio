import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function PythonLogo() {
  const blueRef = useRef()
  const yellowRef = useRef()

  useFrame((_, delta) => {
    blueRef.current.rotation.y += delta * 0.4
    blueRef.current.rotation.x += delta * 0.2
    yellowRef.current.rotation.y += delta * 0.4
    yellowRef.current.rotation.x += delta * 0.2
  })

  return (
    <group>
      <mesh ref={blueRef} position={[-0.4, 0.3, 0]}>
        <torusGeometry args={[1.8, 0.4, 24, 48]} />
        <meshStandardMaterial
          color="#306998"
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
      <mesh ref={yellowRef} position={[0.4, -0.3, 0]}>
        <torusGeometry args={[1.8, 0.4, 24, 48]} />
        <meshStandardMaterial
          color="#FFD43B"
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1} />
      <PythonLogo />
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="three-wrapper">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
