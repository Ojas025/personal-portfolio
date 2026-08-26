import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import Emph from "../design/Emph";

/** Named techniques worth pulling out of the prose. Numbers are handled automatically. */
const KEYWORDS = [
  "YOLO26n-OBB",
  "FP16",
  "BoT-SORT",
  "CNN",
  "OCR",
  "DVC",
  "MLflow",
  "S3",
  "GPU",
  "NNAPI",
];
import { EXPERIENCE } from "@/content/experience";

/**
 * Full-page snap section for EXPERIENCE.md:
 * - Work experience + personal projects from resume
 * - Each entry: title, company, period, highlights, tech tags
 */
const ExperienceSection = () => {
  return (
    <section className="relative flex h-dvh snap-start flex-col items-start justify-start px-6 pb-6 pt-16 sm:px-16 sm:pb-12 lg:px-40">
      <p className="mb-3 text-xs text-neutral-500 select-none">EXPERIENCE.md</p>

      <div className="mb-6">
        <SelectionFrame rotate={-1} color="green">
          <h2 className="px-3 py-1.5 font-display text-2xl leading-none select-none sm:px-4 sm:py-2 sm:text-5xl lg:text-6xl">
            EXPERIENCE.md
          </h2>
        </SelectionFrame>
      </div>

      <div className="flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-5 overflow-y-auto overscroll-contain p-1 pr-3 pb-3">
        {EXPERIENCE.map((exp) => (
          <div
            key={exp.id}
            className="border-2 border-black bg-white p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
          >
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-mono text-base font-bold text-black sm:text-lg">
                {exp.title}
              </h3>
              <span className="font-mono text-xs text-neutral-500">{exp.period}</span>
            </div>
            {exp.company && (
              <p className="mb-1 font-sans text-sm font-bold text-[var(--accent-blue)]">
                {exp.company}
                {exp.location && (
                  <span className="ml-2 font-normal text-neutral-500">
                    — {exp.location}
                  </span>
                )}
              </p>
            )}
            <p className="mb-3 font-sans text-sm text-neutral-600">
              <Emph text={exp.description} terms={KEYWORDS} />
            </p>
            <ul className="mb-3 list-disc space-y-1 pl-5 font-sans text-sm text-neutral-700">
              {exp.highlights.map((h, i) => (
                <li key={i}>
                  <Emph text={h} terms={KEYWORDS} />
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="border border-black bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-bold"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
