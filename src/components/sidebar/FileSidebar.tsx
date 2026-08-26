"use client";

import React from "react";
import { FiFileText } from "react-icons/fi";
import Highlight from "../design/Highlight";

/** Files shown in the directory listing — one per future section. */
export const SIDEBAR_FILES = [
  "ABOUT.md",
  "PROJECTS.md",
  "SKILLS.md",
  "EXPERIENCE.md",
  "ACHIEVEMENTS.md",
  "READING.md",
] as const;

export interface FileSidebarProps {
  open: boolean;
  /** Called with the file name when a listing entry is clicked. */
  onSelect: (file: string) => void;
  /** File currently being viewed — rendered with the highlight marker. */
  activeFile?: string;
}

/**
 * Left-side file-tree sidebar. It PUSHES the main content (flex sibling,
 * width transition) instead of overlaying it, so the main screen shrinks
 * to the right while open.
 */
const FileSidebar = ({ open, onSelect, activeFile }: FileSidebarProps) => {
  return (
    <aside
      aria-label="file explorer"
      className={`h-screen shrink-0 overflow-hidden border-r-2 border-black bg-white transition-all duration-300 ${
        open ? "w-60" : "w-0 border-r-0"
      }`}
    >
      {/* Fixed inner width prevents text reflow during the width animation */}
      <div className="flex h-full w-60 flex-col gap-1 p-3">
        <p className="mb-2 px-1 text-sm font-bold select-none">~/ojas/portfolio</p>

        {SIDEBAR_FILES.map((file) => (
          <button
            key={file}
            type="button"
            onClick={() => onSelect(file)}
            className="group flex cursor-pointer items-center gap-2 px-2 py-1.5 text-left text-sm"
          >
            <FiFileText size={16} className="shrink-0 text-neutral-700" />
            {/* Hover mimics the Highlight marker on the text only — no full-row bg */}
            <span className="-mx-1 rounded-sm px-1 py-0.5 transition-colors group-hover:bg-[color-mix(in_srgb,var(--accent-yellow)_30%,white)]">
              {file === activeFile ? (
                <Highlight color="yellow" shade="soft">
                  <span className="font-bold">{file}</span>
                </Highlight>
              ) : (
                file
              )}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default FileSidebar;
