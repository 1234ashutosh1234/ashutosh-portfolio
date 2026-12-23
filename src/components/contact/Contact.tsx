"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, Send, Download, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await emailjs.sendForm(
        "service_7zdwi1l",
        "template_mq70gb9",
        form.current,
        "6SYwAfiQTfe5f_30w"
      );

      form.current.reset();
      setSuccess("✅ Message sent successfully! I'll get back to you promptly.");

      setTimeout(() => {
        setSuccess("");
      }, 5000);
    } catch (err: unknown) {
      console.error(err);

      if (err && typeof err === "object" && "text" in err) {
        setError(String((err as { text: string }).text));
      } else {
        setError("❌ Failed to send message. Please reach out directly via email.");
      }

      setTimeout(() => {
        setError("");
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-transparent py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={13} /> Get In Touch
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Let&apos;s Build Something Meaningful
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-300">
            Open to Software Engineering / SDE Internships and Entry-Level Opportunities in India — including Full-Stack, Backend, AI/ML, and Data Analytics roles.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Contact Info & Quick Action Buttons (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Mail size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Email Directly
                </h3>
                <a
                  href="mailto:ashusaggel1234@gmail.com"
                  className="text-white font-medium text-sm sm:text-base hover:text-cyan-300 transition break-all"
                >
                  ashusaggel1234@gmail.com
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Phone size={22} />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Phone
                </h3>
                <a
                  href="tel:+919304655439"
                  className="text-white font-medium text-sm sm:text-base hover:text-cyan-300 transition"
                >
                  +91 9304655439
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <MapPin size={22} />
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Location
                </h3>
                <p className="text-white font-medium text-sm sm:text-base">
                  Katihar, Bihar, India
                </p>
              </div>
            </div>

            {/* 4 Recruiter Quick Connect Buttons */}
            <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-md space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Quick Candidate Connect
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="mailto:ashusaggel1234@gmail.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20 hover:border-cyan-400"
                >
                  <Mail size={14} />
                  <span>Email Me</span>
                </a>

                <a
                  href="/resume/Ashutosh_Raj_Resume.pdf?v=2026-12"
                  download="Ashutosh_Raj_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 p-3 text-xs font-semibold text-purple-300 transition hover:bg-purple-500/20 hover:border-purple-400"
                >
                  <Download size={14} />
                  <span>Resume PDF</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-semibold text-gray-200 transition hover:bg-white/10 hover:border-[#6366F1] hover:text-indigo-300"
                >
                  <FaLinkedin size={14} />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://github.com/1234ashutosh1234"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-semibold text-gray-200 transition hover:bg-white/10 hover:border-cyan-400 hover:text-cyan-300"
                >
                  <FaGithub size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Working EmailJS Form (7 cols) */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md shadow-xl"
          >
            <h3 className="text-xl font-bold text-white mb-4">
              Send a Direct Message
            </h3>

            <div className="grid gap-4 sm:grid-cols-2 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  required
                  placeholder="e.g. Sarah Connor"
                  className="w-full rounded-xl border border-white/10 bg-[#0F172A]/80 p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  name="from_email"
                  required
                  placeholder="e.g. sarah@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0F172A]/80 p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                placeholder="e.g. Internship Opportunity / Technical Collaboration"
                className="w-full rounded-xl border border-white/10 bg-[#0F172A]/80 p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            <div className="mb-5">
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                name="message"
                required
                placeholder="Share role details, team context, or project questions..."
                className="w-full rounded-xl border border-white/10 bg-[#0F172A]/80 p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 px-7 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] shadow-lg shadow-cyan-500/20 disabled:opacity-50 cursor-pointer"
            >
              <Send size={15} />
              {loading ? "Sending Message..." : "Send Message"}
            </button>

            {success && (
              <p className="mt-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 p-3 text-xs sm:text-sm text-emerald-300">
                {success}
              </p>
            )}

            {error && (
              <p className="mt-4 rounded-xl bg-red-500/20 border border-red-500/30 p-3 text-xs sm:text-sm text-red-300">
                {error}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
