"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiGitCommit, FiGithub, FiImage } from "react-icons/fi";
import { PROJECTS, type Project } from "@/content/projects";
import type { CommitsByProject, RepoCommits } from "@/lib/github";
import { shouldHandleProjectNavigation } from "@/lib/project-navigation";
import { moveProjectSlide } from "@/lib/project-slides";
import { techIcon } from "@/lib/tech-icons";
import CommitGraph from "@/components/sections/CommitGraph";
import SelectionFrame from "@/components/design/SelectionFrame";
import Emph from "@/components/design/Emph";

const FEATURED = PROJECTS.filter((project) => project.featured);
const ARCHIVE = PROJECTS.filter((project) => !project.featured);
const SLIDES = [...FEATURED, null] as const;

const DOWNLOADED_TECH_ICONS: Record<string, string> = {
  Python: "/tech-icons/python.svg",
  FastAPI: "/tech-icons/fastapi.svg",
  Go: "/tech-icons/golang.svg",
  LangChain: "/tech-icons/langchain.svg",
  LangGraph: "/tech-icons/langgraph.svg",
  PyTorch: "/tech-icons/pytorch.svg",
  Docker: "/tech-icons/docker.svg",
  Kubernetes: "/tech-icons/kubernetes.svg",
  K8s: "/tech-icons/kubernetes.svg",
};

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <article className={`min-h-0 min-w-0 border-2 border-black bg-white p-4 shadow-[3px_3px_0_0_rgba(0,0,0,1)] sm:p-5 ${className}`}>{children}</article>;
}

function TechStackIcons({ tags }: { tags: string[] }) {
  return (
    <ul className="flex min-w-0 flex-wrap items-center gap-2" aria-label="Technology stack">
      {tags.map((tag) => {
        const iconPath = DOWNLOADED_TECH_ICONS[tag];
        const Icon = techIcon(tag);
        return (
          <li key={tag} title={tag} aria-label={tag} className="inline-flex h-7 w-7 items-center justify-center border border-black/20 bg-white/80 p-1.5 text-black">
            {iconPath ? <Image src={iconPath} alt="" width={18} height={18} className="h-full w-full object-contain" /> : <Icon aria-hidden="true" size={17} />}
          </li>
        );
      })}
    </ul>
  );
}

function ProjectInfo({ project }: { project: Project }) {
  return (
    <Panel className="flex min-h-0 flex-col overflow-hidden">
      <p className="font-mono text-xs font-bold text-neutral-500">{project.date}</p>
      <h3 className="mt-2 break-words font-display text-2xl leading-[0.9] text-black sm:text-4xl">{project.title}</h3>
      <div className="min-h-0 flex-1 overflow-hidden">
        <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-[0.95rem]"><Emph text={project.description} /></p>
        <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-neutral-600 marker:text-neutral-400 sm:mt-5 sm:space-y-3 sm:text-sm" aria-label="Engineering details">
          {project.highlights.map((highlight) => <li key={highlight} className="pl-1"><Emph text={highlight} /></li>)}
        </ul>
      </div>
      <div className="mt-4 flex shrink-0 min-w-0 items-center justify-between gap-3 border-t-2 border-neutral-200 pt-3">
        <TechStackIcons tags={project.tags} />
        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1.5 border-2 border-black bg-white px-2 py-1.5 font-mono text-xs font-medium transition-colors duration-150 hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiGithub aria-hidden="true" size={14} />GitHub</a>}
      </div>
    </Panel>
  );
}

type MediaTab = "demo" | "architecture" | "commits";

function mediaTabs(project: Project): { id: MediaTab; label: string }[] {
  return [
    ...(project.demo ? [{ id: "demo" as const, label: "Demo" }] : []),
    ...(project.architecture ? [{ id: "architecture" as const, label: "Architecture" }] : []),
    ...(project.github ? [{ id: "commits" as const, label: "Commit graph" }] : []),
  ];
}

