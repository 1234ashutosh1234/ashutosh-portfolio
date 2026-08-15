"use client";

import { motion } from "framer-motion";
import { User, Layout, Cpu, Database, MonitorCheck, ArrowDown } from "lucide-react";

export interface ArchitectureNode {
  layer: string;
  technology: string;
  description: string;
  icon: "user" | "frontend" | "logic" | "analytics" | "database" | "output";
}

export interface TechnicalArchitectureProps {
  projectTitle: string;
  nodes: ArchitectureNode[];
  summary: string;
}

export default function TechnicalArchitecture({
  projectTitle,
  nodes,
  summary,
}: TechnicalArchitectureProps) {
  const getIcon = (type: ArchitectureNode["icon"]) => {
    switch (type) {
      case "user":
        return <User className="text-cyan-400" size={20} />;
      case "frontend":
        return <Layout className="text-[#00E5FF]" size={20} />;
      case "logic":
        return <Cpu className="text-[#6366F1]" size={20} />;
      case "analytics":
        return <Cpu className="text-[#8B5CF6]" size={20} />;
      case "database":
        return <Database className="text-amber-400" size={20} />;
      case "output":
        return <MonitorCheck className="text-green-400" size={20} />;
      default:
        return <Cpu className="text-cyan-400" size={20} />;
    }
  };

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
      <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h4 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="text-cyan-400" size={22} />
            Technical System Architecture
          </h4>
          <p className="text-xs text-gray-400 mt-1">
            Data flow & engineering pipeline visualization for {projectTitle}
          </p>
        </div>
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-500/30">
          Interview Ready Diagram
        </span>
      </div>

      {/* Diagram Grid / Flow Stack */}
      <div className="relative my-6 space-y-3">
        {nodes.map((node, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Step Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="w-full rounded-2xl border border-cyan-500/20 bg-[#0F172A]/90 p-4 shadow-lg hover:border-cyan-400/50 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10">
                    {getIcon(node.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                      Layer {index + 1}: {node.layer}
                    </span>
                    <h5 className="text-base font-bold text-white">
                      {node.technology}
                    </h5>
                  </div>
                </div>
                <p className="text-xs text-gray-300 sm:max-w-md leading-relaxed bg-white/5 p-2.5 rounded-xl border border-white/5">
                  {node.description}
                </p>
              </div>
            </motion.div>

            {/* Downward Connector Arrow */}
            {index < nodes.length - 1 && (
              <div className="my-1 flex items-center justify-center text-cyan-400/70">
                <ArrowDown size={18} className="animate-bounce" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Architecture Explanation */}
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
          Architecture Walkthrough & Data Flow
        </h5>
        <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
          {summary}
        </p>
      </div>
    </div>
  );
}
