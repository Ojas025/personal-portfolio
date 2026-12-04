"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import calendar from "@/content/contribution-calendar.json";

type TimelineItem = { initials: string; label: string; kind: "project" | "experience"; id: string };
type Phase = { label: string; start: string; end?: string; items: TimelineItem[] };

const PHASES: Phase[] = [
  { label: "DEC ’25 – FEB ’26", start: "2025-12-01", end: "2026-03-01", items: [
    { initials: "AG", label: "almostGPT", kind: "project", id: "almostgpt" },
    { initials: "NST", label: "Neural Style Transfer", kind: "project", id: "neural-style-transfer" },
  ] },
  { label: "MAR – JUL ’26", start: "2026-03-01", end: "2026-08-01", items: [
    { initials: "NS", label: "NoScrubs Internship", kind: "experience", id: "noscrubs" },
  ] },
  { label: "AUG ’26 – PRESENT", start: "2026-08-01", items: [
    { initials: "LI", label: "Luna Iris", kind: "project", id: "luna-iris" },
    { initials: "VA", label: "vouch.ai", kind: "project", id: "vouch-ai" },
    { initials: "FO", label: "flyt-ops", kind: "project", id: "flyt-ops" },
  ] },
];

const FIRST = Date.parse(`${calendar.firstSunday}T00:00:00Z`);
const WEEKS = Math.ceil(calendar.scores.length / 7);
const WIDTH = 27 + WEEKS * 12;
const xFor = (date: string) => 27 + Math.floor((Date.parse(`${date}T00:00:00Z`) - FIRST) / 604800000) * 12;

function IconGroup({ phase, index, active, onSelect }: { phase: Phase; index: number; active: boolean; onSelect: (index: number) => void }) {
  return (
    <button type="button" className="timeline-icon-group" aria-label={`Show work from ${phase.label}`} aria-expanded={active} onMouseEnter={() => onSelect(index)} onFocus={() => onSelect(index)} onClick={() => onSelect(index)}>
      {phase.items.map((item) => <span className="timeline-icon" key={item.id} aria-hidden="true">{item.initials}</span>)}
    </button>
  );
}

export default function ContributionTimeline({ onOpenItem }: { onOpenItem: (kind: TimelineItem["kind"], id: string) => void }) {
  const [color, setColor] = useState<"purple" | "green">("green");
  const [activePhase, setActivePhase] = useState<number | null>(null);
  const selected = activePhase === null ? null : PHASES[activePhase];

  useEffect(() => {
    if (activePhase === null) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setActivePhase(null); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activePhase]);

  return (
    <div className="github-chart-panel">
      <div className="github-chart-theme" role="group" aria-label="Contribution chart color">
        <span>GITHUB CONTRIBUTIONS</span>
        {(["purple", "green"] as const).map((choice) => <button key={choice} type="button" data-color={choice} aria-label={`${choice} contribution chart`} aria-pressed={color === choice} onClick={() => setColor(choice)} />)}
      </div>

      <div className="timeline-scroll" aria-label="Contribution calendar from December 2025 to present">
        <div className="timeline-canvas" style={{ width: WIDTH }}>
          <a href="https://github.com/Ojas025" target="_blank" rel="noopener noreferrer" className="github-chart">
            <Image src={color === "purple" ? "/github-contributions.svg" : "/github-contributions-green.svg"} alt={`Ojas Deshpande’s GitHub contribution calendar in ${color}`} width={WIDTH} height={104} loading="lazy" unoptimized />
          </a>
          <div className="timeline-brackets">
            {PHASES.map((phase, index) => {
              const left = xFor(phase.start);
              const right = phase.end ? xFor(phase.end) : WIDTH;
              return <div className="timeline-phase" key={phase.label} style={{ left, width: right - left }}>
                <span className="timeline-bracket" aria-hidden="true" />
                <span className="timeline-phase-label">{phase.label}</span>
                <IconGroup phase={phase} index={index} active={activePhase === index} onSelect={setActivePhase} />
              </div>;
            })}
          </div>
        </div>
      </div>
      <p className="timeline-scroll-hint">Scroll calendar →</p>

      <div className="timeline-mobile-phases">
        {PHASES.map((phase, index) => <div className="timeline-mobile-phase" key={phase.label}>
          <span>{phase.label}</span>
          <IconGroup phase={phase} index={index} active={activePhase === index} onSelect={setActivePhase} />
        </div>)}
      </div>

      {selected && <div className="timeline-details" aria-live="polite">
        <div><p>{selected.label}</p><button type="button" onClick={() => setActivePhase(null)} aria-label="Close timeline details">×</button></div>
        <ul>{selected.items.map((item) => <li key={item.id}><button type="button" onClick={() => { onOpenItem(item.kind, item.id); setActivePhase(null); }}>{item.label} <span aria-hidden="true">→</span></button></li>)}</ul>
      </div>}
    </div>
  );
}
