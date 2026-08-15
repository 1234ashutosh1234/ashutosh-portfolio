"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ProfileImage() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative max-w-full flex justify-center"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] blur-3xl opacity-30"></div>

      {/* Profile Image */}
      <div className="relative h-[270px] w-[270px] xs:h-[320px] xs:w-[320px] sm:h-[360px] sm:w-[360px] md:h-[420px] md:w-[420px] overflow-hidden rounded-full border-[5px] border-[#6366F1] shadow-[0_0_90px_rgba(99,102,241,0.65)] max-w-full">
        <Image
          src="/images/profile.png"
          alt="Ashutosh Raj"
          fill
          priority
          className="object-cover"
          sizes="(max-width:380px) 270px, (max-width:768px) 360px, 420px"
        />
      </div>
    </motion.div>
  );
}