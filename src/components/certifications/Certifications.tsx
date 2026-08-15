"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { certificates, CertificateCategory } from "@/data/certificates";
import CertificateCard from "./CertificateCard";

export default function Certifications() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filterOptions = ["All", "AI / ML", "Data", "Programming", "Development", "Other"];

  const filteredCertificates = certificates.filter((cert) => {
    if (selectedFilter === "All") return true;
    return cert.category === (selectedFilter as CertificateCategory);
  });

  return (
    <section id="certifications" className="bg-transparent py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 font-semibold text-xs md:text-sm">
            Verified Accomplishments
          </p>

          <h2 className="mt-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-4xl md:text-5xl font-extrabold text-transparent">
            Professional Certifications
          </h2>

          <p className="mt-3 text-base text-gray-300 max-w-2xl mx-auto">
            Industry & academic certifications in Artificial Intelligence, Machine Learning, Data Analytics, Cloud Computing, and Software Engineering.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-5 py-2 text-xs md:text-sm font-semibold transition ${
                selectedFilter === filter
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20 scale-105"
                  : "border border-cyan-500/20 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-cyan-400"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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