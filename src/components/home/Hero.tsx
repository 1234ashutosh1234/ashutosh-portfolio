"use client";
import FloatingIcons from "./FloatingIcons";
import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";
import ProfileImage from "./ProfileImage";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[85vh] bg-transparent flex items-center pt-24 overflow-hidden"
    >

<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#00E5FF15,transparent_40%),radial-gradient(circle_at_bottom_left,#6366F115,transparent_35%)]" />

<FloatingIcons />

<div className="container mx-auto grid min-h-[85vh] items-center gap-16 px-6 lg:grid-cols-2 lg:px-12">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

         <p className="inline-flex items-center gap-2 text-[#00E5FF] uppercase tracking-[6px] font-semibold mb-5">
  👋 Welcome To My Portfolio
</p>

       <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
           Hello, I&apos;m

          <span className="block mt-2 bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
  Ashutosh Raj
</span>

<div className="mt-6 w-full max-w-2xl overflow-hidden">
  <TypingAnimation />
</div>

          </h1>


<div className="mt-8 max-w-xl rounded-3xl border border-[#6366F1]/20 bg-white/5 p-6 backdrop-blur-xl shadow-xl">
  <p className="text-lg leading-8 text-gray-300">
  I&apos;m <span className="font-semibold text-[#00E5FF]">Ashutosh Raj</span>,
  a Computer Science Engineering student passionate about
  <span className="text-[#6366F1]"> Artificial Intelligence</span>,
  <span className="text-[#8B5CF6]"> Machine Learning</span>,
  <span className="text-[#00E5FF]"> Data Analytics</span>, and
  <span className="text-[#EC4899]"> Full Stack Web Development</span>.

  <br />
  <br />

  I enjoy building modern, responsive applications that solve
  real-world problems while continuously learning new technologies.
</p>
</div>

          <div className="mt-10 flex flex-wrap gap-5">

  <a
  href="/resume/Ashutosh_Rajj_Resume.pdf"
  download
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[#6366F1]/50"
>
  📄 Download Resume
</a>

  <a
    href="#projects"
    className="rounded-full border border-[#00E5FF] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#00E5FF]/20"
  >
    🚀 View Projects
  </a>

  <a
    href="#contact"
    className="rounded-full border border-[#6366F1] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#6366F1]/20"
  >
    📩 Contact Me
  </a>

</div>
        </motion.div>


<motion.div
  className="order-1 flex justify-center lg:order-2"
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}

        >
          <ProfileImage />
          

              </motion.div>

      </div>
    </section>
  );
}