"use client";
import React, { useEffect, useState } from "react";
import batEmblemImg from "@/src/assets/images/bat_emblem_obsidian_1797190565475.jpg";

const BOOT_PHASES = [
  { threshold: 0, label: "Initializing Batcomputer" },
  { threshold: 35, label: "Loading Gotham Archives" },
  { threshold: 72, label: "Mounting Bat Terminal" },
  { threshold: 100, label: "Workstation Ready" },
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const t = setTimeout(() => {
        setFadingOut(true);
        setTimeout(() => onComplete?.(), 200);
      }, 250);
      return () => clearTimeout(t);
    }

    const duration = 2100;
    const start = performance.now();
    let frameId;
    let fadeTimer;
    let doneTimer;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cinema ease-out curve
      const eased = 1 - Math.pow(1 - t, 2.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        fadeTimer = setTimeout(() => {
          setFadingOut(true);
          doneTimer = setTimeout(() => onComplete?.(), 350);
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setFadingOut(true);
    setTimeout(() => onComplete?.(), 200);
  };

  const currentPhase =
    [...BOOT_PHASES].reverse().find((p) => progress >= p.threshold)?.label ||
    BOOT_PHASES[0].label;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Batcomputer"
      className={`fixed inset-0 z-50 bg-[#050608] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Atmospheric Radial Vignette & Subtle 35mm Grain */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.08) 0%, rgba(5, 6, 8, 0.96) 62%, #050608 100%)",
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 cinema-grain opacity-45 pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg space-y-8">
        {/* Framed Forged-Carbon Bat Insignia */}
        <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-xl overflow-hidden border border-white/15 bg-[#090B10] shadow-[0_24px_70px_rgba(0,0,0,0.9)]">
          {!imgFailed ? (
            <img
              src={batEmblemImg.src}
              alt="Batcomputer insignia"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center brightness-95 contrast-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#090B10]">
              <span className="font-ethnocentric text-xs text-[#D4AF37]">
                Batcomputer
              </span>
            </div>
          )}

          {/* Corner Viewfinder Brackets */}
          <div className="pointer-events-none absolute inset-3">
            <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-[#D4AF37]/50" />
            <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-[#D4AF37]/50" />
            <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-[#D4AF37]/50" />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-[#D4AF37]/50" />
          </div>

          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/90 to-transparent" />
        </div>

        {/* Batcomputer Boot Title & Percentage */}
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <div className="space-y-1">
              <p className="font-ethnocentric text-xs md:text-sm text-zinc-100 tracking-wide">
                {currentPhase}
              </p>
              <p className="font-genesix text-xs text-zinc-400">
                Wayne Enterprises · Shresth Maheshwari
              </p>
            </div>

            <span className="font-ethnocentric text-sm md:text-base text-[#D4AF37] tabular-nums shrink-0">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>

          {/* Angular Batman-Styled Cinematic Loading Bar */}
          <div className="relative">
            {/* Outer beveled housing */}
            <div
              className="relative h-4 w-full bg-[#0A0D13] border border-white/15 overflow-hidden p-0.5"
              style={{
                clipPath:
                  "polygon(8px 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 8px 100%, 0 50%)",
              }}
            >
              {/* Inner progress fill */}
              <div
                className="h-full transition-none relative"
                style={{
                  width: `${progress}%`,
                  background:
                    "linear-gradient(90deg, #8B6E18 0%, #D4AF37 65%, #F2D778 100%)",
                  clipPath:
                    "polygon(6px 0, 100% 0, 100% 100%, 6px 100%, 0 50%)",
                }}
              />

              {/* Precision tactical segment dividers */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-10"
              >
                {Array.from({ length: 10 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="border-r border-[#050608]/65 last:border-r-0"
                  />
                ))}
              </div>
            </div>

            {/* Subtle wing accent rules flanking the bar */}
            <div className="mt-2 flex items-center justify-between text-[11px] font-genesix text-zinc-500">
              <span>Batcomputer Boot</span>
              <button
                type="button"
                onClick={handleSkip}
                className="text-zinc-400 hover:text-[#D4AF37] underline underline-offset-4 transition-colors"
              >
                Skip Intro
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
