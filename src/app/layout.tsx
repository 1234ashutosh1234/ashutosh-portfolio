import type { Metadata } from "next";
import "./globals.css";
import { ChatProvider } from "@/context/ChatContext";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const SITE_URL = "https://ashutoshvats.in";
const SITE_TITLE = "Ashutosh Raj | AI & Full-Stack Software Engineer";
const SITE_DESCRIPTION =
  "Final-year B.Tech CSE student (CGPA 7.32/10), Cyber Security & Bluestock Data Analyst Intern building full-stack, AI, and security-tested apps with Python, FastAPI, React/Next.js, and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,

  keywords: [
    "Ashutosh Raj",
    "Portfolio",
    "Software Engineer Intern",
    "SDE Intern",
    "Backend Developer",
    "Full-Stack Developer",
    "AI Engineer",
    "Data Analyst",
    "Python",
    "FastAPI",
    "React",
    "Next.js",
  ],

  authors: [{ name: "Ashutosh Raj", url: SITE_URL }],

  creator: "Ashutosh Raj",

  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Ashutosh Raj — Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AnimatedBackground />
        <ChatProvider>
          {children}
        </ChatProvider>
      </body>
    </html>
  );
}