"use client";

import React, { useState } from "react";
import { FiExternalLink, FiGithub, FiThumbsUp } from "react-icons/fi";
import type { Project } from "@/content/projects";

interface ProjectCardProps {
  project: Project;
}

/**
 * Project card styled identically to the NOW strip component:
 * - Light mode: 2px black border, white background, hard offset shadow
 * - Header bar with project title and accent metadata
 * - Short description
 * - Action row: Like button, GitHub link, Live demo link
 * - No images, no share/options buttons, no rounded corners
 */
const ProjectCard = ({ project }: ProjectCardProps) => {
  const [likes, setLikes] = useState<number>(project.stats?.likes ?? 24);
  const [liked, setLiked] = useState<boolean>(false);

  const handleLike = () => {
    if (liked) {
      setLikes((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setLiked(true);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between border-2 border-black bg-white shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b-2 border-black bg-white px-3.5 py-2">
        <h3 className="font-mono text-sm font-bold tracking-tight text-black sm:text-base">
          {project.title}
        </h3>
      </div>

      {/* Body: Short description + action row */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <p className="font-sans text-xs leading-relaxed text-neutral-700 sm:text-sm">
          {project.description}
        </p>

        {/* Action Row */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-200">
          {/* Like Button */}
          <button
            type="button"
            onClick={handleLike}
            aria-label="Like project"
            className="flex cursor-pointer items-center gap-1.5 border-2 border-black bg-white px-2.5 py-1 font-mono text-xs font-bold text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 select-none"
          >
            <FiThumbsUp
              size={13}
              className={liked ? "fill-[var(--accent-orange)] text-[var(--accent-orange)]" : "text-black"}
            />
            <span>{likes}</span>
          </button>

          {/* GitHub Link */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex cursor-pointer items-center gap-1.5 border-2 border-black bg-white px-2.5 py-1 font-mono text-xs font-bold text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
            >
              <FiGithub size={13} />
              <span>GitHub</span>
            </a>
          )}

          {/* Live Demo Link */}
          <a
            href={project.demo ?? project.github ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="flex cursor-pointer items-center gap-1.5 border-2 border-black bg-white px-2.5 py-1 font-mono text-xs font-bold text-black shadow-[2px_2px_0_0_rgba(0,0,0,1)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_0_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5"
          >
            <FiExternalLink size={13} />
            <span>Live Demo</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

