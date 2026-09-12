"use client";

import { FaPython, FaDatabase, FaReact } from "react-icons/fa";
import { SiFastapi, SiPostgresql } from "react-icons/si";

export default function FloatingIcons() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10 sm:opacity-15 select-none" aria-hidden="true">
      {/* Python */}
      <FaPython className="absolute top-16 left-8 text-cyan-400 text-4xl md:text-5xl" />

      {/* Database / PostgreSQL */}
      <SiPostgresql className="absolute top-20 right-12 text-blue-400 text-4xl md:text-5xl" />

      {/* React */}
      <FaReact className="absolute bottom-28 right-16 text-cyan-400 text-4xl md:text-5xl" />

      {/* FastAPI */}
      <SiFastapi className="absolute bottom-36 left-12 text-emerald-400 text-3xl md:text-4xl" />

      {/* Data / SQL */}
      <FaDatabase className="absolute top-1/2 right-6 text-purple-400 text-3xl md:text-4xl -translate-y-1/2" />
    </div>
  );
}
