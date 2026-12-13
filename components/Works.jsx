"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { GITHUB_WORKS_SNAPSHOT, WORK_CATEGORIES } from "@/utils/worksData";

function Works() {
  const [works, setWorks] = useState(GITHUB_WORKS_SNAPSHOT);
  const [activeCategory, setActiveCategory] = useState("all");
  const [originFilter, setOriginFilter] = useState("all"); // 'all' | 'original' | 'fork'
  const [syncing, setSyncing] = useState(false);
  const [sourceLabel, setSourceLabel] = useState("github.com/shresth2405");

  const syncFromGitHub = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/github");
      const data = await res.json();
      if (Array.isArray(data.works) && data.works.length > 0) {
        setWorks(data.works);
        setSourceLabel(
          data.source === "github-live"
            ? "Synced live from github.com/shresth2405"
            : "Verified GitHub archive · github.com/shresth2405"
        );
      }
    } catch {
      // Keep verified snapshot if network is unavailable
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncFromGitHub();
  }, [syncFromGitHub]);

  const filteredWorks = works.filter((repo) => {
    const matchesCategory =
      activeCategory === "all" || repo.category === activeCategory;
    const matchesOrigin =
      originFilter === "all" ||
      (originFilter === "original" && !repo.fork) ||
      (originFilter === "fork" && repo.fork);
    return matchesCategory && matchesOrigin;
  });

  const formatYear = (iso) => {
    if (!iso) return "";
    return iso.slice(0, 7);
  };

  return (
    <div className="space-y-5 font-genesix text-sm md:text-base">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
            GitHub Works · Traced Repositories
          </p>
          <p className="text-sm text-zinc-400">
            {sourceLabel} · {works.length} repositories organized by tech stack.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={syncFromGitHub}
            disabled={syncing}
            className="px-3.5 py-2 font-ethnocentric text-[10px] text-zinc-200 border border-white/15 hover:border-[#D4AF37] rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            {syncing ? "Syncing..." : "Sync GitHub"}
          </button>
          <Link
            href="https://github.com/shresth2405?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 font-ethnocentric text-[10px] text-[#050608] bg-[#D4AF37] hover:bg-[#e5c14d] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            GitHub Profile ↗
          </Link>
        </div>
      </div>

      {syncing && (
        <div
          aria-label="Syncing GitHub repositories"
          className="relative h-2 w-full bg-[#0A0D13] border border-white/15 overflow-hidden"
          style={{
            clipPath:
              "polygon(6px 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 6px 100%, 0 50%)",
          }}
        >
          <div className="h-full w-2/3 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-pulse" />
        </div>
      )}

      {/* Tech Stack Filter Bar + Source Origin Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter GitHub works by tech stack"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0D1118] border border-white/[0.08] rounded-lg"
        >
          {WORK_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? works.length
                : works.filter((w) => w.category === cat.id).length;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-md font-ethnocentric text-[10px] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? "bg-[#D4AF37] text-[#050608]"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? "text-[#050608]/80" : "text-zinc-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#0D1118] border border-white/[0.08] rounded-lg">
          {[
            { id: "all", label: "All Repos" },
            { id: "original", label: "Original" },
            { id: "fork", label: "Forks" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setOriginFilter(opt.id)}
              className={`px-2.5 py-1 rounded text-xs transition-colors whitespace-nowrap shrink-0 ${
                originFilter === opt.id
                  ? "bg-white/10 text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Traced GitHub Works Grid */}
      <div className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-lg bg-[#090B10]">
        {filteredWorks.length === 0 ? (
          <div className="p-6 text-sm text-zinc-400">
            No matching GitHub repositories found for this filter.
          </div>
        ) : (
          filteredWorks.map((repo, idx) => (
            <div key={repo.name} className="p-4 md:p-5 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-ethnocentric text-xs text-[#D4AF37] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ethnocentric text-sm md:text-base text-zinc-100 hover:text-[#D4AF37] transition-colors"
                  >
                    {repo.name}
                  </Link>
                </div>

                {/* Unboxed clean metadata */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  <span>{repo.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{repo.language || "Code"}</span>
                  {repo.fork && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Fork</span>
                    </>
                  )}
                  {repo.updatedAt && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatYear(repo.updatedAt)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed pl-0 md:pl-8">
                {repo.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-1 pl-0 md:pl-8 text-xs">
                <Link
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  Repository ↗
                </Link>
                {repo.homepage && (
                  <Link
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-300 hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Live Deployment ↗
                  </Link>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Works;
