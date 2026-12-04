"use client";

import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";
import SelectionFrame from "../design/SelectionFrame";
import Emph from "../design/Emph";
import { EXPERIENCE } from "@/content/experience";

const KEYWORDS = ["YOLO26n-OBB", "FP16", "BoT-SORT", "CNN", "OCR", "DVC", "MLflow", "S3", "GPU", "NNAPI"];
const IMPACT_METRICS = [
  { value: "66%", label: "latency reduction" },
  { value: "37,860+", label: "production scans" },
  { value: "22", label: "brands" },
];
const HIGHLIGHT_TITLES = [
  "Orientation-independent scale reading",
  "On-device inference optimization",
  "Production ML deployment",
  "Garment intelligence pipeline",
];

const ExperienceSection = () => {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeExperience, setActiveExperience] = useState(0);

  return (
    <section className="relative flex h-dvh snap-start flex-col items-center px-6 pb-6 pt-16 sm:px-16 sm:pb-10 lg:px-40" aria-labelledby="experience-heading">
      <div className="mb-6 sm:mb-8">
        <SelectionFrame rotate={-1} color="green">
          <h2 id="experience-heading" className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-4xl lg:text-5xl">EXPERIENCE.md</h2>
        </SelectionFrame>
      </div>

      <div className="mt-2 flex min-h-0 w-full max-w-5xl flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain sm:mt-4">
        {EXPERIENCE.map((exp, experienceIndex) => (
          <article key={exp.id} className={`grid min-h-full shrink-0 grid-cols-1 sm:grid-cols-[minmax(10rem,16rem)_minmax(0,1fr)] ${experienceIndex !== activeExperience ? "hidden" : ""}`}>
            <aside className="relative hidden py-3 pr-5 sm:block">
              <span aria-hidden="true" className="absolute left-3 top-0 bottom-0 w-px bg-neutral-400" />
              <button type="button" onClick={() => setActiveExperience(experienceIndex)} aria-current="true" aria-label={`Show ${exp.title} at ${exp.company}`} className="sticky top-3 ml-6 block w-[calc(100%-1.5rem)] bg-[color-mix(in_srgb,var(--accent-green)_16%,white)] p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">
                <span aria-hidden="true" className="absolute -left-[1.35rem] top-6 h-4 w-4 border-2 border-black bg-[color-mix(in_srgb,var(--accent-green)_55%,white)]" />
                <span className="block font-mono text-xs text-neutral-700">{exp.period}</span>
                <span className="mt-2 block font-mono text-sm font-bold leading-tight text-black">{exp.title}</span>
                <span className="mt-2 block font-mono text-xs text-neutral-700">{exp.company}</span>
              </button>
            </aside>
            <div className="min-w-0 overflow-x-hidden py-3 sm:pl-6 sm:py-4">
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-center sm:gap-6">
              <div className="min-w-0">
                  <h3 className="mt-1 font-sans text-lg font-bold leading-tight text-black sm:text-xl">{exp.title}</h3>
                  <p className="mt-1 text-sm text-neutral-700"><span className="font-semibold">{exp.company}</span>{exp.location && <span> — {exp.location}</span>}</p>
              </div>
              <p className="font-mono text-xs text-neutral-600 sm:text-right">{exp.period}</p>
            </div>

            <dl className="mt-4 grid grid-cols-3 border-y border-neutral-300 py-2.5">
              {IMPACT_METRICS.map((metric) => <div key={metric.label} className="px-2 first:pl-0 sm:px-5"><dt className="font-display text-xl leading-none sm:text-2xl">{metric.value}</dt><dd className="mt-1 font-mono text-[10px] leading-tight text-neutral-700 sm:text-xs">{metric.label}</dd></div>)}
            </dl>

            <div className="mt-4">
              <p className="border-b border-neutral-300 pb-2 font-mono text-xs font-bold uppercase tracking-wide text-black">Work /</p>
              <ol>
                {exp.highlights.map((highlight, index) => {
                  const isOpen = expanded === `${exp.id}-${index}`;
                  const title = HIGHLIGHT_TITLES[index] ?? highlight;
                  return <li key={`${exp.id}-${index}`} className="border-b border-neutral-300">
                    <button type="button" aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? null : `${exp.id}-${index}`)} className="flex min-h-12 w-full items-center gap-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black sm:min-h-[3.75rem] sm:gap-5">
                      <span className="w-8 shrink-0 font-mono text-xs text-neutral-600">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1 font-display text-base leading-tight text-black sm:text-lg">{title}</span>
                      <FiChevronRight aria-hidden="true" className={`shrink-0 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                    </button>
                    {isOpen && <div className="pb-3 pl-11 pr-2 text-sm leading-relaxed text-neutral-700 sm:pl-[3.25rem]"><p><Emph text={highlight} terms={KEYWORDS} /></p><ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-600">{exp.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul></div>}
                  </li>;
                })}
              </ol>
            </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
