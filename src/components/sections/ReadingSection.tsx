"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiExternalLink } from "react-icons/fi";
import { READING_ITEMS } from "@/content/reading";
import SelectionFrame from "../design/SelectionFrame";

const PAGE_SIZE = 7;
const PAGE_COUNT = Math.ceil(READING_ITEMS.length / PAGE_SIZE);

const ReadingSection = () => {
  const [page, setPage] = useState(1);
  const visibleItems = READING_ITEMS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="relative flex h-dvh snap-start flex-col items-center px-6 pb-6 pt-16 sm:px-16 sm:pb-12 lg:px-40">
      <div className="mb-8 sm:mb-10">
        <SelectionFrame rotate={-1} color="orange">
          <h2 className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-4xl lg:text-5xl">
            READING.md
          </h2>
        </SelectionFrame>
      </div>

      <div className="mt-3 flex min-h-0 w-full max-w-5xl flex-1 flex-col sm:mt-5">
        <ol className="min-h-0 divide-y divide-neutral-300 overflow-y-auto overscroll-contain border-y border-neutral-400">
          {visibleItems.map((item) => (
            <li key={item.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-3 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-5 sm:py-4">
              <span className="pt-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-neutral-600 sm:text-xs">
                {item.type}
              </span>
              <div className="min-w-0">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex max-w-full items-start gap-1.5 font-sans text-sm font-bold leading-snug text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-base"
                >
                  <span>{item.title}</span>
                  <FiExternalLink aria-hidden="true" className="mt-0.5 shrink-0 text-neutral-500 group-hover:text-black" size={13} />
                </a>
                {item.author && <p className="mt-0.5 font-sans text-xs leading-snug text-neutral-600 sm:text-sm">{item.author}</p>}
              </div>
            </li>
          ))}
        </ol>

        <nav aria-label="Reading pages" className="flex shrink-0 items-center justify-between gap-3 pt-4 font-mono text-xs sm:pt-5">
          <button
            type="button"
            onClick={() => setPage((current) => current - 1)}
            disabled={page === 1}
            className="inline-flex min-h-10 items-center gap-2 px-1 font-bold text-black hover:underline disabled:cursor-not-allowed disabled:text-neutral-500 disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <FiArrowLeft aria-hidden="true" /> Previous
          </button>
          <span aria-live="polite" className="text-neutral-700">{page} / {PAGE_COUNT}</span>
          <button
            type="button"
            onClick={() => setPage((current) => current + 1)}
            disabled={page === PAGE_COUNT}
            className="inline-flex min-h-10 items-center gap-2 px-1 font-bold text-black hover:underline disabled:cursor-not-allowed disabled:text-neutral-500 disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            Next <FiArrowRight aria-hidden="true" />
          </button>
        </nav>
      </div>
    </section>
  );
};

export default ReadingSection;
