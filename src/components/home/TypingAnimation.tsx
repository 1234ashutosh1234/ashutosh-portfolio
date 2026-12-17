"use client";

import { TypeAnimation } from "react-type-animation";

export default function TypingAnimation() {
  return (
    <div className="w-full min-h-[60px] flex items-center">
      <TypeAnimation
        sequence={[
          "Software Engineer / SDE Intern",
          2000,
          "Backend Developer (Python / FastAPI)",
          2000,
          "Full-Stack Developer (React / Next.js)",
          2000,
          "AI / ML Engineering Intern",
          2000,
          "Data Analyst (Python / SQL)",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent whitespace-nowrap"
      />
    </div>
  );
}