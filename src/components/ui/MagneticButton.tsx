"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { soundEngine } from "@/lib/sound";
import { useVisionX } from "@/components/providers/VisionXProvider";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "violet" | "ghost";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const { reducedMotion } = useVisionX();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const styles = {
    primary:
      "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-slate-950 font-semibold shadow-[0_0_30px_rgba(0,212,255,0.35)] hover:shadow-[0_0_45px_rgba(0,212,255,0.55)]",
    violet:
      "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 text-white font-semibold shadow-[0_0_30px_rgba(139,92,246,0.35)] hover:shadow-[0_0_45px_rgba(139,92,246,0.55)]",
    secondary:
      "vx-glass text-cyan-100 border border-cyan-400/35 hover:border-cyan-300/70 hover:bg-cyan-500/10",
    ghost:
      "text-slate-200 hover:text-cyan-300 border border-white/10 hover:border-cyan-400/40 bg-white/5",
  }[variant];

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${styles} ${className}`;

  const inner = href ? (
    <Link
      href={href}
      onClick={() => {
        soundEngine.playClick();
        onClick?.();
      }}
      onMouseEnter={() => soundEngine.playHover()}
      className={baseClass}
    >
      {children}
    </Link>
  ) : (
    <button
      type={type}
      disabled={disabled}
      onClick={() => {
        soundEngine.playClick();
        onClick?.();
      }}
      onMouseEnter={() => soundEngine.playHover()}
      className={baseClass}
    >
      {children}
    </button>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 ? "transform 0.35s cubic-bezier(0.22,1,0.36,1)" : "none",
      }}
      className="inline-block"
    >
      {inner}
    </div>
  );
}
