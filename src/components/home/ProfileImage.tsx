"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export default function ProfileImage() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative flex justify-center items-center"
    >
      {/* Rich obsidian-indigo / cyan / violet ambient halo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -m-6 rounded-full bg-gradient-to-tr from-[#6366F1]/30 via-[#06B6D4]/20 to-[#8B5CF6]/25 blur-3xl"
      />

      {/* Subtle animated gradient border ring */}
      <div className="relative flex items-center justify-center rounded-full p-[3px] shadow-2xl shadow-indigo-950/70">
        {prefersReducedMotion ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, #6366F1, #06B6D4, #8B5CF6, #6366F1)",
              opacity: 0.7,
            }}
          />
        ) : (
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full will-change-transform"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(99, 102, 241, 0.85), rgba(6, 182, 212, 0.85), rgba(139, 92, 246, 0.75), rgba(99, 102, 241, 0.25), rgba(99, 102, 241, 0.85))",
            }}
          />
        )}

        {/* Inner dark frame keeping photo crisp */}
        <div className="relative h-[260px] w-[260px] xs:h-[300px] xs:w-[300px] sm:h-[340px] sm:w-[340px] md:h-[380px] md:w-[380px] overflow-hidden rounded-full bg-[#070B14] p-1">
          <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10">
            <Image
              src="/images/profile.png"
              alt="Ashutosh Raj — Software Engineer & AI Developer"
              fill
              priority
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width:380px) 260px, (max-width:768px) 340px, 380px"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
