"use client";

import React, { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import JobDescriptionInput from "./components/JobDescriptionInput";
import AnalysisResult from "./components/AnalysisResult";
import { Sparkles, ArrowRight, ShieldCheck, Zap, BarChart3, Loader2, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AnalysisResult as AnalysisResultType } from "../types/analysis";

export default function Page() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisResultType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!resumeFile) {
      setError("Please upload your resume first.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please provide a job description.");
      return;
    }

    setError(null);
    setLoading(true);
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("jobDescription", jobDescription);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Server error occurred during analysis.");
      }

      const data = await res.json();
      setAnalysis(data.result || data);

      // Smooth scroll to results on mobile
      if (window.innerWidth < 1024) {
        setTimeout(() => {
          document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-200/20 blur-[120px] animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-200/20 blur-[120px] animate-float" style={{ animationDelay: '-3s' }} />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {/* Header/Hero */}
        <header className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4"
          >
            <Sparkles className="w-3 h-3" /> AI-Powered Career Intelligence
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight"
          >
            Land Your <span className="accent-gradient-text px-2">Dream Job</span> <br />
            with Precision AI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg text-slate-500 font-medium leading-relaxed"
          >
            Our advanced neural analyzer compares your resume against any job description
            to provide deep insights, skill gap analysis, and strategic recommendations.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Section */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-6 md:p-8 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <ShieldCheck className="w-24 h-24 text-indigo-600" />
              </div>

              <ResumeUpload file={resumeFile} setFile={setResumeFile} />

              <JobDescriptionInput
                value={jobDescription}
                onChange={setJobDescription}
              />

              <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="premium-button w-full sm:w-auto min-w-[200px] h-14"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Analyzing Intelligence...</span>
                    </>
                  ) : (
                    <>
                      <span>Run Analysis</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-4 text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-semibold">Fast Processing</span>
                  </div>
                  <div className="w-px h-4 bg-slate-200" />
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-semibold">Deep Analytics</span>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-sm font-medium flex items-center gap-3"
                  >
                    <div className="p-1 bg-rose-100 rounded-full">
                      <ArrowRight className="w-3 h-3 rotate-180" />
                    </div>
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 opacity-40 grayscale transition-all hover:grayscale-0 hover:opacity-100 duration-500">
              <span className="font-bold tracking-tighter text-xl text-slate-400">OPENROUTER</span>
              <span className="font-bold tracking-tighter text-xl text-slate-400">NEXT.JS 14</span>
              <span className="font-bold tracking-tighter text-xl text-slate-400">TAILWIND</span>
              <span className="font-bold tracking-tighter text-xl text-slate-400">FRAMER</span>
            </div>
          </motion.section>

          {/* Results Section */}
          <motion.aside
            id="results-section"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-5 sticky top-8"
          >
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 px-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                Live Analysis Results
              </h2>

              <div className="min-h-[400px]">
                {loading ? (
                  <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[500px]">
                    <div className="relative">
                      <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full animate-pulse" />
                      <Loader2 className="w-16 h-16 text-indigo-600 animate-spin relative" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-slate-900">Neural Engine Processing</h3>
                      <p className="text-slate-500 max-w-xs mx-auto">
                        Extracting semantics and matching skill vectors. This usually takes 10-30 seconds.
                      </p>
                    </div>
                    <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "95%" }}
                        transition={{ duration: 25, ease: "linear" }}
                        className="h-full bg-indigo-600 shimmer"
                      />
                    </div>
                  </div>
                ) : analysis ? (
                  <AnalysisResult analysis={analysis} />
                ) : (
                  <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-4 min-h-[500px] border-dashed border-2">
                    <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300">
                      <Target className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-700">Ready for Input</h3>
                      <p className="text-sm text-slate-400 max-w-[240px]">
                        Upload your resume and paste the job details to see your match breakdown here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>

        <footer className="mt-20 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} {process.env.NEXT_PUBLIC_APP_NAME || "Resume Analyzer"}.
            Built with precision using advanced AI models.
          </p>
        </footer>
      </main>
    </div>
  );
}
