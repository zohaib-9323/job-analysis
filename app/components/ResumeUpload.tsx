"use client";

import React, { useState, useRef } from "react";
import { Upload, FileText, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  file: File | null;
  setFile: (f: File | null) => void;
};

export default function ResumeUpload({ file, setFile }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    const allowed = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(f.type)) {
      alert("Only PDF and DOCX are supported.");
      return;
    }
    setFile(f);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    if (f) handleFile(f);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
        <FileText className="w-4 h-4 text-indigo-500" />
        Resume Document
      </label>

      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={() => inputRef.current?.click()}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`
              relative group cursor-pointer overflow-hidden
              flex flex-col items-center justify-center p-8 
              border-2 border-dashed rounded-2xl transition-all duration-300
              ${isDragging
                ? "border-indigo-500 bg-indigo-50/50"
                : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50/50"}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className={`
              p-4 rounded-full mb-4 transition-all duration-300
              ${isDragging ? "bg-indigo-100 text-indigo-600 scale-110" : "bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500"}
            `}>
              <Upload className="w-8 h-8" />
            </div>

            <div className="text-center">
              <p className="text-base font-medium text-slate-700">
                Click to upload or drag & drop
              </p>
              <p className="text-sm text-slate-500 mt-1">
                PDF or DOCX (Max 5MB)
              </p>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx"
              onChange={handleChange}
              className="hidden"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-between p-4 glass-card bg-indigo-50/30 border-indigo-100 ring-1 ring-indigo-500/10"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700 max-w-[200px] truncate">
                  {file.name}
                </p>
                <p className="text-xs text-indigo-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Ready to analyze
                </p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
