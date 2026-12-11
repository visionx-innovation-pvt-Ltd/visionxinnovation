"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useVisionX } from "@/components/providers/VisionXProvider";

export function GlassPanel3D({
  children,
  className = "",
  glowColor = "rgba(0, 212, 255, 0.18)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const { reducedMotion } = useVisionX();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 7,
      mx: x * 100,
      my: y * 100,
    });
  };

  return (
    <motion.div
      initial={reducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.25s ease-out",
        backgroundImage: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, ${glowColor}, transparent 55%)`,
      }}
      className={`vx-glass vx-glass-hover relative overflow-hidden rounded-3xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
