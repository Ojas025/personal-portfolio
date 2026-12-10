import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import { ACHIEVEMENTS } from "@/content/achievements";

const AchievementsSection = () => {
  return (
    <section className="relative flex h-dvh min-h-0 snap-start flex-col items-center overflow-hidden px-4 pb-5 pt-14 sm:px-12 sm:pb-8 sm:pt-16 lg:px-40">
      <div className="mb-7 sm:mb-10">
        <SelectionFrame rotate={-1} color="yellow">
          <h2 className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-4xl lg:text-5xl">
            ACHIEVEMENTS.md
          </h2>
        </SelectionFrame>
      </div>

      <div className="grid min-h-0 w-full max-w-6xl flex-1 grid-cols-2 gap-3 pb-2 sm:gap-6">
        {ACHIEVEMENTS.map((achievement, index) => (
          <article
            key={achievement.id}
            className={`flex min-h-0 flex-col border-2 border-black p-3 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:rotate-0 hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] sm:p-5 ${[
              "-rotate-1 bg-[color-mix(in_srgb,var(--accent-yellow)_32%,white)]",
              "rotate-1 bg-[color-mix(in_srgb,var(--accent-purple)_20%,white)]",
              "rotate-[0.6deg] bg-[color-mix(in_srgb,var(--accent-green)_20%,white)]",
              "-rotate-[0.6deg] bg-[color-mix(in_srgb,var(--accent-orange)_20%,white)]",
            ][index]}`}
          >
            <p className="font-mono text-[10px] text-black/70 sm:text-xs">
              {String(index + 1).padStart(2, "0")} <span aria-hidden="true">{"//"}</span> {achievement.category}
            </p>
            <h3 className="mt-3 max-w-[18ch] font-display text-base leading-[0.98] text-black sm:mt-5 sm:text-2xl lg:text-3xl">
              {achievement.title}
            </h3>
            <div className="mt-auto pt-4 sm:pt-7">
              <p className="font-display text-2xl leading-none text-black sm:text-4xl lg:text-5xl">{achievement.metric}</p>
              <p className="mt-1 font-sans text-[10px] leading-tight text-neutral-800 sm:text-xs">{achievement.metricLabel}</p>
            </div>
            <p className="mt-3 max-w-[48ch] font-sans text-[11px] leading-snug text-neutral-800 sm:mt-4 sm:text-sm sm:leading-relaxed">
              {achievement.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
