import React from "react";

export interface SelectionFrameProps {
  /** Tilt of the frame in degrees — small values give the "disoriented" look. */
  rotate?: number;
  /** Show Figma-style corner handles. */
  handles?: boolean;
  children: React.ReactNode;
}

/**
 * Displaced selection-frame border for big display text/headings:
 * a thin rectangle floating slightly off-axis with corner handle squares,
 * like a design-tool selection box. Wrap any block or inline element.
 *
 * Usage: <SelectionFrame rotate={-1}><h1>PORTFOLIO</h1></SelectionFrame>
 */
const SelectionFrame = ({ rotate = -1, handles = true, children }: SelectionFrameProps) => {
  const handleBase =
    "absolute h-2.5 w-2.5 border border-black bg-[var(--accent-yellow)]";
  return (
    <span className="relative inline-block">
      {/* The frame floats behind/around the content, tilted off-axis */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 border-2 border-black"
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {handles && (
          <>
            <span className={`${handleBase} -left-1.5 -top-1.5`} />
            <span className={`${handleBase} -right-1.5 -top-1.5`} />
            <span className={`${handleBase} -bottom-1.5 -left-1.5`} />
            <span className={`${handleBase} -bottom-1.5 -right-1.5`} />
          </>
        )}
      </span>
      {children}
    </span>
  );
};

export default SelectionFrame;
