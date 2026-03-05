"use client";

import React from "react";
import {
  CheckCircle,
  XCircle,
  Lightbulb,
  Target,
  Trophy,
  AlertTriangle,
  ChevronRight,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";
import { AnalysisResult as AnalysisResultType } from "../../types/analysis";

type Props = {
  analysis: AnalysisResultType;
};

export default function AnalysisResult({ analysis }: Props) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Match Score Header */}
      <motion.div variants={item} className="p-8 glass-card border-indigo-100 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-indigo-50/50 to-white">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="58"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-slate-100"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="58"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={364.4}
              initial={{ strokeDashoffset: 364.4 }}
              animate={{ strokeDashoffset: 364.4 - (364.4 * analysis.match_percentage) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-indigo-600"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-slate-900">{analysis.match_percentage}%</span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Match</span>
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
            Match Analysis <Trophy className="w-5 h-5 text-amber-500" />
          </h3>
          <p className="mt-2 text-slate-600 leading-relaxed max-w-2xl">
            {analysis.summary}
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills Section */}
        <motion.div variants={item} className="space-y-6">
          <div className="glass-card p-6 h-full border-emerald-50">
            <h4 className="flex items-center gap-2 font-bold text-emerald-700 mb-4">
              <CheckCircle className="w-5 h-5" /> Matching Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {analysis.matching_skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="space-y-6">
          <div className="glass-card p-6 h-full border-rose-50">
            <h4 className="flex items-center gap-2 font-bold text-rose-700 mb-4">
              <XCircle className="w-5 h-5" /> Missing Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {analysis.missing_skills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-100 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Detailed Analysis */}
      <motion.div variants={item} className="glass-card overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <h4 className="font-bold text-slate-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-indigo-500" /> Deep Dive Analysis
          </h4>
          <span className="text-xs font-mono bg-indigo-100 text-indigo-700 px-2 py-1 rounded">AI POWERED</span>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="p-6 space-y-2">
            <h5 className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" /> Experience Alignment
            </h5>
            <p className="text-slate-700 leading-relaxed italic border-l-4 border-indigo-200 pl-4 py-1">
              "{analysis.experience_alignment}"
            </p>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h5 className="text-sm font-bold text-emerald-600 flex items-center gap-2">
                <Trophy className="w-4 h-4" /> Principal Strengths
              </h5>
              <ul className="space-y-2">
                {analysis.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <ChevronRight className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-sm font-bold text-rose-600 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Potential Weaknesses
              </h5>
              <ul className="space-y-2">
                {analysis.weaknesses.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <ChevronRight className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Improvement Suggestions */}
      <motion.div variants={item} className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200">
        <h4 className="flex items-center gap-2 font-bold mb-4">
          <Lightbulb className="w-5 h-5 text-amber-300" /> Strategic Improvements
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.improvement_suggestions.map((s, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-xl text-sm leading-relaxed">
              {s}
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-white/20 rounded-xl border border-white/30 text-center">
          <p className="font-bold text-lg mb-1">Final Verdict</p>
          <p className="opacity-90">{analysis.final_recommendation}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
