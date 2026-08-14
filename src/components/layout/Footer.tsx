"use client";

import { Heart, Mail } from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[#6366F1]/20 bg-[#050816]">
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}

          <div>
            <h2 className="bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] bg-clip-text text-3xl font-bold text-transparent">
              Ashutosh Raj
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              Computer Science Engineering student passionate about
              Artificial Intelligence, Machine Learning,
              Data Analytics and Full Stack Development.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <div className="space-y-3">

              <a href="#home" className="block text-gray-400 hover:text-[#00E5FF]">
                Home
              </a>

              <a href="#about" className="block text-gray-400 hover:text-[#00E5FF]">
                About
              </a>

              <a href="#projects" className="block text-gray-400 hover:text-[#00E5FF]">
                Projects
              </a>

              <a href="#contact" className="block text-gray-400 hover:text-[#00E5FF]">
                Contact
              </a>

            </div>
          </div>

          {/* Social */}

          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Connect
            </h3>

            <div className="flex gap-5">

              <a
                href="https://github.com/1234ashutosh1234"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#6366F1] p-4 transition hover:bg-[#6366F1]/20"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#6366F1] p-4 transition hover:bg-[#6366F1]/20"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:ashu953442@gmail.com"
                className="rounded-full border border-[#6366F1] p-4 transition hover:bg-[#6366F1]/20"
              >
                <Mail />
              </a>

            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-[#6366F1]/20 pt-8 text-center text-gray-400">

          <p className="flex items-center justify-center gap-2">
            Made with
            <Heart className="text-[#EC4899]" size={18} />
            by Ashutosh Raj
          </p>

          <p className="mt-3 text-sm">
            <img
src="https://komarev.com/ghpvc/?username=1234ashutosh1234&style=for-the-badge&color=blue"
/>

            © {new Date().getFullYear()} Ashutosh Raj. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}