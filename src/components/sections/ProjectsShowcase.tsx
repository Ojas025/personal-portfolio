"use client";

import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub } from "react-icons/fi";
import { PROJECTS, type Project } from "@/content/projects";
import type { CommitsByProject } from "@/lib/github";
import { shouldHandleProjectNavigation } from "@/lib/project-navigation";
import { moveProjectSlide } from "@/lib/project-slides";
import { techIcon } from "@/lib/tech-icons";
import CommitGraph from "@/components/sections/CommitGraph";
import SelectionFrame from "@/components/design/SelectionFrame";
import Emph from "@/components/design/Emph";

const FEATURED = PROJECTS.filter((project) => project.featured);
const ARCHIVE = PROJECTS.filter((project) => !project.featured);
const SLIDES = [...FEATURED, null] as const;

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <article className={`min-h-0 min-w-0 border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:p-5 ${className}`}>{children}</article>;
}

function ProjectInfo({ project }: { project: Project }) {
  return (
    <Panel className="flex flex-col overflow-hidden">
      <p className="font-mono text-xs font-bold text-neutral-500">{project.date}</p>
      <h3 className="mt-2 break-words font-display text-2xl leading-[0.9] text-black sm:text-4xl">{project.title}</h3>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-700"><Emph text={project.description} /></p>
      <ul className="mt-3 space-y-1.5 text-sm leading-snug text-neutral-600 marker:text-neutral-400 sm:mt-4" aria-label="Project details">
        {project.highlights.slice(0, 2).map((highlight) => <li key={highlight} className="line-clamp-2"><Emph text={highlight} /></li>)}
      </ul>
      <ul className="mt-auto flex max-h-14 flex-wrap gap-x-3 gap-y-2 overflow-hidden border-t-2 border-neutral-200 pt-3" aria-label="Technologies">
        {project.tags.map((tag) => {
          const Icon = techIcon(tag);
          return <li key={tag} className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-neutral-700"><Icon aria-hidden="true" size={13} />{tag}</li>;
        })}
      </ul>
    </Panel>
  );
}

function DemoPanel({ project }: { project: Project }) {
  return (
    <Panel className="flex flex-col overflow-hidden p-0">
      {project.demo ? (
        <iframe className="pointer-events-none min-h-0 flex-1 bg-white" src={project.demo} title={`${project.title} demo`} loading="lazy" />
      ) : (
        <div className="flex h-full flex-col justify-between bg-white p-4 sm:p-5">
          <p className="font-display text-3xl leading-none">DEMO</p>
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start border-2 border-black bg-white px-3 py-2 font-mono text-xs font-bold transition-[transform,background-color] duration-150 hover:bg-[var(--accent-yellow)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiGithub aria-hidden="true" size={15} />View source</a>
        </div>
      )}
      {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 border-t-2 border-black bg-white px-3 py-2 font-mono text-xs font-bold transition-colors duration-150 hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiExternalLink aria-hidden="true" size={14} />Open demo</a>}
    </Panel>
  );
}

function ArchiveGrid() {
  return <div className="grid h-full grid-cols-2 gap-3 lg:grid-cols-3">{ARCHIVE.map((project, index) => <a key={project.slug} href={project.github} target="_blank" rel="noreferrer" className={`flex min-h-0 flex-col justify-between border-2 border-black p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:p-4 ${index % 3 === 0 ? "bg-[color-mix(in_srgb,var(--accent-yellow)_24%,white)]" : index % 3 === 1 ? "bg-[color-mix(in_srgb,var(--accent-purple)_16%,white)]" : "bg-[color-mix(in_srgb,var(--accent-green)_16%,white)]"}`}><h3 className="break-words font-display text-xl leading-[0.9] sm:text-2xl">{project.title}</h3><span className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-bold"><FiGithub aria-hidden="true" size={14} />Source</span></a>)}</div>;
}

const ProjectsShowcase = () => {
  const [slide, setSlide] = useState(0);
  const [commits, setCommits] = useState<CommitsByProject>({});
  const activeProject = SLIDES[slide];

  useEffect(() => { void fetch("/api/github").then((response) => response.ok ? response.json() : {}).then(setCommits).catch(() => setCommits({})); }, []);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!shouldHandleProjectNavigation(event)) return;
      setSlide((current) => moveProjectSlide(current, event.key === "ArrowRight" ? 1 : -1, SLIDES.length));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const move = (direction: -1 | 1) => setSlide((current) => moveProjectSlide(current, direction, SLIDES.length));

  return (
    <section className="relative flex h-dvh snap-start flex-col items-center px-4 pb-4 pt-16 sm:px-10 sm:pb-6 sm:pt-14 lg:px-16" aria-labelledby="projects-heading">
      <div className="mx-auto mt-4 mb-8 flex w-full max-w-7xl items-center justify-between gap-4 sm:mb-10">
        <div className="flex-1 text-center"><SelectionFrame rotate={-1} color="blue"><h2 id="projects-heading" className="px-3 py-1 font-display text-2xl leading-none sm:px-6 sm:py-2 sm:text-4xl lg:text-5xl">PROJECTS.md</h2></SelectionFrame></div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => move(-1)} disabled={slide === 0} aria-label="Previous project" className="inline-flex min-h-11 items-center gap-1 border-2 border-black bg-white px-3 font-mono text-xs font-bold transition-[transform,background-color] duration-150 hover:bg-[var(--accent-yellow)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiChevronLeft aria-hidden="true" size={18} />Prev</button>
          <button type="button" onClick={() => move(1)} disabled={slide === SLIDES.length - 1} aria-label="Next project" className="inline-flex min-h-11 items-center gap-1 border-2 border-black bg-white px-3 font-mono text-xs font-bold transition-[transform,background-color] duration-150 hover:bg-[var(--accent-yellow)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">Next<FiChevronRight aria-hidden="true" size={18} /></button>
        </div>
      </div>
      <div className="mx-auto min-h-0 w-full max-w-7xl flex-1">
        {activeProject ? (
          <div className="grid h-full min-h-0 grid-rows-3 gap-3 lg:grid-cols-[minmax(17rem,0.78fr)_minmax(0,1.22fr)] lg:grid-rows-1 lg:gap-6">
            <div className="grid min-h-0 min-w-0 grid-rows-2 gap-3 lg:gap-6">
              <ProjectInfo project={activeProject} />
              <Panel className="overflow-hidden"><CommitGraph commits={commits[activeProject.slug]} /></Panel>
            </div>
            <DemoPanel project={activeProject} />
          </div>
        ) : <ArchiveGrid />}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
