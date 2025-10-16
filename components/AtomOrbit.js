import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'

function Atom() {
  const groupRef = useRef()
  const electron1Ref = useRef()
  const electron2Ref = useRef()
  const electron3Ref = useRef()

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    // Rotate the entire atom group
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.5
      groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.2
    }

    // Orbit electrons
    if (electron1Ref.current) {
      electron1Ref.current.position.x = Math.cos(time * 2) * 1.5
      electron1Ref.current.position.z = Math.sin(time * 2) * 1.5
    }

    if (electron2Ref.current) {
      electron2Ref.current.position.x = Math.cos(time * 2 + Math.PI * 2 / 3) * 1.5
      electron2Ref.current.position.z = Math.sin(time * 2 + Math.PI * 2 / 3) * 1.5
    }

    if (electron3Ref.current) {
      electron3Ref.current.position.x = Math.cos(time * 2 + Math.PI * 4 / 3) * 1.5
      electron3Ref.current.position.z = Math.sin(time * 2 + Math.PI * 4 / 3) * 1.5
    }
  })

  return (
    <group ref={groupRef}>
      {/* Nucleus */}
      <Sphere args={[0.3, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#FFB703" emissive="#FFB703" emissiveIntensity={0.5} />
      </Sphere>

      {/* Electrons */}
      <Sphere ref={electron1Ref} args={[0.1, 16, 16]}>
        <meshStandardMaterial color="#D62828" emissive="#D62828" emissiveIntensity={0.5} />
      </Sphere>

      <Sphere ref={electron2Ref} args={[0.1, 16, 16]}>
        <meshStandardMaterial color="#023047" emissive="#4A90E2" emissiveIntensity={0.5} />
      </Sphere>

      <Sphere ref={electron3Ref} args={[0.1, 16, 16]}>
        <meshStandardMaterial color="#F1FAEE" emissive="#F1FAEE" emissiveIntensity={0.3} />
      </Sphere>

      {/* Orbit rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshBasicMaterial color="#FFB703" opacity={0.3} transparent />
      </mesh>
    </group>
  )
}

export default function AtomOrbit() {
  return (
    <div className="fixed top-20 right-10 w-64 h-64 pointer-events-none hidden lg:block z-10 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.6} />
        <Atom />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}
