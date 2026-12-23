"use client";
import { useState, useEffect, useRef, useCallback } from "react";

import ResumeCard from "./ResumeCard";
import GitHubCard from "./GitHubCard";
import LinkedInCard from "./LinkedInCard";
import ContactCard from "./ContactCard";
import ProjectCard from "./ProjectCard";
import TypingIndicator from "./TypingIndicator";
import Message from "./Message";
import InputBar from "./InputBar";

import { useChat } from "@/context/ChatContext";
import { ProjectAIKey, projectsAI } from "@/data/projectsAI";

interface ChatMessage {
  sender: "user" | "bot";
  text?: string;
  card?: "resume" | "github" | "linkedin" | "contact" | "certificates";
  project?: ProjectAIKey;
}

const projectPageMap: Record<ProjectAIKey, string> = {
  invoiceChecker: "/projects/invoice-checker",
  careerPilot: "/projects/careerpilot-ai",
  devflow: "/projects/devflow",
  dpiGovernance: "/projects/dpi-governance-ai",
  iimbxHelpdesk: "/projects/iimbx-course-helpdesk",
  aivoa: "/projects/aivoa-ai",
  n100: "/projects/n100",
  bluestock: "/projects/bluestock-mf-capstone",
};

export default function ChatArea() {

  const { action, clearAction } = useChat();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text:
        "👋 Welcome!\n\nI'm Ashutosh Raj's AI Assistant.\n\nAsk me anything about my projects, resume, GitHub, experience or skills.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const [lastTopic, setLastTopic] =
    useState<string | null>(null);

  const bottomRef =
    useRef<HTMLDivElement>(null);

  /* Auto Scroll */

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  /* Handle Welcome Popup Actions */

  

  /* Typing Animation */

  const typeMessage = async (
    text: string
  ) => {

    setMessages(prev => [
      ...prev,
      {
        sender: "bot",
        text: "",
      },
    ]);

    for (let i = 1; i <= text.length; i++) {

      await new Promise(resolve =>
        setTimeout(resolve, 12)
      );

      setMessages(prev => {

        const updated = [...prev];

        updated[updated.length - 1] = {
          sender: "bot",
          text: text.slice(0, i),
        };

        return updated;

      });

    }

  };

  const sendMessage = useCallback(async (text: string) => {

  if (!text.trim()) return;

  const userMessage: ChatMessage = {
    sender: "user",
    text,
  };

 

  setMessages(prev => [
    ...prev,
    userMessage,
  ]);

  setLoading(true);

  try {

    const response = await fetch("/api/chat", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({

        message: text,

        previousTopic: lastTopic,

        history: messages
          .slice(-8)
          .map(m => ({
            sender: m.sender,
            text: m.text,
          })),

      }),

    });

    const data = await response.json();

    if (data.topic) {
      setLastTopic(data.topic);
    }

    if (data.card) {

      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          card: data.card,
        },
      ]);

    }

    else if (data.project) {

      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          project: data.project,
        },
      ]);

    }

    else {

      await typeMessage(

        data.reply ??

        "Sorry, I couldn't generate a response."

      );

    }

  }

  catch (error) {

    console.error(error);

    setMessages(prev => [

      ...prev,

      {

        sender: "bot",

        text:
          "❌ Sorry, Gemini AI is currently unavailable.",

      },

    ]);

  }

  finally {

    setLoading(false);

    requestAnimationFrame(() => {

      bottomRef.current?.scrollIntoView({

        behavior: "smooth",

        block: "end",

      });

    });

  }

}, [lastTopic, messages]);

useEffect(() => {
  if (!action) return;

  const timer = setTimeout(() => {
    switch (action.type) {
      case "resume":
        setMessages(prev => [
          ...prev,
          { sender: "bot", card: "resume" },
        ]);
        break;

      case "github":
        setMessages(prev => [
          ...prev,
          { sender: "bot", card: "github" },
        ]);
        break;

      case "linkedin":
        setMessages(prev => [
          ...prev,
          { sender: "bot", card: "linkedin" },
        ]);
        break;

      case "contact":
        setMessages(prev => [
          ...prev,
          { sender: "bot", card: "contact" },
        ]);
        break;

      case "certificates":
        setMessages(prev => [
          ...prev,
          { sender: "bot", card: "certificates" },
        ]);
        break;

      case "project":
        setMessages(prev => [
          ...prev,
          {
            sender: "bot",
            project: action.payload,
          },
        ]);
        break;

      case "message":
        sendMessage(action.payload);
        break;
    }

    clearAction();
  }, 0);

  return () => clearTimeout(timer);
}, [action, clearAction, sendMessage]);

return (
  <div className="flex h-full flex-col pb-4">

    {/* Messages */}

    <div className="flex-1 overflow-y-auto px-6 py-6">

      <div className="flex flex-col gap-6">

        {messages.map((msg, index) => (
          <div key={index}>

            {/* Resume */}

            {msg.card === "resume" && (
              <ResumeCard />
            )}

            {/* GitHub */}

            {msg.card === "github" && (
              <GitHubCard />
            )}

            {/* LinkedIn */}

            {msg.card === "linkedin" && (
              <LinkedInCard />
            )}

            {/* Contact */}

            {msg.card === "contact" && (
              <ContactCard />
            )}

            {/* Certificates */}

            {msg.card === "certificates" && (
              <Message
                sender="bot"
                text="Ashutosh holds Microsoft Power BI Data Analyst (PL-300), Oracle AI Foundations — Agentic AI, NPTEL Cloud & Distributed Systems — Elite (73%), and TCS iON Career Edge — AI Foundation. Achievements & Leadership: Rank 1 Winner (Nexus AI Quiz Ignite 2026), Google Student Ambassador 2026, Shortlisted (Amazon ML Summer School), and T&P & Tech Fest Coordinator (KEC). See the Certifications section for PDFs."
              />
            )}

            {/* Project Card */}

            {msg.project && projectsAI[msg.project] && (
              <ProjectCard
                title={projectsAI[msg.project].title}
                image={projectsAI[msg.project].image}
                description={projectsAI[msg.project].description}
                github={projectsAI[msg.project].github}
                demo={projectsAI[msg.project].demo}
                projectPage={projectPageMap[msg.project]}
              />
            )}

            {/* Normal Message */}

            {!msg.card &&
              !msg.project && (
                <Message
                  sender={msg.sender}
                  text={msg.text || ""}
                />
              )}

          </div>
        ))}

        {/* Typing */}

        {loading && (
          <TypingIndicator />
        )}

        <div ref={bottomRef} />

      </div>

    </div>

    {/* Input */}

    <div className="border-t border-white/10 bg-[#0F172A] px-5 pb-10 pt-5">

      <InputBar
        onSend={sendMessage}
      />

    </div>

  </div>
);
}