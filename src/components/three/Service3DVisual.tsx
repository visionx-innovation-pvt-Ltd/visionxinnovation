"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { useVisionX } from "@/components/providers/VisionXProvider";
import type { ServiceDefinition } from "@/lib/visionx-data";

function ServiceSculpture({
  visualType,
  accentColor,
}: {
  visualType: ServiceDefinition["visualType"];
  accentColor: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.45;
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      state.pointer.y * 0.35,
      0.06
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.35} floatIntensity={0.5}>
      <group ref={ref}>
        {visualType === "neural-core" && (
          <>
            <mesh>
              <dodecahedronGeometry args={[1.1, 0]} />
              <meshStandardMaterial
                color={accentColor}
                wireframe
                emissive={accentColor}
                emissiveIntensity={0.8}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.58, 24, 24]} />
              <meshStandardMaterial
                color="#8b5cf6"
                emissive={accentColor}
                emissiveIntensity={1.4}
                roughness={0.2}
                metalness={0.7}
              />
            </mesh>
          </>
        )}

        {visualType === "voice-wave" && (
          <>
            <mesh rotation={[0.4, 0, 0]}>
              <torusKnotGeometry args={[0.75, 0.2, 90, 16]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={0.75}
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>
          </>
        )}

        {visualType === "cloud-matrix" && (
          <>
            <mesh>
              <boxGeometry args={[1.25, 1.25, 1.25]} />
              <meshStandardMaterial
                color={accentColor}
                wireframe
                emissive={accentColor}
                emissiveIntensity={0.85}
              />
            </mesh>
            <mesh rotation={[0.6, 0.6, 0]}>
              <boxGeometry args={[0.75, 0.75, 0.75]} />
              <meshStandardMaterial
                color="#0ea5e9"
                emissive={accentColor}
                emissiveIntensity={1.1}
                metalness={0.85}
                roughness={0.15}
              />
            </mesh>
          </>
        )}

        {visualType === "mobile-prism" && (
          <mesh rotation={[0.15, 0.3, 0]}>
            <cylinderGeometry args={[0.85, 0.85, 1.65, 6]} />
            <meshStandardMaterial
              color={accentColor}
              emissive="#1d4ed8"
              emissiveIntensity={0.9}
              metalness={0.8}
              roughness={0.18}
              wireframe
            />
          </mesh>
        )}

        {visualType === "ar-optics" && (
          <>
            <mesh>
              <torusGeometry args={[1.05, 0.08, 16, 80]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={1.2}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0.4, 0]}>
              <torusGeometry args={[0.78, 0.06, 16, 80]} />
              <meshStandardMaterial
                color="#00d4ff"
                emissive="#00d4ff"
                emissiveIntensity={1.2}
              />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.45, 0]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={accentColor}
                emissiveIntensity={1.4}
              />
            </mesh>
          </>
        )}

        {visualType === "design-manifold" && (
          <mesh>
            <torusKnotGeometry args={[0.72, 0.24, 100, 16, 2, 3]} />
            <meshStandardMaterial
              color={accentColor}
              emissive="#7c3aed"
              emissiveIntensity={0.95}
              metalness={0.75}
              roughness={0.15}
            />
          </mesh>
        )}

        {visualType === "automation-grid" && (
          <>
            <mesh>
              <icosahedronGeometry args={[1.05, 0]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={0.7}
                wireframe
              />
            </mesh>
            <mesh rotation={[0.5, 0, 0.5]}>
              <torusGeometry args={[1.25, 0.03, 12, 64]} />
              <meshStandardMaterial
                color="#34d399"
                emissive="#10b981"
                emissiveIntensity={1.3}
              />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

export function Service3DVisual({
  visualType,
  accentColor,
}: {
  visualType: ServiceDefinition["visualType"];
  accentColor: string;
}) {
  const { reducedMotion, webglSupported } = useVisionX();

  if (reducedMotion || !webglSupported) {
    return (
      <div
        className="flex h-44 w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/60"
        style={{
          boxShadow: `inset 0 0 40px ${accentColor}22`,
        }}
      >
        <div
          className="h-20 w-20 rounded-2xl border-2"
          style={{
            borderColor: accentColor,
            boxShadow: `0 0 30px ${accentColor}55`,
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-44 w-full">
      <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 4]} intensity={2} color={accentColor} />
        <pointLight position={[-3, -2, 2]} intensity={1.5} color="#8b5cf6" />
        <ServiceSculpture visualType={visualType} accentColor={accentColor} />
      </Canvas>
    </div>
  );
}
