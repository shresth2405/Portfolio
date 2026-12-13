"use client";
import { createContext, useContext, useState, useCallback } from "react";
import Project from "@/components/Project";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Help from "@/components/Help";
import Clear from "@/components/Clear";
import Contact from "@/components/Contact";
import Blog from "@/components/Blog";
import Works from "@/components/Works";

const TerminalContext = createContext();

export const TerminalProvider = ({ children }) => {
  const [input, setInput] = useState("");
  const [activePage, setActivePage] = useState("");
  const [history, setHistory] = useState([]);
  const [sending, setSending] = useState(false);

  const executeCommand = useCallback((rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    let output;

    if (command === "identity" || command === "about") {
      setActivePage("identity");
      output = <About />;
    } else if (command === "projects") {
      setActivePage("projects");
      output = <Project />;
    } else if (command === "works") {
      setActivePage("works");
      output = <Works />;
    } else if (command === "resume") {
      setActivePage("resume");
      output = <Resume />;
    } else if (command === "help") {
      setActivePage("help");
      output = <Help />;
    } else if (command === "clear") {
      setActivePage("clear");
      output = <Clear />;
      setHistory([]);
      return;
    } else if (command === "contact") {
      setActivePage("contact");
      output = <Contact />;
    } else if (command === "blogs") {
      setActivePage("blogs");
      output = <Blog />;
    } else {
      setActivePage("");
      output = (
        <p className="text-red-400 font-genesix text-sm">
          Unknown command: <span className="font-ethnocentric text-xs text-zinc-200">{command}</span>. Type{" "}
          <span className="font-ethnocentric text-xs text-[#D4AF37]">help</span> to list available archives.
        </p>
      );
    }

    setHistory((prev) => [...prev, { command, output }]);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setActivePage("");
  }, []);

  return (
    <TerminalContext.Provider
      value={{
        input,
        setInput,
        sending,
        setSending,
        history,
        setHistory,
        activePage,
        executeCommand,
        clearHistory,
      }}
    >
      {children}
    </TerminalContext.Provider>
  );
};

export const useTerminal = () => useContext(TerminalContext);
