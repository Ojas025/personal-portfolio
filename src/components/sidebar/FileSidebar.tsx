"use client";

import React from "react";
import { FiFileText, FiMenu } from "react-icons/fi";
import Highlight from "../design/Highlight";

/** Files shown in the directory listing — one per future section. */
export const SIDEBAR_FILES = [
  "ABOUT.md",
  "PROJECTS.md",
  "SKILLS.md",
  "EXPERIENCE.md",
  "ACHIEVEMENTS.md",
] as const;

export interface FileSidebarProps {
  open: boolean;
  onToggle: () => void;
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
const FileSidebar = ({ open, onToggle, onSelect, activeFile }: FileSidebarProps) => {
  return (
    <aside
      aria-label="file explorer"
      className={`h-screen shrink-0 overflow-hidden border-r-2 border-black bg-white transition-all duration-300 ${
        open ? "w-60" : "w-0 border-r-0"
      }`}
    >
      {/* Fixed inner width prevents text reflow during the width animation */}
      <div className="flex h-full w-60 flex-col gap-1 p-3">
        <button
          type="button"
          onClick={onToggle}
          title="Close explorer"
          aria-label="close file explorer"
          className="mb-2 flex w-max cursor-pointer items-center gap-2 rounded p-1 hover:bg-gray-100"
        >
          <FiMenu size={20} />
          <span className="text-sm font-bold">~/ojas/portfolio</span>
        </button>

        {SIDEBAR_FILES.map((file) => (
          <button
            key={file}
            type="button"
            onClick={() => onSelect(file)}
            className="flex cursor-pointer items-center gap-2 px-2 py-1.5 text-left text-sm hover:bg-green-100/60"
          >
            <FiFileText size={16} className="shrink-0 text-neutral-700" />
            {file === activeFile ? (
              <Highlight color="yellow" shade="soft">
                <span className="font-bold">{file}</span>
              </Highlight>
            ) : (
              file
            )}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default FileSidebar;