function MediaPanel({ project, commits }: { project: Project; commits?: RepoCommits }) {
  const tabs = useMemo(() => mediaTabs(project), [project]);
  const [activeTab, setActiveTab] = useState<MediaTab>(tabs[0].id);
  const tabRefs = useRef<Partial<Record<MediaTab, HTMLButtonElement | null>>>({});

  useEffect(() => setActiveTab(tabs[0].id), [tabs]);

  const selectedTab = tabs.some((tab) => tab.id === activeTab) ? activeTab : tabs[0].id;
  const selectTab = (id: MediaTab, focus = false) => {
    setActiveTab(id);
    if (focus) tabRefs.current[id]?.focus();
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = tabs.findIndex((tab) => tab.id === selectedTab);
    const nextIndex = event.key === "ArrowRight" ? (currentIndex + 1) % tabs.length
      : event.key === "ArrowLeft" ? (currentIndex - 1 + tabs.length) % tabs.length
        : event.key === "Home" ? 0
          : event.key === "End" ? tabs.length - 1
            : -1;
    if (nextIndex === -1) return;
    event.preventDefault();
    selectTab(tabs[nextIndex].id, true);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div role="tablist" aria-label={`${project.title} media`} className="relative z-30 flex shrink-0 max-w-full overflow-x-auto overflow-y-hidden bg-transparent">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(element) => { tabRefs.current[tab.id] = element; }}
            type="button"
            role="tab"
            id={`${project.slug}-${tab.id}-tab`}
            aria-selected={selectedTab === tab.id}
            aria-controls={`${project.slug}-${tab.id}-panel`}
            tabIndex={selectedTab === tab.id ? 0 : -1}
            onClick={() => selectTab(tab.id)}
            onKeyDown={handleTabKeyDown}
            className="-mb-[2px] inline-flex min-h-9 shrink-0 items-center gap-2 border-x-2 border-t-2 border-b-0 border-black bg-white px-3 font-mono text-xs transition-colors duration-150 hover:bg-[var(--accent-yellow)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-black aria-selected:bg-[var(--accent-yellow)] sm:px-4"
          >
            {tab.id === "demo" ? <FiExternalLink aria-hidden="true" size={14} /> : tab.id === "architecture" ? <FiImage aria-hidden="true" size={14} /> : <FiGitCommit aria-hidden="true" size={14} />}
            {tab.label}
          </button>
        ))}
      </div>
      <Panel className="-mt-[2px] flex min-h-0 flex-1 flex-col overflow-hidden p-0">
        <div role="tabpanel" id={`${project.slug}-${selectedTab}-panel`} aria-labelledby={`${project.slug}-${selectedTab}-tab`} className="flex min-h-0 flex-1 flex-col">
          {selectedTab === "demo" && project.demo && <>
            <iframe className="min-h-0 flex-1 bg-white" src={project.demo} title={`${project.title} demo`} loading="lazy" />
            <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border-t-2 border-black bg-white px-3 py-2 font-mono text-xs font-bold transition-colors duration-150 hover:bg-[var(--accent-yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiExternalLink aria-hidden="true" size={14} />Open demo</a>
          </>}
          {selectedTab === "architecture" && project.architecture && <div className="min-h-0 flex-1 overflow-auto bg-neutral-900 p-2">
            <Image src={project.architecture} alt={`${project.title} architecture diagram`} width={project.slug === "luna-iris" ? 2700 : project.slug === "vouch-ai" ? 1920 : 920} height={project.slug === "luna-iris" ? 1389 : project.slug === "vouch-ai" ? 819 : 1440} className="h-auto w-full" />
          </div>}
          {selectedTab === "commits" && <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-5"><CommitGraph commits={commits} /></div>}
        </div>
      </Panel>
    </div>
  );
}

function ArchiveGrid() {
  return <div className="grid h-full grid-cols-2 gap-3 lg:grid-cols-3">{ARCHIVE.map((project, index) => <a key={project.slug} href={project.github} target="_blank" rel="noreferrer" className={`flex min-h-0 flex-col border-2 border-black p-3 shadow-[3px_3px_0_0_rgba(0,0,0,1)] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:p-4 ${index % 3 === 0 ? "bg-[color-mix(in_srgb,var(--accent-yellow)_24%,white)]" : index % 3 === 1 ? "bg-[color-mix(in_srgb,var(--accent-purple)_16%,white)]" : "bg-[color-mix(in_srgb,var(--accent-green)_16%,white)]"}`}><h3 className="break-words font-display text-xl leading-[0.9] sm:text-2xl">{project.title}</h3><p className="mt-4 text-xs leading-snug text-neutral-700">{project.description}</p><ul className="mt-3 space-y-1 text-xs leading-snug text-neutral-600 marker:text-neutral-500">{project.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="mt-auto flex min-w-0 items-end justify-between gap-2 border-t-2 border-black/15 pt-3"><TechStackIcons tags={project.tags} /><span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium"><FiGithub aria-hidden="true" size={14} />GitHub</span></div></a>)}</div>;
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
        <div className="relative z-20 flex shrink-0 gap-2">
          <button type="button" onClick={() => move(-1)} disabled={slide === 0} aria-label="Previous project" className="inline-flex min-h-11 items-center gap-1 border-2 border-black bg-white px-3 font-mono text-xs font-bold transition-[transform,background-color] duration-150 hover:bg-[var(--accent-yellow)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"><FiChevronLeft aria-hidden="true" size={18} />Prev</button>
          <button type="button" onClick={() => move(1)} disabled={slide === SLIDES.length - 1} aria-label="Next project" className="inline-flex min-h-11 items-center gap-1 border-2 border-black bg-white px-3 font-mono text-xs font-bold transition-[transform,background-color] duration-150 hover:bg-[var(--accent-yellow)] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black">Next<FiChevronRight aria-hidden="true" size={18} /></button>
        </div>
      </div>
      <div className="mx-auto min-h-0 w-full max-w-7xl flex-1">
        {activeProject ? (
          <div className="grid h-full min-h-0 grid-rows-[minmax(0,1fr)_minmax(18rem,1fr)] gap-3 lg:grid-cols-[minmax(17rem,0.78fr)_minmax(0,1.22fr)] lg:grid-rows-1 lg:gap-6">
            <ProjectInfo project={activeProject} />
            <MediaPanel project={activeProject} commits={commits[activeProject.slug]} />
          </div>
        ) : <ArchiveGrid />}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
