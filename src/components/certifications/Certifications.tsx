"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { certificates, CertificateCategory } from "@/data/certificates";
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
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              {...certificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
