import React from "react";

export type FrameColor = "black" | "purple" | "green" | "yellow" | "orange" | "blue";

const frameVar: Record<FrameColor, string> = {
  black: "#000000",
  purple: "var(--accent-purple)",
  green: "var(--accent-green)",
  yellow: "var(--accent-yellow)",
  orange: "var(--accent-orange)",
  blue: "var(--accent-blue)",
};

export interface SelectionFrameProps {
  /** Tilt of the frame in degrees — small values give the "disoriented" look. */
  rotate?: number;
  /** Frame + handle color. Defaults to the classic black frame. */
  color?: FrameColor;
  /** Show Figma-style corner handles. */
  handles?: boolean;
  children: React.ReactNode;
}

/**
 * Displaced selection-frame border for big display text/headings:
 * a thin rectangle floating slightly off-axis with corner handle squares,
 * like a design-tool selection box. Wrap any block or inline element.
 *
 * Usage: <SelectionFrame rotate={-1} color="orange"><h1>PORTFOLIO</h1></SelectionFrame>
 */
const SelectionFrame = ({
  rotate = -1,
  color = "black",
  handles = true,
  children,
}: SelectionFrameProps) => {
  const accent = frameVar[color];
  const handleBase = "absolute h-2.5 w-2.5 border";
  return (
    <span className="relative inline-block w-fit">
      {/* w-fit: shrink to content even inside stretch-parents (flex-col etc.) */}
      {/* The frame floats behind/around the content, tilted off-axis */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-x-3 -inset-y-2 border-2"
        style={{ transform: `rotate(${rotate}deg)`, borderColor: accent }}
      >
        {handles && (
          <>
            <span className={`${handleBase} -left-1.5 -top-1.5`} style={{ backgroundColor: accent, borderColor: accent }} />
            <span className={`${handleBase} -right-1.5 -top-1.5`} style={{ backgroundColor: accent, borderColor: accent }} />
            <span className={`${handleBase} -bottom-1.5 -left-1.5`} style={{ backgroundColor: accent, borderColor: accent }} />
            <span className={`${handleBase} -bottom-1.5 -right-1.5`} style={{ backgroundColor: accent, borderColor: accent }} />
          </>
        )}
      </span>
      {children}
    </span>
  );
};

export default SelectionFrame;
