"use client";

interface Props {
  onSelect: (text: string) => void;
}

const questions = [
  "🚀 What are your latest projects?",
  "💡 Why should I consider Ashutosh?",
  "⚡ What are his strongest technical skills?",
  "🌐 Which projects have live demos?",
  "🛠 What technologies does he use?",
  "🤖 Does he have AI/ML projects?",
  "🐙 Where can I see his GitHub?",
  "📧 How can I contact him?",
];

export default function SuggestedQuestions({ onSelect }: Props) {
  return (
    <div className="space-y-2.5">
      <p className="text-[11px] uppercase tracking-widest text-cyan-400 font-bold">
        Recruiter Questions
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <button
            key={question}
            onClick={() => onSelect(question)}
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white transition"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}