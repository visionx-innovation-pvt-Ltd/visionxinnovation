"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useVisionX } from "@/components/providers/VisionXProvider";

function ProductGeometry({
  slug,
  accentColor,
}: {
  slug: string;
  accentColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.38;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef}>
        {slug.includes("glasses") ? (
          /* Stylized Futuristic Optical Smart Glasses Visor */
          <group>
            <mesh position={[0, 0.05, 0.3]}>
              <boxGeometry args={[2.1, 0.56, 0.12]} />
              <meshPhysicalMaterial
                color="#7dd3fc"
                transmission={0.82}
                roughness={0.08}
                ior={1.5}
                thickness={0.5}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[-1.02, 0.05, -0.45]} rotation={[0, 0.15, 0]}>
              <boxGeometry args={[0.1, 0.14, 1.45]} />
              <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[1.02, 0.05, -0.45]} rotation={[0, -0.15, 0]}>
              <boxGeometry args={[0.1, 0.14, 1.45]} />
              <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.36, 0.3]}>
              <boxGeometry args={[2.18, 0.06, 0.16]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ) : slug.includes("hub") ? (
          /* Futuristic Smart Hub Monolith + Halo */
          <group>
            <mesh>
              <cylinderGeometry args={[0.75, 0.95, 1.3, 32]} />
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.85}
                roughness={0.18}
              />
            </mesh>
            <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.72, 0.045, 16, 64]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={2}
              />
            </mesh>
          </group>
        ) : slug.includes("translate") ? (
          /* Dual Interlocking Neural Voice Rings */
          <group>
            <mesh rotation={[0.5, 0.3, 0]}>
              <torusGeometry args={[0.95, 0.06, 16, 80]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.4}
              />
            </mesh>
            <mesh rotation={[-0.6, 0.7, 0.4]}>
              <torusGeometry args={[0.75, 0.05, 16, 80]} />
              <meshStandardMaterial
                color="#a855f7"
                emissive="#8b5cf6"
                emissiveIntensity={1.5}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.35, 24, 24]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={accentColor}
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>
        ) : slug.includes("xora") ? (
          /* Autonomous AI Polyhedron */
          <group>
            <mesh>
              <octahedronGeometry args={[1.05, 1]} />
              <meshPhysicalMaterial
                color={accentColor}
                transmission={0.75}
                roughness={0.1}
                ior={1.45}
                thickness={0.8}
              />
            </mesh>
            <mesh scale={1.12}>
              <octahedronGeometry args={[1.05, 0]} />
              <meshBasicMaterial color={accentColor} wireframe transparent opacity={0.45} />
            </mesh>
          </group>
        ) : (
          /* BeautyBook Crystalline SaaS Prism */
          <group>
            <mesh rotation={[0.25, 0.4, 0.1]}>
              <boxGeometry args={[1.15, 1.55, 0.22]} />
              <meshPhysicalMaterial
                color={accentColor}
                transmission={0.78}
                roughness={0.1}
                ior={1.5}
                thickness={0.6}
              />
            </mesh>
            <mesh rotation={[0.25, 0.4, 0.1]} scale={1.04}>
              <boxGeometry args={[1.15, 1.55, 0.22]} />
              <meshBasicMaterial color={accentColor} wireframe transparent opacity={0.45} />
            </mesh>
          </group>
        )}
      </group>
    </Float>
  );
}

export function Product3DShowcase({
  slug,
  accentColor,
  interactive = false,
}: {
  slug: string;
  accentColor: string;
  interactive?: boolean;
}) {
  const { reducedMotion, webglSupported } = useVisionX();

  if (reducedMotion || !webglSupported) {
    return (
      <div className="flex h-56 w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70">
        <div
          className="h-24 w-24 rounded-full border-2"
          style={{
            borderColor: accentColor,
            boxShadow: `0 0 40px ${accentColor}55`,
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-56 w-full">
      <Canvas camera={{ position: [0, 0.3, 4.1], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.65} />
        <pointLight position={[3, 4, 4]} intensity={2.3} color={accentColor} />
        <pointLight position={[-3, -3, 3]} intensity={1.7} color="#8b5cf6" />
        <ProductGeometry slug={slug} accentColor={accentColor} />
        {interactive && <OrbitControls enableZoom={false} enablePan={false} />}
      </Canvas>
    </div>
  );
}
