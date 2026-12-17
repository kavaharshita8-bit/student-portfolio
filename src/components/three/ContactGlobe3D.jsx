import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function FloatingGlobeMesh() {
  const globeRef = useRef();
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.35;
      globeRef.current.rotation.x += delta * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.45;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
      <group>
        <mesh ref={globeRef}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshStandardMaterial color="#7c3aed" wireframe emissive="#7c3aed" emissiveIntensity={0.25} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.72, 24, 24]} />
          <meshPhysicalMaterial
            color="#ec4899"
            emissive="#8b5cf6"
            emissiveIntensity={0.2}
            roughness={0.2}
            metalness={0.45}
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh ref={ringRef} rotation={[1.1, 0.35, 0]}>
          <torusGeometry args={[1.65, 0.03, 16, 72]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ContactGlobe3D() {
  return (
    <div className="h-44 w-44 sm:h-52 sm:w-52">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.1} />
        <pointLight position={[3, 4, 4]} intensity={1.4} color="#f59e0b" />
        <pointLight position={[-3, -3, 2]} intensity={1.2} color="#7c3aed" />
        <FloatingGlobeMesh />
      </Canvas>
    </div>
  );
}
