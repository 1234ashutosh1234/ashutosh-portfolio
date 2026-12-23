"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Trophy } from "lucide-react";
import {
  achievementsAndLeadership,
  certificates,
  CertificateCategory,
} from "@/data/certificates";
import CertificateCard from "./CertificateCard";

const filterOptions = ["All", "AI / ML", "Data", "Development"];

export default function Certifications() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filteredCertificates = certificates.filter((cert) => {
    if (selectedFilter === "All") return true;
    return cert.category === (selectedFilter as CertificateCategory);
  });

  return (
    <section id="certifications" className="bg-transparent py-20">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            Credentials
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Certifications
          </h2>

          <p className="mt-3 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Technical certifications, internship credentials, and academic coursework in AI, Cloud Computing, Distributed Systems, and Data Analytics.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedFilter === filter
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 text-white shadow-lg shadow-cyan-500/20 scale-105"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-cyan-400/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Curated Certificate Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              {...certificate}
            />
          ))}
        </div>

        {/* Compact Achievements & Leadership Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-10 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6 backdrop-blur-md shadow-xl"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                <Trophy size={16} />
              </span>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Achievements &amp; Leadership
                </h3>
                <p className="text-xs text-gray-400">
                  Verified honors &amp; campus roles
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {achievementsAndLeadership.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-100"
                >
                  <Award size={13} className="text-cyan-300 shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
