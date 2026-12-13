"use client";
import React from "react";

const About = () => {
  const profileRows = [
    { label: "Name", value: "Shresth Maheshwari" },
    { label: "Alias", value: "The Debugger" },
    { label: "Role", value: "Engineer by day, Full-Stack Architect by night" },
    { label: "Location", value: "NIT Hamirpur" },
    { label: "Division", value: "Electronics & Communication — Dual Degree (B.Tech + M.Tech)" },
  ];

  const capabilities = [
    "Constructs full-stack web applications engineered for Gotham-scale resilience.",
    "Crafts precision terminal-driven interfaces and cinematic user experiences.",
    "Builds decentralized smart-contract systems across Polygon and EVM networks.",
  ];

  const stack = [
    "Git · Version Control",
    "React & Next.js · Application Architecture",
    "Solidity · Smart Contracts",
    "Tailwind CSS & GSAP · Motion & Interface Systems",
  ];

  return (
    <div className="space-y-6 font-genesix text-sm md:text-base text-zinc-300">
      <div className="space-y-1">
        <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
          Operative Dossier
        </p>
        <h3 className="font-ethnocentric text-lg md:text-2xl tracking-tight text-zinc-100">
          Shresth Maheshwari
        </h3>
        <p className="text-xs text-zinc-400">
          High-Potential Operative · Developer Clearance · Active
        </p>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-b border-white/[0.08] py-4">
        {profileRows.map((item) => (
          <div key={item.label} className="space-y-0.5">
            <dt className="text-xs text-zinc-500 font-ethnocentric">{item.label}</dt>
            <dd className="text-sm text-zinc-200">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <h4 className="text-xs font-ethnocentric tracking-wide text-zinc-400">
            Field Capabilities
          </h4>
          <ul className="space-y-2 text-sm text-zinc-300">
            {capabilities.map((cap, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="font-ethnocentric text-xs text-[#D4AF37] tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-ethnocentric tracking-wide text-zinc-400">
            Primary Arsenal
          </h4>
          <ul className="space-y-2 text-sm text-zinc-300">
            {stack.map((tool, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="font-mono text-zinc-500">—</span>
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
