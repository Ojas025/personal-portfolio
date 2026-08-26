import React from "react";

export type AccentColor = "purple" | "green" | "yellow" | "orange" | "blue";

const accentHex: Record<AccentColor, string> = {
  purple: "#6b4caf",
  green: "#16a34a",
  yellow: "#eab308",
  orange: "#ea580c",
  blue: "#0d8db8",
};

export interface HighlightProps {
  color: AccentColor;
  /** "soft" = tinted block behind dark text (poster style); "solid" = full accent. */
  shade?: "soft" | "solid";
  className?: string;
  children: React.ReactNode;
}

/**
 * Word-highlight marker: a colored block sitting behind inline text,
 * like the poster/case-study highlight style. Reusable anywhere.
 *
 * Usage: <Highlight color="orange">questions</Highlight>
 */
const Highlight = ({
  color,
  shade = "soft",
  className = "",
  children,
}: HighlightProps) => {
  const mixPct = shade === "soft" ? 35 : 90;
  const hex = accentHex[color] ?? "#ea580c";

  return (
    <span
      className={`inline box-decoration-clone rounded-xs px-1.5 py-0.5 ${className}`}
      style={{
        backgroundColor: `color-mix(in srgb, ${hex} ${mixPct}%, white)`,
      }}
    >
      {children}
    </span>
  );
};

export default Highlight;
