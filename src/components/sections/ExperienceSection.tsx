"use client";

import { useState } from "react";
import SelectionFrame from "../design/SelectionFrame";
import Emph from "../design/Emph";
import { EXPERIENCE } from "@/content/experience";

const KEYWORDS = ["YOLO26n-OBB", "FP16", "BoT-SORT", "CNN", "OCR", "DVC", "MLflow", "S3", "GPU", "NNAPI"];

const ExperienceSection = () => {
  const [activeExperience, setActiveExperience] = useState(0);

  return (
    <section className="relative flex h-dvh min-h-0 snap-start flex-col items-center overflow-hidden px-4 pb-4 pt-14 sm:px-12 sm:pb-6 sm:pt-14 lg:px-32" aria-labelledby="experience-heading">
      <div className="mb-4 sm:mb-5">
        <SelectionFrame rotate={-1} color="green">
          <h2 id="experience-heading" className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-4xl lg:text-5xl">EXPERIENCE.md</h2>
        </SelectionFrame>
      </div>

      <div className="mt-1 flex min-h-0 w-full max-w-6xl flex-1 flex-col overflow-hidden sm:mt-2">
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
            <div className="min-h-0 min-w-0 overflow-hidden py-1 sm:pl-5 sm:py-2">
            <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_12rem] sm:items-center sm:gap-5">
              <div className="min-w-0">
                  <h3 className="mt-1 font-sans text-lg font-bold leading-tight text-black sm:text-xl">{exp.title}</h3>
                  <p className="mt-1 text-sm text-neutral-700"><span className="font-semibold">{exp.company}</span>{exp.location && <span> — {exp.location}</span>}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-snug text-neutral-700"><Emph text={exp.description} terms={KEYWORDS} /></p>
              </div>
              <p className="font-mono text-xs text-neutral-600 sm:text-right">{exp.period}</p>
            </div>

            <dl className="mt-2 grid grid-cols-3 border-y border-neutral-300 py-1.5">
              {exp.metrics.map((metric) => <div key={metric.label} className="px-2 first:pl-0 sm:px-5"><dt className="font-display text-xl leading-none sm:text-2xl">{metric.value}</dt><dd className="mt-1 font-mono text-[10px] leading-tight text-neutral-700 sm:text-xs">{metric.label}</dd></div>)}
            </dl>

            <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-3">
              {exp.tracks.map((track, index) => <section key={track.title} className="border-2 border-neutral-300 bg-white/70 p-2.5 sm:p-3">
                <p className="font-mono text-[10px] text-neutral-500">{String(index + 1).padStart(2, "0")}</p>
                <h4 className="mt-1 font-display text-sm leading-tight text-black sm:text-base">{track.title}</h4>
                <p className="mt-1.5 text-xs leading-snug text-neutral-700"><Emph text={track.summary} terms={KEYWORDS} /></p>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-3.5 text-xs leading-snug text-neutral-600">
                  {track.details.map((detail) => <li key={detail}><Emph text={detail} terms={KEYWORDS} /></li>)}
                </ul>
                <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-0.5 border-t border-neutral-200 pt-1.5 font-mono text-[10px] text-neutral-600">
                  {track.tech.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
              </section>)}
            </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
