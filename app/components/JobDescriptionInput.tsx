"use client";

import React from "react";
import { Briefcase } from "lucide-react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function JobDescriptionInput({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
        <Briefcase className="w-4 h-4 text-indigo-500" />
        Job Description
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={10}
        placeholder="Paste the job description here to analyze the match..."
        className="premium-input min-h-[200px] resize-none text-sm leading-relaxed"
      />
    </div>
  );
}
