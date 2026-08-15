"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send } from "lucide-react";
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
      setSuccess("✅ Message sent successfully!");

      setTimeout(() => {
        setSuccess("");
      }, 4000);
    } catch (err: unknown) {
      console.error(err);

      if (err && typeof err === "object" && "text" in err) {
        setError(String((err as { text: string }).text));
      } else {
        setError("❌ Failed to send message.");
      }

      setTimeout(() => {
        setError("");
      }, 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-transparent py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold text-xs sm:text-sm">
            Get In Touch
          </p>

          <h2 className="mt-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-3xl sm:text-5xl font-extrabold text-transparent">
            Contact Me
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-300">
            I&apos;m always open to internship opportunities, technical collaborations, and project inquiries.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6"
          >
            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5 sm:p-6 backdrop-blur-xl flex items-center gap-4 sm:gap-5">
              <Mail className="text-cyan-400 shrink-0" size={24} />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-white text-base">Email</h3>
                <p className="text-gray-300 text-sm sm:text-base break-all">
                  ashu953442@gmail.com
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5 sm:p-6 backdrop-blur-xl flex items-center gap-4 sm:gap-5">
              <Phone className="text-cyan-400 shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-white text-base">Phone</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5 sm:p-6 backdrop-blur-xl flex items-center gap-4 sm:gap-5">
              <MapPin className="text-cyan-400 shrink-0" size={24} />
              <div>
                <h3 className="font-bold text-white text-base">Location</h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  Bihar, India
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href="https://github.com/1234ashutosh1234"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cyan-500 p-3.5 text-white transition hover:bg-cyan-500/20"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cyan-500 p-3.5 text-white transition hover:bg-cyan-500/20"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-cyan-500/20 bg-white/5 p-5 sm:p-8 backdrop-blur-xl max-w-full"
          >
            <input
              type="text"
              name="from_name"
              required
              placeholder="Your Name"
              className="mb-4 w-full rounded-xl border border-white/10 bg-[#111827] p-3.5 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400"
            />
            <input
              type="email"
              name="from_email"
              required
              placeholder="Your Email"
              className="mb-4 w-full rounded-xl border border-white/10 bg-[#111827] p-3.5 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400"
            />
            <input
              type="text"
              name="subject"
              required
              placeholder="Subject"
              className="mb-4 w-full rounded-xl border border-white/10 bg-[#111827] p-3.5 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400"
            />
            <textarea
              rows={5}
              name="message"
              required
              placeholder="Your Message"
              className="mb-5 w-full rounded-xl border border-white/10 bg-[#111827] p-3.5 text-sm text-white placeholder-gray-400 outline-none focus:border-cyan-400"
            />

            <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value="https://ashutoshvats.in" />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white transition hover:scale-105 disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>

            {success && (
              <p className="mt-4 rounded-xl bg-green-500/20 p-3.5 text-xs sm:text-sm text-green-400">
                {success}
              </p>
            )}

            {error && (
              <p className="mt-4 rounded-xl bg-red-500/20 p-3.5 text-xs sm:text-sm text-red-400">
                {error}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}