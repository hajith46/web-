import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Laptop() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    group.current.rotation.x = Math.cos(t * 0.3) * 0.1 - 0.15;
  });
  return (
    <group ref={group}>
      {/* base */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <boxGeometry args={[2.4, 0.08, 1.6]} />
        <meshStandardMaterial color="#0a1228" metalness={0.9} roughness={0.25} emissive="#00D4FF" emissiveIntensity={0.05} />
      </mesh>
      {/* screen */}
      <group position={[0, 0.78, -0.78]} rotation={[-0.32, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.4, 1.55, 0.06]} />
          <meshStandardMaterial color="#0a1228" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[2.25, 1.4]} />
          <meshStandardMaterial emissive="#00D4FF" emissiveIntensity={1.2} color="#001a2e" toneMapped={false} />
        </mesh>
        {/* code lines */}
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={i} position={[-0.7 + (i % 2) * 0.2, 0.5 - i * 0.16, 0.05]}>
            <planeGeometry args={[0.6 + (i % 3) * 0.3, 0.05]} />
            <meshBasicMaterial color={i % 3 === 0 ? "#00D4FF" : "#2563EB"} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function PortfolioCard({ position, color, delay }: { position: [number, number, number]; color: string; delay: number }) {
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2} position={position}>
      <group rotation={[0.2, delay, 0.1]}>
        <mesh>
          <boxGeometry args={[1, 1.3, 0.04]} />
          <meshPhysicalMaterial color="#0b1530" metalness={0.6} roughness={0.2} clearcoat={1} emissive={color} emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 0.35, 0.03]}>
          <planeGeometry args={[0.85, 0.45]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.25 + i * 0.05, -0.05 - i * 0.15, 0.03]}>
            <planeGeometry args={[0.7 - i * 0.1, 0.05]} />
            <meshBasicMaterial color="#9bd4ff" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function ResumeDoc({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1.5} position={position}>
      <group rotation={[0.15, -0.3, -0.08]}>
        <mesh>
          <boxGeometry args={[0.9, 1.2, 0.03]} />
          <meshPhysicalMaterial color="#f4faff" metalness={0.1} roughness={0.4} clearcoat={0.8} />
        </mesh>
        <mesh position={[0, 0.45, 0.02]}>
          <planeGeometry args={[0.7, 0.12]} />
          <meshBasicMaterial color="#2563EB" toneMapped={false} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 0.2 - i * 0.12, 0.02]}>
            <planeGeometry args={[0.7 - (i % 2) * 0.15, 0.04]} />
            <meshBasicMaterial color="#0a1228" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Orb({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Float speed={1.2} floatIntensity={2}>
      <mesh position={position}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={0.6} distort={0.4} speed={2} roughness={0.1} />
      </mesh>
    </Float>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#00D4FF" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.5, 6], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#00D4FF" />
        <pointLight position={[-5, -3, 4]} intensity={1.2} color="#2563EB" />
        <spotLight position={[0, 6, 4]} angle={0.4} intensity={1} color="#ffffff" />

        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
          <Laptop />
        </Float>

        <PortfolioCard position={[-2.8, 1.1, 1]} color="#00D4FF" delay={0.3} />
        <PortfolioCard position={[2.9, 0.9, 0.5]} color="#2563EB" delay={-0.5} />
        <PortfolioCard position={[-2.4, -1.4, 1.5]} color="#4ab8ff" delay={0.8} />

        <ResumeDoc position={[2.5, -1.2, 1.3]} />

        <Orb position={[-3.6, 2, -1]} color="#00D4FF" />
        <Orb position={[3.7, -2.1, -1.5]} color="#2563EB" />

        <Particles />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
