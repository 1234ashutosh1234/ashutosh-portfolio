"use client";

import { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    let rafPending = false;

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        let current = "home";
        sections.forEach((section) => {
          const top = (section as HTMLElement).offsetTop - 120;
          const height = (section as HTMLElement).offsetHeight;
          if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.getAttribute("id") || "home";
          }
        });
        setActive(current);
        rafPending = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0F172A]/85 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6">

        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 group"
        >
          <span className="bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-xl sm:text-2xl font-black tracking-tight text-transparent">
            Ashutosh Raj
          </span>
          <span className="hidden sm:inline-block rounded-full bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
            SWE / AI
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs sm:text-sm font-medium transition-colors duration-200 hover:text-[#00E5FF] ${
                active === link.href.substring(1)
                  ? "text-[#00E5FF] font-semibold"
                  : "text-gray-300"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Resume CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="/resume/Ashutosh_Rajj_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:scale-105"
          >
            <FileText size={14} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="text-gray-300 hover:text-white p-2 lg:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {open && (
        <div className="border-t border-white/10 bg-[#0F172A] lg:hidden">
          <div className="flex flex-col px-6 py-4 space-y-2">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2.5 text-sm font-medium transition-colors ${
                  active === link.href.substring(1)
                    ? "text-[#00E5FF] font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2 border-t border-white/10">
              <a
                href="/resume/Ashutosh_Rajj_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 py-2.5 text-center text-xs font-semibold text-white shadow-md"
              >
                <FileText size={14} />
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
