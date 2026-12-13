"use client";
import React from "react";
import { useTerminal } from "@/context/TerminalContext";

function Help() {
  const { executeCommand } = useTerminal();

  const commands = [
    { command: "identity", description: "Reveal operative dossier and technical background" },
    { command: "projects", description: "Display the 3 featured flagship projects" },
    { command: "works", description: "Trace all GitHub repositories by tech stack" },
    { command: "blogs", description: "Read field notes and open-source dispatches" },
    { command: "resume", description: "Access curriculum vitae and credentials" },
    { command: "contact", description: "Transmit a direct message" },
    { command: "clear", description: "Purge active terminal output buffer" },
    { command: "help", description: "Display this command reference" },
  ];

  return (
    <div className="space-y-3 font-genesix text-sm md:text-base">
      <p className="text-zinc-400">
        Select a command below or type it directly into the prompt:
      </p>
      <div className="divide-y divide-white/[0.06] border border-white/[0.08] rounded-lg bg-[#090B10]">
        {commands.map((cmd) => (
          <button
            key={cmd.command}
            type="button"
            onClick={() => executeCommand(cmd.command)}
            className="w-full flex items-baseline justify-between gap-4 px-4 py-2.5 text-left hover:bg-white/[0.04] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
          >
            <span className="font-ethnocentric text-xs text-[#D4AF37] whitespace-nowrap shrink-0">
              {cmd.command}
            </span>
            <span className="text-zinc-300 text-sm flex-1">{cmd.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Help;
