"use client";

import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import { READING_ITEMS } from "@/content/reading";
import { FiExternalLink } from "react-icons/fi";

/**
 * Full-page snap section for READING.md:
 * - Top-left framed heading
 * - Direct scrollable list of reading item cards covering the page (no enclosing outer box)
 * - Each item has a title and a link button at the right end
 */
const ReadingSection = () => {
  return (
    <section className="relative flex h-dvh snap-start flex-col items-start justify-start px-6 pb-6 pt-16 sm:px-16 sm:pb-12 lg:px-40">
      <p className="mb-3 text-xs text-neutral-500 select-none">READING.md</p>

      {/* Header with SelectionFrame border */}
      <div className="mb-6">
        <SelectionFrame rotate={-1} color="orange">
          <h2 className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-6xl">
            READING.md
          </h2>
        </SelectionFrame>
      </div>

      {/* Directly scrollable list covering the page */}
      <div className="flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-1 pr-3 pb-3">
        {READING_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-4 border-2 border-black bg-white p-3.5 shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:px-5 sm:py-3.5"
          >
            {/* Title + Type Badge + Author */}
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-3">
              <span
                className={`shrink-0 border border-black px-2 py-0.5 font-mono text-[10px] font-bold ${
                  item.type === "Paper"
                    ? "bg-[color-mix(in_srgb,var(--accent-blue)_20%,white)] text-black"
                    : item.type === "Book"
                    ? "bg-[color-mix(in_srgb,var(--accent-orange)_20%,white)] text-black"
                    : "bg-[color-mix(in_srgb,var(--accent-purple)_20%,white)] text-black"
                }`}
              >
                {item.type}
              </span>

              <span className="truncate font-mono text-xs font-bold text-black sm:text-sm md:text-base">
                {item.title}
              </span>

              {item.author && (
                <span className="hidden font-sans text-xs text-neutral-500 md:inline-block">
                  — {item.author}
                </span>
              )}
            </div>

            {/* Link button at the right end */}
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="flex shrink-0 cursor-pointer items-center gap-1.5 border-2 border-black bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:bg-[color-mix(in_srgb,var(--accent-yellow)_30%,white)] active:translate-x-0.5 active:translate-y-0.5 select-none"
            >
              <FiExternalLink size={13} />
              <span>Link</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReadingSection;
