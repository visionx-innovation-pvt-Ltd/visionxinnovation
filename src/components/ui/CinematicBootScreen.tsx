"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useVisionX } from "@/components/providers/VisionXProvider";

export function CinematicBootScreen() {
  const { reducedMotion } = useVisionX();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion || window.sessionStorage.getItem("vx_booted")) {
      // Reconcile the server-rendered intro with browser preferences and session state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem("vx_booted", "1");
    }, 1250);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030612] px-6"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-52 w-52 items-center justify-center rounded-full shadow-[0_0_72px_rgba(0,212,255,0.32)] sm:h-60 sm:w-60"
            >
              <div className="absolute inset-0 animate-spin rounded-full border border-t-cyan-300 border-r-violet-500 border-b-transparent border-l-transparent" />
              <Image
                src="/visionx-logo.webp"
                alt="VisionX Innovations — Empowering Vision. Enhancing Reality."
                width={640}
                height={640}
                priority
                className="h-[92%] w-[92%] rounded-full object-cover"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-6 font-display text-sm tracking-[0.35em] text-cyan-200 uppercase"
            >
              VISIONX INNOVATIONS
            </motion.p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className="mt-4 h-[2px] w-48 origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-300"
            />
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                window.sessionStorage.setItem("vx_booted", "1");
              }}
              className="mt-5 font-mono text-[11px] text-slate-400 hover:text-cyan-300"
            >
              SKIP INITIALIZATION
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
