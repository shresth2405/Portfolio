"use client";
import React from "react";
import Link from "next/link";
import { blogs } from "@/utils/blogData";

function Blog() {
  return (
    <div className="space-y-4 font-genesix text-sm md:text-base">
      <div className="space-y-1">
        <p className="text-xs font-ethnocentric tracking-wide text-[#D4AF37]">
          Field Dispatches · Open Source Notes
        </p>
        <p className="text-sm text-zinc-400">
          Engineering write-ups and open-source postmortems.
        </p>
      </div>

      <div className="divide-y divide-white/[0.08] border border-white/[0.08] rounded-lg bg-[#090B10]">
        {blogs.map((blog, index) => (
          <Link
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 hover:bg-white/[0.03] transition-colors group"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-ethnocentric text-xs text-zinc-500 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-zinc-100 group-hover:text-[#D4AF37] transition-colors">
                  {blog.title}
                </span>
              </div>
              <span className="text-xs text-zinc-500 shrink-0">Read ↗</span>
            </div>
            <div className="mt-1.5 pl-8 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>{blog.date}</span>
              {blog.tags.map((tag) => (
                <React.Fragment key={tag}>
                  <span aria-hidden="true">·</span>
                  <span>{tag}</span>
                </React.Fragment>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Blog;
