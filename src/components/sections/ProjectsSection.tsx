"use client";

import React from "react";
import SelectionFrame from "../design/SelectionFrame";
import ProjectCard from "./ProjectCard";
import { PROJECTS } from "@/content/projects";

/**
 * Full-page snap section for PROJECTS.md:
 * - Heading: "PROJECTS.md" with displaced SelectionFrame border
 * - Grid of project cards styled after the NOW component (neo-brutalist, light mode, 2px borders, hard shadows)
 */
const ProjectsSection = () => {
  return (
    <section className="relative flex h-screen snap-start flex-col items-start justify-start px-6 pt-16 pb-12 sm:px-16 lg:px-40">
      <p className="mb-3 text-xs text-neutral-500 select-none">PROJECTS.md</p>

      {/* Header row with SelectionFrame border */}
      <div className="mb-6">
        <SelectionFrame rotate={-1} color="blue">
          <h2 className="px-4 py-2 font-display text-4xl leading-none select-none sm:text-5xl lg:text-6xl">
            PROJECTS.md
          </h2>
        </SelectionFrame>
      </div>

      {/* Symmetric grid of project cards */}
      <div className="grid w-full max-w-5xl grid-cols-1 gap-5 overflow-y-auto max-h-[calc(100vh-230px)] pr-2 md:grid-cols-2 lg:gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
