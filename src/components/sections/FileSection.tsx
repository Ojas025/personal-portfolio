import React from "react";
import SelectionFrame, { type FrameColor } from "../design/SelectionFrame";

export interface FileSectionProps {
  file: string;
  title: string;
  accent: FrameColor;
  children?: React.ReactNode;
}

/**
 * Full-page snap section for a sidebar file. Each section covers the
 * viewport exactly (h-screen + snap-start) so scrolling moves page-by-page.
 * Stub body until real content exists.
 */
const FileSection = ({ file, title, accent, children }: FileSectionProps) => {
  return (
    <section className="relative flex h-screen snap-start flex-col items-start justify-center px-6 sm:px-16 lg:px-40">
      <p className="mb-4 text-xs text-neutral-500 select-none">{file}</p>
      <SelectionFrame rotate={-1} color={accent} handles={false}>
        <h2 className="px-4 py-2 font-display text-6xl leading-none select-none sm:text-7xl">
          {title}
        </h2>
      </SelectionFrame>
      {children ?? (
        <p className="mt-8 max-w-md text-neutral-500">
          This file is empty. Content coming soon.
        </p>
      )}
    </section>
  );
};

export default FileSection;
