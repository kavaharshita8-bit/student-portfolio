import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function StarField({ count = 340 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.rotation.x += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#7c3aed" transparent opacity={0.42} sizeAttenuation />
    </points>
  );
}

function FloatingTechNode({ item, index }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime + index * 1.1;
    meshRef.current.rotation.x = Math.sin(t * 0.55) * 0.35;
    meshRef.current.rotation.y = Math.cos(t * 0.45) * 0.45;
  });

  return (
    <Float speed={1.7 + index * 0.15} rotationIntensity={0.6} floatIntensity={1.1} position={item.position}>
      <group>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.36, 1]} />
          <meshPhysicalMaterial
            color={item.color}
            emissive={item.color}
            emissiveIntensity={0.22}
            roughness={0.2}
            metalness={0.35}
            transparent
            opacity={0.75}
            wireframe={index % 2 === 1}
          />
        </mesh>
        <Html center distanceFactor={8} className="pointer-events-none select-none">
          <div
            className="flex items-center gap-1.5 rounded-full border border-accent-violet/20 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-studio-text shadow-md backdrop-blur-md"
            style={{ boxShadow: `0 6px 18px ${item.color}30` }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span>{item.label}</span>
          </div>
        </Html>
      </group>
    </Float>
  );
}

function ParallaxRig({ floatingIcons }) {
  const groupRef = useRef();
  const { pointer } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    const targetRotY = pointer.x * 0.22;
    const targetRotX = -pointer.y * 0.16;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.06);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.06);
  });

  return (
    <group ref={groupRef}>
      <StarField />
      <Sparkles count={55} scale={[12, 8, 6]} size={2.2} speed={0.35} color="#db2777" opacity={0.45} />

      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh position={[1.4, 0.1, -1.8]} rotation={[0.4, -0.3, 0.2]}>
          <torusGeometry args={[2.15, 0.04, 24, 96]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#ec4899" emissiveIntensity={0.35} roughness={0.2} metalness={0.6} />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.45} floatIntensity={0.7}>
        <mesh position={[1.4, 0.1, -2.1]} rotation={[-0.6, 0.5, 0.4]}>
          <torusGeometry args={[2.65, 0.02, 16, 96]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} roughness={0.25} metalness={0.7} />
        </mesh>
      </Float>

      {floatingIcons.map((item, idx) => (
        <FloatingTechNode key={item.id} item={item} index={idx} />
      ))}
    </group>
  );
}

export default function HeroScene({ floatingIcons }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7.2], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 5, 5]} intensity={1.3} color="#f59e0b" />
        <pointLight position={[-5, -3, 3]} intensity={1.4} color="#7c3aed" />
        <pointLight position={[4, 2, 4]} intensity={1.2} color="#db2777" />
        <ParallaxRig floatingIcons={floatingIcons} />
      </Canvas>
    </div>
  );
}
