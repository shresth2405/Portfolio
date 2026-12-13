"use client";
import React, { useState } from "react";
import Link from "next/link";

const PROJECTS = [
  {
    key: "civicLedger",
    index: "01",
    title: "CivicLedger",
    meta: "Full-Stack Web3 · Polygon · Next.js",
    summary:
      "Full-stack government tender tracking system designed to improve civic transparency and accountability.",
    details:
      "Empowers citizens to view, track, and verify tender lifecycles in real time. Integrates Polygon smart contracts for immutable audit integrity with a responsive React, Tailwind CSS, and Framer Motion interface.",
    stack: "JavaScript · React · Next.js · Solidity · Tailwind CSS · Framer Motion · Polygon RPC",
    github: "https://github.com/shresth2405/contracker1/tree/main",
    demo: "https://contracker-six.vercel.app/",
  },
  {
    key: "teamVibhav",
    index: "02",
    title: "Team Vibhav Official Site",
    meta: "Frontend Architecture · React · Nimbus 2K25",
    summary:
      "Official web platform for Team Vibhav built during Nimbus 2k25 with responsive navigation and modular components.",
    details:
      "Showcases flagship technical projects, events, and team announcements with fluid Framer Motion transitions and an editorial grid engineered for desktop and mobile viewports.",
    stack: "HTML · CSS · JavaScript · React.js · Tailwind CSS · Framer Motion",
    github: "https://github.com/shresth2405/Vibhav_2k25/tree/main",
    demo: "https://vibhav-2k25-theta.vercel.app/",
  },
  {
    key: "youtube",
    index: "03",
    title: "Youtube",
    meta: "REST API · Node.js · MongoDB",
    summary:
      "Scalable YouTube-like backend system supporting video uploads, playback, authentication, comments, and subscriptions.",
    details:
      "Designed secure and scalable REST APIs with Node.js, Express, and MongoDB. Integrated JWT for user authentication and optimized data handling for concurrent traffic.",
    stack: "Node.js · Express.js · MongoDB · JWT · Multer · Cloudinary",
    github: "https://github.com/shresth2405/Backend-Project",
    demo: null,
  },
];

function Project() {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4 font-genesix text-sm md:text-base">
      <div className="space-y-1">
        <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
          Featured Projects · 03 Builds
        </p>
        <p className="text-sm text-zinc-400">
          Three flagship builds. Use the <span className="font-ethnocentric text-xs text-[#D4AF37]">works</span> command to trace all GitHub repositories by tech stack.
        </p>
      </div>

      <div className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-lg bg-[#090B10]">
        {PROJECTS.map((proj) => {
          const isOpen = !!expanded[proj.key];
          return (
            <div key={proj.key} className="p-5 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-ethnocentric text-xs text-[#D4AF37] tabular-nums">
                    {proj.index}
                  </span>
                  <h4 className="font-ethnocentric text-base md:text-lg text-zinc-100 tracking-tight">
                    {proj.title}
                  </h4>
                </div>
                <span className="text-xs text-zinc-500">{proj.meta}</span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {proj.summary}{" "}
                {isOpen && <span className="text-zinc-400">{proj.details}</span>}
              </p>

              {isOpen && (
                <p className="text-xs font-mono text-zinc-400 pt-1">
                  Stack: {proj.stack}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-6 pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => toggleExpand(proj.key)}
                  className="text-zinc-300 hover:text-[#D4AF37] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {isOpen ? "Show less" : "Read specifications"}
                </button>
                <Link
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Source Repository ↗
                </Link>
                {proj.demo && (
                  <Link
                    href={proj.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Live Deployment ↗
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Project;
