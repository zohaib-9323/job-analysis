import React from "react";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Resume Matcher | Precision Career Intelligence",
  description: "Analyze how well your resume matches a job description using advanced AI. Get skill gap analysis, experience alignment, and strategic improvement suggestions.",
  keywords: ["resume analysis", "AI recruitment", "ATS optimization", "career coaching", "job application"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen bg-slate-50">{children}</body>
    </html>
  );
}
