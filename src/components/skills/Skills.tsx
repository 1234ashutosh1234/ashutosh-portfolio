"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Code, Brain, BarChart3, Globe, Database, Layers, Wrench, Sparkles, BookOpen } from "lucide-react";
import { skillCategories, currentlyLearning, ProficiencyLevel } from "@/data/skills";

export default function Skills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Code":
        return <Code className="text-cyan-400" size={20} />;
      case "Brain":
        return <Brain className="text-purple-400" size={20} />;
      case "BarChart3":
        return <BarChart3 className="text-blue-400" size={20} />;
      case "Globe":
        return <Globe className="text-[#00E5FF]" size={20} />;
      case "Database":
        return <Database className="text-amber-400" size={20} />;
      case "Layers":
        return <Layers className="text-pink-400" size={20} />;
      case "Wrench":
        return <Wrench className="text-green-400" size={20} />;
      default:
        return <Code className="text-cyan-400" size={20} />;
    }
  };

  const getProficiencyBadge = (level: ProficiencyLevel) => {
    switch (level) {
      case "Proficient":
        return (
          <span className="rounded-full bg-cyan-500/15 border border-cyan-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
            Proficient
          </span>
        );
      case "Working Knowledge":
        return (
          <span className="rounded-full bg-purple-500/15 border border-purple-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
            Working Knowledge
          </span>
        );
      case "Familiar":
        return (
          <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
            Familiar
          </span>
        );
    }
  };

  // Filter skills based on search query and category selection
  const filteredCategories = skillCategories
    .map((category) => {
      if (selectedCategory !== "all" && category.id !== selectedCategory) {
        return null;
      }
      const matchingSkills = category.skills.filter(
        (skill) =>
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (skill.description &&
            skill.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      if (matchingSkills.length === 0 && searchQuery !== "") {
        return null;
      }

      return {
        ...category,
        skills: searchQuery === "" ? category.skills : matchingSkills,
      };
    })
    .filter(Boolean);

  return (
    <section id="skills" className="py-24 bg-transparent">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 font-semibold text-xs md:text-sm">
            Recruiter Skill Index
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold mt-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills & Expertise
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-300">
            Structured inventory of actual technologies, frameworks, and developer tools used across my AI, Data Analytics, and Full Stack engineering projects.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-4 rounded-3xl border border-cyan-500/20 bg-white/5 p-4 backdrop-blur-xl shadow-xl">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" size={18} />
            <input
              type="text"
              placeholder="Search skill (e.g. Python, SQL, Next.js)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-[#0F172A]/80 py-2.5 pl-11 pr-4 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              All Skills
            </button>

            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md"
                    : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                {cat.title.replace(/^\d+\.\s*/, "")}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid (7 Categories) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category!.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col justify-between rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-7 shadow-xl hover:border-cyan-400/40 transition-all duration-300"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/5 border border-white/10">
                    {getCategoryIcon(category!.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {category!.title}
                  </h3>
                </div>

                {/* Skill Items */}
                <div className="space-y-4">
                  {category!.skills.map((skill, i) => (
                    <div
                      key={i}
                      className="group rounded-2xl border border-white/5 bg-[#0F172A]/60 p-3.5 transition hover:border-cyan-500/30 hover:bg-[#0F172A]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-sm font-bold text-white group-hover:text-cyan-300">
                          {skill.name}
                        </span>
                        {getProficiencyBadge(skill.proficiency)}
                      </div>
                      {skill.description && (
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-purple-500/20 bg-purple-500/5 p-8 backdrop-blur-xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-purple-500/20 border border-purple-500/30 text-purple-300">
              <BookOpen size={20} />
            </div>
            <div>
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                Continuous Technical Growth
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                Currently Learning & Expanding
              </h3>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {currentlyLearning.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-purple-500/40"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-purple-300">
                    {item.name}
                  </span>
                  <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200 border border-purple-500/30">
                    {item.focusArea}
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}