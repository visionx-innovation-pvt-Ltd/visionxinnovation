"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useVisionX } from "@/components/providers/VisionXProvider";

function VisionXCoreMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY + t * 0.14,
        0.05
      );
      const scrollFactor =
        typeof window !== "undefined" ? Math.min(window.scrollY / 900, 1) : 0;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -scrollFactor * 0.85,
        0.08
      );
      groupRef.current.scale.setScalar(1 - scrollFactor * 0.16);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.25;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.35 + 0.6;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y -= delta * 0.35;
      midRingRef.current.rotation.z = Math.cos(t * 0.3) * 0.4 - 0.5;
    }
    if (innerCoreRef.current) {
      const pulse = 1 + Math.sin(t * 2.1) * 0.06;
      innerCoreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Outer Refractive Glass Polyhedron */}
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshPhysicalMaterial
            color="#9ee8ff"
            roughness={0.07}
            metalness={0.08}
            transmission={0.88}
            thickness={1.4}
            ior={1.48}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={0.85}
            iridescenceIOR={1.3}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Wireframe Quantum Lattice */}
        <mesh scale={1.68}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial
            color="#00d4ff"
            wireframe
            transparent
            opacity={0.24}
          />
        </mesh>

        {/* Inner Pulsing AI Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.78, 2]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#6d28d9"
            emissiveIntensity={2.2}
            roughness={0.2}
            metalness={0.7}
          />
        </mesh>

        {/* Orbital Gyroscope Rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.35, 0.025, 16, 120]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={1.6}
          />
        </mesh>

        <mesh ref={midRingRef}>
          <torusGeometry args={[2.0, 0.022, 16, 100]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#8b5cf6"
            emissiveIntensity={1.7}
          />
        </mesh>
      </group>
    </Float>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const randomA = Math.sin(i * 12.9898) * 43758.5453;
      const randomB = Math.sin(i * 78.233 + 19.19) * 23421.631;
      const unitA = randomA - Math.floor(randomA);
      const unitB = randomB - Math.floor(randomB);
      const r = 4.5 + unitA * 8;
      const theta = unitB * Math.PI * 2;
      const phi = Math.acos(2 * unitA - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#38bdf8"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroCoreScene() {
  const { reducedMotion, webglSupported } = useVisionX();

  if (reducedMotion || !webglSupported) {
    return (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative h-[380px] w-[380px] rounded-full border border-cyan-400/30 bg-radial from-cyan-500/20 via-violet-600/10 to-transparent blur-[1px]">
          <div className="absolute inset-8 rounded-full border border-violet-400/30" />
          <div className="absolute inset-20 rounded-full border border-cyan-300/40 bg-cyan-400/10" />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6.4], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 4, 5]} intensity={2.5} color="#00d4ff" />
        <pointLight position={[-4, -3, 3]} intensity={2.2} color="#8b5cf6" />
        <spotLight
          position={[0, 6, 4]}
          angle={0.45}
          penumbra={0.9}
          intensity={1.6}
          color="#38bdf8"
        />
        <Environment preset="night" />
        <VisionXCoreMesh />
        <ParticleField />
        <Sparkles
          count={70}
          scale={[10, 6, 6]}
          size={1.6}
          speed={0.35}
          color="#7dd3fc"
        />
      </Canvas>
    </div>
  );
}
