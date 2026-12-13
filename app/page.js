"use client";
import { useState, useCallback, useRef } from "react";
import Loader from "@/components/Loader";
import BatcomputerHero from "@/components/BatcomputerHero";
import Command from "@/components/Command";
import BackgroundAudio from "@/components/Audio";
import { useTerminal } from "@/context/TerminalContext";

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [terminalMinimized, setTerminalMinimized] = useState(false);
  const terminalInputRef = useRef(null);
  const { executeCommand } = useTerminal();

  const handleOpenTerminal = useCallback(() => {
    setTerminalMinimized(false);
    setAudioPlaying(true);
    setTimeout(() => {
      const consoleEl = document.getElementById("terminal-console");
      consoleEl?.scrollIntoView({ behavior: "smooth", block: "start" });
      terminalInputRef.current?.focus({ preventScroll: true });
    }, 60);
  }, []);

  const handleNavigateCommand = useCallback(
    (cmd) => {
      setTerminalMinimized(false);
      executeCommand(cmd);
      setTimeout(() => {
        const consoleEl = document.getElementById("terminal-console");
        consoleEl?.scrollIntoView({ behavior: "smooth", block: "start" });
        if (cmd.trim().toLowerCase() !== "contact") {
          terminalInputRef.current?.focus({ preventScroll: true });
        }
      }, 60);
    },
    [executeCommand]
  );

  return (
    <main className="min-h-screen bg-[#050608] text-zinc-100">
      {booting && <Loader onComplete={() => setBooting(false)} />}
      <BackgroundAudio playing={audioPlaying} />
      <BatcomputerHero
        onOpenTerminal={handleOpenTerminal}
        onNavigateCommand={handleNavigateCommand}
      />
      <Command
        inputRef={terminalInputRef}
        isMinimized={terminalMinimized}
        onSetMinimized={setTerminalMinimized}
        audioPlaying={audioPlaying}
        onToggleAudio={() => setAudioPlaying((prev) => !prev)}
      />
    </main>
  );
}
