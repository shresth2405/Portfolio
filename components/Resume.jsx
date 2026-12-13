"use client";
import React from "react";
import Link from "next/link";

function Resume() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border border-white/[0.08] rounded-lg bg-[#090B10] font-genesix">
      <div className="space-y-1">
        <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
          Curriculum Vitae
        </p>
        <p className="text-sm text-zinc-300">
          Verified engineering credentials, education, and full project history.
        </p>
      </div>
      <Link
        href="https://drive.google.com/file/d/1NNs2gD4c5RVvRHLgCFSmmskw4dov5TB5/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center px-5 py-2.5 font-ethnocentric text-[11px] text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] rounded-lg transition-colors whitespace-nowrap shrink-0"
      >
        Download Resume ↗
      </Link>
    </div>
  );
}

export default Resume;