"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, X } from "lucide-react";
import dynamic from "next/dynamic";

// Heavy sub-components — only load when the user clicks the assistant button.
const Sidebar  = dynamic(() => import("./Sidebar"),  { ssr: false });
const ChatArea = dynamic(() => import("./ChatArea"), { ssr: false });

export default function FullScreenAI() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Subtle Collapsed Corner Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI Portfolio Assistant"
          title="Ask AI Assistant"
          className="fixed bottom-6 right-6 z-[9999] flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-[#0F172A]/90 text-cyan-300 shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-cyan-400 hover:bg-[#16223B] hover:text-white cursor-pointer"
        >
          <Bot size={22} />
        </button>
      )}

      {/* Fullscreen Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-5 z-[99999] flex overflow-hidden rounded-3xl border border-cyan-500/20 bg-[#0F172A] shadow-[0_0_80px_rgba(0,0,0,.35)]"
          >
            <Sidebar />

            <div className="flex flex-1 flex-col">
              <div className="flex h-20 items-center justify-between border-b border-white/10 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-8">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    Ashutosh AI Assistant
                  </h2>
                  <p className="text-sm text-white/80">
                    Powered by Gemini AI
                  </p>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close AI Assistant"
                  className="rounded-full bg-white/20 p-3 transition hover:bg-white/30 cursor-pointer"
                >
                  <X className="text-white" size={24} />
                </button>
              </div>

              <ChatArea />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
