import React from "react";

export type AccentColor = "purple" | "green" | "yellow" | "orange";

const accentVar: Record<AccentColor, string> = {
  purple: "var(--accent-purple)",
  green: "var(--accent-green)",
  yellow: "var(--accent-yellow)",
  orange: "var(--accent-orange)",
};

export interface HighlightProps {
  color: AccentColor;
  /** "soft" = tinted block behind dark text (poster style); "solid" = full accent. */
  shade?: "soft" | "solid";
  children: React.ReactNode;
}

/**
 * Word-highlight marker: a colored block sitting behind inline text,
 * like the poster/case-study highlight style. Reusable anywhere.
 *
 * Usage: <Highlight color="orange">questions</Highlight>
 */
const Highlight = ({ color, shade = "soft", children }: HighlightProps) => {
  const mixPct = shade === "soft" ? 30 : 92;
  return (
    <span
      className="box-decoration-clone px-1.5 py-0.5"
      style={{
        backgroundColor: `color-mix(in srgb, ${accentVar[color]} ${mixPct}%, white)`,
      }}
    >
      {children}
    </span>
  );
};

export default Highlight;
