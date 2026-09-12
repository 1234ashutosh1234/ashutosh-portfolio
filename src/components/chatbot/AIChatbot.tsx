"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";

import ChatHeader from "./ChatHeader";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";
import QuickActions from "./QuickActions";
import SuggestedQuestions from "./SuggestedQuestions";
import ProjectPreviewCard from "./ProjectPreviewCard";

import { cardsAI } from "@/data/cardsAI";
import { projectsAI } from "@/data/projectsAI";

interface Message {
  sender: "bot" | "user";
  text?: string;
  type?: "text" | "project" | "card";
  project?: "n100" | "bluestock" | "devflow" | "dpiGovernance";
  card?: "resume" | "github" | "contact" | "certificates";
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      type: "text",
      text: "Hi! I'm Ashutosh Raj's AI Portfolio Assistant.\nI can help you quickly explore his skills, projects, resume, certifications and experience.",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      bottomRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [messages, typing]);

  const sendMessage = async (text?: string) => {
    const message = text || input;
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        type: "text",
        text: message,
      },
    ]);

    setInput("");
    setTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await response.json();
      setTyping(false);

      if (data.card) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            type: "card",
            card: data.card,
          },
        ]);
      } else if (data.project) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            type: "project",
            project: data.project,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            type: "text",
            text: data.reply || data.answer || "I can help you explore Ashutosh's projects, resume, or technical skills.",
          },
        ]);
      }
    } catch (error) {
      console.error(error);
      setTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          type: "text",
          text: "I am ready to help you explore Ashutosh's verified profile, skills, resume, or projects.",
        },
      ]);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!open && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] shadow-2xl"
          aria-label="Open AI Assistant Chatbot"
        >
          <MessageCircle size={26} className="text-white" />
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 right-3 left-3 sm:left-auto sm:right-6 z-[99999] flex h-[calc(100vh-80px)] max-h-[720px] w-auto sm:w-[430px] flex-col rounded-3xl border border-[#6366F1]/30 bg-[#0F172A] shadow-2xl overflow-hidden"
          >
            <ChatHeader onClose={() => setOpen(false)} />

            {/* Quick Actions Header */}
            <div className="border-b border-white/10 p-3.5 bg-white/5 backdrop-blur-md">
              <QuickActions onSelect={(text) => sendMessage(text)} />
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => {
                if (msg.type === "card") {
                  const card = cardsAI[msg.card!];
                  return (
                    <ProjectPreviewCard
                      key={index}
                      title={card.title}
                      image={card.image}
                      description={card.description}
                      demo={card.demo}
                      github={card.github}
                    />
                  );
                }

                if (msg.type === "project") {
                  const project = projectsAI[msg.project!];
                  return (
                    <ProjectPreviewCard
                      key={index}
                      title={project.title}
                      image={project.image}
                      description={project.description}
                      demo={project.demo}
                      github={project.github}
                    />
                  );
                }

                return (
                  <ChatBubble
                    key={index}
                    sender={msg.sender}
                    text={msg.text || ""}
                  />
                );
              })}

              {typing && <TypingIndicator />}

              {/* Recruiter Suggested Questions */}
              <div className="pt-2">
                <SuggestedQuestions onSelect={(text) => sendMessage(text)} />
              </div>

              <div ref={bottomRef} />
            </div>

            {/* Input Bar */}
            <div className="border-t border-white/10 p-4 bg-[#0F172A]">
              <div className="flex items-center gap-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      sendMessage();
                    }
                  }}
                  placeholder="Ask about skills, projects, resume..."
                  className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400"
                />

                <button
                  type="button"
                  onClick={() => sendMessage()}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 text-white transition hover:scale-105"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
