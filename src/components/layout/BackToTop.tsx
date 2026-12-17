"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const scroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Scroll back to top"
      title="Back to top"
      className="fixed bottom-24 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-500/30 bg-[#0F172A]/90 text-cyan-300 shadow-lg backdrop-blur-md transition hover:scale-105 hover:border-cyan-400 hover:text-white cursor-pointer"
    >
      <ArrowUp size={18} />
    </button>
  );
}