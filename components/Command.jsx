"use client";
import React, { useRef, useEffect, useState } from "react";
import { useTerminal } from "@/context/TerminalContext";

const QUICK_COMMANDS = ["help", "identity", "projects", "works", "blogs", "resume", "contact"];

function Command({
  inputRef: externalInputRef,
  isMinimized = false,
  onSetMinimized,
  audioPlaying,
  onToggleAudio,
}) {
  const scrollContainerRef = useRef(null);
  const internalInputRef = useRef(null);
  const inputRef = externalInputRef || internalInputRef;
  const [isMaximized, setIsMaximized] = useState(false);

  const { input, setInput, executeCommand, history, clearHistory } = useTerminal();

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [history]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    }
  };

  const handleQuickCommand = (cmd) => {
    if (isMinimized) {
      onSetMinimized?.(false);
    }
    executeCommand(cmd);
    if (cmd.trim().toLowerCase() !== "contact") {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleScreenClick = (e) => {
    if (e.target.closest("input, textarea, select, button, a, label, form")) {
      return;
    }
    if (typeof window !== "undefined" && window.getSelection()?.toString()) {
      return;
    }
    inputRef.current?.focus();
  };

  return (
    <section
      id="terminal-console"
      aria-label="Bat Terminal Computer Window"
      className="max-w-[1200px] mx-auto px-6 pb-20 pt-10"
    >
      <div className="border border-white/15 rounded-xl bg-[#080A0F] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        {/* Computer Window Title Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-b border-white/10 bg-[#0F131B]">
          <div className="flex items-center gap-4">
            {/* Window Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  clearHistory();
                  onSetMinimized?.(true);
                }}
                aria-label="Close terminal window"
                title="Close and clear"
                className="w-3 h-3 rounded-full bg-[#e05252]/80 hover:bg-[#e05252] transition-colors"
              />
              <button
                type="button"
                onClick={() => onSetMinimized?.(!isMinimized)}
                aria-label={isMinimized ? "Restore terminal window" : "Minimize terminal window"}
                title={isMinimized ? "Restore" : "Minimize"}
                className="w-3 h-3 rounded-full bg-[#d4af37]/80 hover:bg-[#d4af37] transition-colors"
              />
              <button
                type="button"
                onClick={() => {
                  if (isMinimized) onSetMinimized?.(false);
                  setIsMaximized((prev) => !prev);
                }}
                aria-label={isMaximized ? "Restore window size" : "Expand window size"}
                title={isMaximized ? "Restore size" : "Expand"}
                className="w-3 h-3 rounded-full bg-zinc-500/80 hover:bg-zinc-400 transition-colors"
              />
            </div>

            <span className="font-ethnocentric text-[11px] md:text-xs text-zinc-200 whitespace-nowrap shrink-0">
              Bat Terminal
            </span>
            <span className="hidden sm:inline font-mono text-xs text-zinc-500 whitespace-nowrap shrink-0">
              shresth@batcomputer — zsh
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleAudio}
              className="px-3 py-1.5 text-xs font-genesix text-zinc-300 hover:text-zinc-100 border border-white/10 hover:border-white/25 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {audioPlaying ? "Mute Audio" : "Play Audio"}
            </button>
            <button
              type="button"
              onClick={clearHistory}
              disabled={history.length === 0}
              className="px-3 py-1.5 text-xs font-genesix text-zinc-300 hover:text-zinc-100 disabled:opacity-40 border border-white/10 hover:border-white/25 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Clear
            </button>
          </div>
        </div>

        {isMinimized ? (
          <div className="px-5 py-6 flex flex-wrap items-center justify-between gap-4 bg-[#07090D]">
            <p className="font-genesix text-sm text-zinc-400">
              Bat Terminal window minimized.
            </p>
            <button
              type="button"
              onClick={() => {
                onSetMinimized?.(false);
                setTimeout(() => inputRef.current?.focus(), 50);
              }}
              className="px-4 py-2 font-ethnocentric text-[11px] text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Open Bat Terminal
            </button>
          </div>
        ) : (
          <>
            {/* Quick Command Bar */}
            <div className="flex flex-wrap items-center gap-2 px-5 py-3 border-b border-white/[0.06] bg-[#0B0E14]">
              <span className="text-xs font-genesix text-zinc-500 mr-1">Commands:</span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => handleQuickCommand(cmd)}
                  className="px-2.5 py-1 font-ethnocentric text-[10px] text-zinc-300 hover:text-[#050608] hover:bg-[#D4AF37] bg-white/[0.05] rounded transition-colors whitespace-nowrap shrink-0"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Window Screen */}
            <div
              ref={scrollContainerRef}
              onClick={handleScreenClick}
              className={`${
                isMaximized ? "min-h-[560px] max-h-[780px]" : "min-h-[360px] max-h-[600px]"
              } overflow-y-auto p-5 md:p-6 space-y-6 bg-[#07090D] transition-all duration-200`}
            >
              {history.length === 0 && (
                <div className="text-zinc-400 font-genesix text-sm leading-relaxed">
                  Batcomputer terminal ready. Type{" "}
                  <span className="font-ethnocentric text-xs text-[#D4AF37]">help</span>{" "}
                  below or click any command above to inspect operative archives.
                </div>
              )}

              {history.map((entry, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
                    <span className="font-ethnocentric text-[#D4AF37] shrink-0">
                      [batman@portfolio]$
                    </span>
                    <span className="font-ethnocentric text-zinc-200">{entry.command}</span>
                  </div>
                  <div className="pl-0 md:pl-4">{entry.output}</div>
                </div>
              ))}

              {/* Active Prompt */}
              <div className="flex items-center gap-2 pt-1">
                <label
                  htmlFor="batcomputer-prompt"
                  className="font-ethnocentric text-xs md:text-sm text-[#D4AF37] shrink-0 cursor-text"
                >
                  [batman@portfolio]$
                </label>
                <input
                  id="batcomputer-prompt"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (help, identity, projects)..."
                  autoComplete="off"
                  spellCheck="false"
                  className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none font-ethnocentric text-xs md:text-sm"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Command;