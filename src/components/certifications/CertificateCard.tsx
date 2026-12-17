"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { CertificateData } from "@/data/certificates";

export default function CertificateCard({
  title,
  organization,
  category,
  skills,
  image,
  description,
  link,
}: CertificateData) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md shadow-xl transition-colors duration-300 hover:border-indigo-400/35 h-full"
    >
      <div>
        {/* Certificate Image Header */}
        <div className="relative h-52 w-full">
          <Image
            src={image}
            alt={title}
            fill
            loading="lazy"
            className="object-cover"
            sizes="(max-width:768px)100vw,(max-width:1200px)50vw,25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
          <div className="absolute top-3 right-3">
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
              {category}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6">
          <p className="text-cyan-400 text-sm font-semibold">
            {organization}
          </p>

          <h3 className="mt-2 text-xl font-bold text-white leading-tight">
            {title}
          </h3>

          <p className="mt-2.5 text-xs text-gray-300 leading-relaxed line-clamp-2">
            {description}
          </p>

          {/* Skills / Topics Badges */}
          {skills && skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card Action Link */}
      <div className="p-6 pt-0 mt-4">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:scale-105 shadow-md"
        >
          <ExternalLink size={16} />
          View Certificate
        </a>
      </div>
    </motion.div>
  );
}