"use client";
import React, { useState } from "react";
import heroCaveImg from "@/src/assets/images/hero_batcave_console_1797190565006.jpg";
import batEmblemImg from "@/src/assets/images/bat_emblem_obsidian_1797190565475.jpg";

const DOSSIER_SUMMARY = [
  { label: "Operative", value: "Shresth Maheshwari" },
  { label: "Base", value: "NIT Hamirpur" },
  { label: "Specialty", value: "Full-Stack & Web3" },
  { label: "Archives", value: "3 Projects · 32 Works" },
];

export default function BatcomputerHero({
  onOpenTerminal,
  onNavigateCommand,
}) {
  const [caveImgFailed, setCaveImgFailed] = useState(false);
  const [emblemImgFailed, setEmblemImgFailed] = useState(false);

  return (
    <div className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Full-Bleed Atmospheric Batcave Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        {!caveImgFailed && (
          <img
            src={heroCaveImg.src}
            alt="Subterranean Batcave command chamber"
            referrerPolicy="no-referrer"
            onError={() => setCaveImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050608] via-[#050608]/88 to-[#050608]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-transparent to-[#050608]/75" />
        <div className="absolute inset-0 cinema-grain opacity-40" />
      </div>

      {/* Strict 3-Zone Top Bar */}
      <header className="relative z-20 max-w-[1200px] mx-auto px-6 py-5 flex items-center justify-between gap-8 border-b border-white/[0.08]">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#top"
          className="font-ethnocentric text-sm md:text-base tracking-tight text-zinc-100 whitespace-nowrap shrink-0"
        >
          Shresth Maheshwari
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary Archives"
          className="hidden md:flex items-center gap-7 font-genesix text-sm text-zinc-400"
        >
          <button
            type="button"
            onClick={() => onNavigateCommand("identity")}
            className="hover:text-zinc-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Identity
          </button>
          <button
            type="button"
            onClick={() => onNavigateCommand("projects")}
            className="hover:text-zinc-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigateCommand("works")}
            className="hover:text-zinc-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Works
          </button>
          <button
            type="button"
            onClick={() => onNavigateCommand("blogs")}
            className="hover:text-zinc-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Blogs
          </button>
          <button
            type="button"
            onClick={() => onNavigateCommand("contact")}
            className="hover:text-zinc-100 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="px-4 py-2 font-ethnocentric text-[11px] text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Open Bat Terminal
          </button>
        </div>
      </header>

      {/* Cinematic 2-Column Hero Split */}
      <div
        id="top"
        className="relative z-10 max-w-[1200px] mx-auto px-6 py-12 md:py-16 lg:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Cinematic Batman Hero & Open Terminal CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="font-genesix text-xs tracking-wide text-[#D4AF37]">
                Batcomputer · Wayne Enterprises
              </p>

              <h1
                className="font-ethnocentric text-zinc-50 tracking-tight leading-[1.12] text-balance max-w-2xl"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}
              >
                Welcome to the Batcomputer.
              </h1>

              <p className="font-genesix text-base md:text-lg text-zinc-300 leading-relaxed max-w-xl">
                Full-stack systems, Web3 protocols, and field dispatches by Shresth Maheshwari. Open the Bat Terminal below to inspect the archives.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="px-5 py-3 font-ethnocentric text-xs text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Open Bat Terminal
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateCommand("works")}
                  className="px-5 py-3 font-genesix text-sm text-zinc-200 border border-white/15 hover:border-white/30 bg-[#0B0E14]/80 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Trace GitHub Works
                </button>
              </div>
              <p className="font-genesix text-xs text-zinc-400">
                Type <span className="font-ethnocentric text-[#D4AF37]">help</span> inside the Bat Terminal window or select an archive above.
              </p>
            </div>
          </div>

          {/* Right Column: Batcomputer Display Window */}
          <div className="lg:col-span-5 flex">
            <div className="w-full min-h-[340px] lg:h-full rounded-xl overflow-hidden border border-white/15 bg-[#090B10] shadow-2xl shadow-black/80 flex flex-col">
              {/* Computer Window Title Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F131B] border-b border-white/10 shrink-0">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  batcomputer — display 01
                </span>
                <span className="w-9" aria-hidden="true" />
              </div>

              {/* Inner Display Screen */}
              <div className="relative flex-1 min-h-[280px]">
                {!emblemImgFailed ? (
                  <img
                    src={batEmblemImg.src}
                    alt="Forged carbon fiber and brushed titanium bat emblem on dark slate"
                    referrerPolicy="no-referrer"
                    onError={() => setEmblemImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#090C12] p-8">
                    <span className="font-ethnocentric text-lg text-zinc-500">
                      Batcomputer
                    </span>
                  </div>
                )}

                {/* Subtle Architectural Corner Reticles */}
                <div className="pointer-events-none absolute inset-4">
                  <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#D4AF37]/45" />
                  <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#D4AF37]/45" />
                  <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#D4AF37]/45" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#D4AF37]/45" />
                </div>

                {/* Measured Scrim Caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent p-5 pt-12">
                  <div className="space-y-1">
                    <p className="font-ethnocentric text-[11px] text-[#D4AF37]">
                      WayneTech Workstation
                    </p>
                    <p className="font-genesix text-sm text-zinc-200">
                      Shresth Maheshwari · Full-Stack Architect
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Dossier Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {DOSSIER_SUMMARY.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-genesix text-xs text-zinc-500">{item.label}</p>
              <p className="font-genesix text-sm md:text-base text-zinc-200 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
