"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface Props {
  subtitle: string;
  title: string;
}

export default function SectionTitle({
  subtitle,
  title,
}: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mb-20 text-center"
    >
      <p className="uppercase tracking-[8px] text-[#00E5FF]">
        {subtitle}
      </p>

      <h2 className="mt-3 bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] bg-clip-text text-5xl font-bold text-transparent">
        {title}
      </h2>
    </motion.div>
  );
}