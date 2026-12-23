"use client";

import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactCard() {
  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-white/5 p-5">
      <h3 className="text-lg font-bold text-white">
        📧 Contact
      </h3>

      <div className="mt-4 space-y-2.5 text-sm text-gray-300">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-400">Email</p>
          <a
            href="mailto:ashusaggel1234@gmail.com"
            className="text-cyan-400 hover:underline break-all"
          >
            ashusaggel1234@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-2">
          <Phone size={14} className="text-cyan-400 shrink-0" />
          <a
            href="tel:+919304655439"
            className="text-gray-200 hover:text-cyan-300"
          >
            +91 9304655439
          </a>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-cyan-400 shrink-0" />
          <span>Katihar, Bihar, India</span>
        </div>
      </div>

      <a
        href="mailto:ashusaggel1234@gmail.com"
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 font-semibold text-white transition hover:brightness-110"
      >
        <Mail size={18} />
        Contact Now
      </a>
    </div>
  );
}
