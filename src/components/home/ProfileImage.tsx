"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProfileImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="relative flex justify-center items-center"
    >
      {/* Subtle atmospheric ambient glow */}
      <div className="absolute inset-0 -m-4 rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-purple-500/10 blur-2xl" />

      {/* Clean double-ring profile container */}
      <div className="relative h-[260px] w-[260px] xs:h-[300px] xs:w-[300px] sm:h-[340px] sm:w-[340px] md:h-[380px] md:w-[380px] overflow-hidden rounded-full border-2 border-cyan-500/30 ring-4 ring-cyan-500/10 shadow-2xl shadow-indigo-950/60 transition-all duration-500 hover:border-cyan-400/60">
        <Image
          src="/images/profile.png"
          alt="Ashutosh Raj — Software Engineer & AI Developer"
          fill
          priority
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width:380px) 260px, (max-width:768px) 340px, 380px"
        />
      </div>
    </motion.div>
  );
}
