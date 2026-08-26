import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import { ACHIEVEMENTS } from "@/content/achievements";

/**
 * Full-page snap section for ACHIEVEMENTS.md:
 * - Cards for each achievement with title and description
 */
const AchievementsSection = () => {
  return (
    <section className="relative flex h-dvh snap-start flex-col items-start justify-start px-6 pb-6 pt-16 sm:px-16 sm:pb-12 lg:px-40">
      <p className="mb-3 text-xs text-neutral-500 select-none">ACHIEVEMENTS.md</p>

      <div className="mb-6">
        <SelectionFrame rotate={-1} color="yellow">
          <h2 className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-6xl">
            ACHIEVEMENTS.md
          </h2>
        </SelectionFrame>
      </div>

      <div className="grid min-h-0 w-full max-w-6xl flex-1 grid-cols-1 gap-4 pb-3 sm:grid-cols-2 sm:gap-6">
        {ACHIEVEMENTS.map((achievement, index) => (
          <div
            key={achievement.id}
            className={`flex min-h-0 flex-col justify-between border-2 border-black p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:rotate-0 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] ${[
              "-rotate-1 bg-[color-mix(in_srgb,var(--accent-yellow)_32%,white)]",
              "rotate-1 bg-[color-mix(in_srgb,var(--accent-purple)_20%,white)]",
              "rotate-[0.6deg] bg-[color-mix(in_srgb,var(--accent-green)_20%,white)]",
              "-rotate-[0.6deg] bg-[color-mix(in_srgb,var(--accent-orange)_20%,white)]",
            ][index]}`}
          >
            <span className="font-mono text-xs font-bold text-black/60">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="my-auto font-display text-2xl leading-[0.95] text-black sm:text-3xl lg:text-4xl">
              {achievement.title}
            </h3>
            <p className="max-w-[48ch] font-sans text-sm leading-relaxed text-neutral-700">
              {achievement.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
