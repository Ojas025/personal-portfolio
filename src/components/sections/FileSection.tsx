import React from "react";
import SelectionFrame, { type FrameColor } from "../design/SelectionFrame";

export interface FileSectionProps {
  file: string;
  title: string;
  accent: FrameColor;
  children?: React.ReactNode;
}

/**
 * Full-page snap section for a sidebar file. Dynamic viewport units avoid
 * mobile browser chrome cropping the content.
 */
const FileSection = ({ file, title, accent, children }: FileSectionProps) => {
  return (
    <section className="relative flex h-dvh snap-start flex-col items-start justify-start overflow-y-auto overscroll-contain px-6 pt-16 sm:px-16 lg:px-40">
      <p className="mb-4 text-xs text-neutral-500 select-none">{file}</p>
      <SelectionFrame rotate={-1} color={accent}>
        <h2 className="px-4 py-2 font-display text-6xl leading-none select-none sm:text-7xl">
          {title}
        </h2>
      </SelectionFrame>
      {children}
    </section>
  );
};

export default FileSection;
