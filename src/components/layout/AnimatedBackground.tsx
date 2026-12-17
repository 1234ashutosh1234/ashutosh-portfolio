"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Lightweight, GPU-accelerated ambient background:
 * - Obsidian-indigo base gradient (#070B14 -> #0B1120)
 * - 3 slowly drifting blurred aurora orbs (Indigo, Cyan, Violet)
 * - Faint radial-masked architectural grid/dot pattern
 * - Subtle pointer-only cursor spotlight on desktop (no React re-renders)
 * Honors prefers-reduced-motion automatically.
 */
export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;

    const pointerFine = window.matchMedia("(pointer: fine)");
    if (!pointerFine.matches) return;

    const el = spotlightRef.current;
    if (!el) return;

    let rafId = 0;
    let nextX = -9999;
    let nextY = -9999;

    const commitPosition = () => {
      rafId = 0;
      el.style.transform = `translate3d(${nextX - 260}px, ${nextY - 260}px, 0)`;
      el.style.opacity = "1";
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commitPosition);
      }
    };

    const handlePointerLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-gradient-to-b from-[#070B14] via-[#0B1120] to-[#070B14]"
    >
      {/* Static obsidian-indigo radial wash for immediate load + reduced-motion fallback */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 75% 55% at 50% -10%, rgba(99, 102, 241, 0.14), transparent 70%), radial-gradient(ellipse 60% 45% at 85% 20%, rgba(6, 182, 212, 0.10), transparent 65%)",
        }}
      />

      {/* Layer 1: Drifting Aurora / Glow Orbs */}
      {prefersReducedMotion ? (
        <>
          <div
            className="absolute -top-44 -left-36 h-[34rem] w-[34rem] sm:h-[44rem] sm:w-[44rem] rounded-full blur-[120px] opacity-[0.16]"
            style={{
              background:
                "radial-gradient(circle, rgba(99, 102, 241, 0.9) 0%, rgba(99, 102, 241, 0.25) 50%, transparent 75%)",
            }}
          />
          <div
            className="absolute top-[12%] -right-36 h-[30rem] w-[30rem] sm:h-[40rem] sm:w-[40rem] rounded-full blur-[120px] opacity-[0.14]"
            style={{
              background:
                "radial-gradient(circle, rgba(6, 182, 212, 0.9) 0%, rgba(6, 182, 212, 0.22) 50%, transparent 75%)",
            }}
          />
          <div
            className="absolute -bottom-44 left-[22%] h-[28rem] w-[28rem] sm:h-[38rem] sm:w-[38rem] rounded-full blur-[120px] opacity-[0.13]"
            style={{
              background:
                "radial-gradient(circle, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.22) 50%, transparent 75%)",
            }}
          />
        </>
      ) : (
        <>
          <motion.div
            animate={{
              x: [0, 48, -24, 0],
              y: [0, -32, 28, 0],
              scale: [1, 1.08, 0.96, 1],
              opacity: [0.16, 0.2, 0.14, 0.16],
            }}
            transition={{
              duration: 21,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-44 -left-36 h-[34rem] w-[34rem] sm:h-[44rem] sm:w-[44rem] rounded-full blur-[120px] will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(99, 102, 241, 0.95) 0%, rgba(99, 102, 241, 0.28) 50%, transparent 75%)",
            }}
          />

          <motion.div
            animate={{
              x: [0, -44, 28, 0],
              y: [0, 36, -24, 0],
              scale: [1, 0.95, 1.07, 1],
              opacity: [0.14, 0.18, 0.13, 0.14],
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-[12%] -right-36 h-[30rem] w-[30rem] sm:h-[40rem] sm:w-[40rem] rounded-full blur-[120px] will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(6, 182, 212, 0.95) 0%, rgba(6, 182, 212, 0.24) 50%, transparent 75%)",
            }}
          />

          <motion.div
            animate={{
              x: [0, 38, -32, 0],
              y: [0, -28, 22, 0],
              scale: [1, 1.06, 0.95, 1],
              opacity: [0.12, 0.17, 0.12, 0.12],
            }}
            transition={{
              duration: 19,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-44 left-[22%] h-[28rem] w-[28rem] sm:h-[38rem] sm:w-[38rem] rounded-full blur-[120px] will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(139, 92, 246, 0.95) 0%, rgba(99, 102, 241, 0.24) 50%, transparent 75%)",
            }}
          />
        </>
      )}

      {/* Layer 2: Faint Architectural Dot & Line Grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(165, 180, 252, 0.85) 1px, transparent 1px), linear-gradient(to right, rgba(99, 102, 241, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px, 84px 84px, 84px 84px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 38%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 38%, black 35%, transparent 100%)",
        }}
      />

      {/* Layer 3: Subtle Desktop Mouse-Follow Spotlight */}
      {!prefersReducedMotion && (
        <div
          ref={spotlightRef}
          className="hidden md:block fixed top-0 left-0 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
          style={{
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.09) 0%, rgba(6, 182, 212, 0.05) 40%, transparent 70%)",
          }}
        />
      )}
    </div>
  );
}
