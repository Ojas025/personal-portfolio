import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import { SKILL_CATEGORIES } from "@/content/skills";
import { techIcon } from "@/lib/tech-icons";

const CATEGORY_MARKS = ["01", "02", "03", "04", "05"];

/** A capability index: dense proof of range, without a wall of generic cards. */
const SkillsSection = () => {
  return (
    <section className="skills-atlas relative flex h-dvh snap-start flex-col px-6 pb-6 pt-16 sm:px-16 sm:pb-12 lg:px-40" aria-labelledby="skills-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <SelectionFrame rotate={-1} color="purple">
          <h2 id="skills-heading" className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-6xl">SKILLS.md</h2>
        </SelectionFrame>
        <p className="hidden max-w-xs text-right font-mono text-xs leading-relaxed text-neutral-500 sm:block">
          CAPABILITY INDEX — TOOLS I USE TO BUILD, EVALUATE, AND SHIP AI SYSTEMS.
        </p>
      </div>

      <div className="min-h-0 w-full max-w-6xl flex-1 overflow-y-auto overscroll-contain pr-2">
        <div className="skills-atlas__header hidden grid-cols-[3rem_minmax(0,1fr)_auto] border-b-2 border-black pb-2 font-mono text-[10px] font-bold tracking-[0.16em] text-neutral-500 sm:grid">
          <span>REF</span><span>CAPABILITY</span><span>TOOLS</span>
        </div>

        <div className="divide-y-2 divide-black border-b-2 border-black">
          {SKILL_CATEGORIES.map((category, index) => (
            <article key={category.name} className="skills-atlas__row grid gap-3 py-4 sm:grid-cols-[3rem_minmax(10rem,0.68fr)_minmax(0,1.4fr)] sm:gap-5 sm:py-5">
              <p className="font-mono text-sm font-bold text-[var(--accent-purple)]">{CATEGORY_MARKS[index]}</p>
              <h3 className="font-display text-2xl leading-none text-black sm:text-3xl">{category.name}</h3>
              <ul className="flex flex-wrap content-start gap-x-4 gap-y-2.5">
                {category.skills.map((skill) => {
                  const Icon = techIcon(skill);
                  return (
                    <li key={skill} className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-neutral-700 transition-colors duration-150 hover:text-black">
                      <Icon aria-hidden="true" size={15} />
                      <span>{skill}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
