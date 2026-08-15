"use client";

interface Props {
  onSelect: (text: string) => void;
}

const actions = [
  "📋 Recruiter Summary",
  "📄 View Resume",
  "🚀 Explore Projects",
  "💻 Technical Skills",
  "🏆 Certifications",
  "🐙 GitHub",
  "📧 Contact Ashutosh",
];

export default function QuickActions({ onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((item) => (
        <button
          key={item}
          onClick={() => onSelect(item)}
          className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 transition shadow-sm"
        >
          {item}
        </button>
      ))}
    </div>
  );
}