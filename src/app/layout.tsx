import type { Metadata } from "next";
import "./globals.css";
import { ChatProvider } from "@/context/ChatContext";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

export const metadata: Metadata = {
  title: "Ashutosh Raj | Software Engineer, AI & Data Portfolio",
  description:
    "Portfolio of Ashutosh Raj — B.Tech CSE student & Bluestock Fintech Data Analyst Intern open to Software Engineering / SDE Internships and entry-level roles in India.",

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

  authors: [{ name: "Ashutosh Raj" }],

  creator: "Ashutosh Raj",

  openGraph: {
    title: "Ashutosh Raj | Software Engineer & AI Portfolio",
    description:
      "Software Engineering • Full-Stack • Backend • AI/ML • Data Analytics",
    images: ["/images/profile.png"],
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