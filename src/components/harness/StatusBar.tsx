import React from "react";
import type { StatusBarProps } from "./types";

/**
 * Mock harness status line (mode/model/effort/tokens).
 * Presentational and controlled: values come from HarnessInput so the
 * status chips and slash commands ("/effort high") stay in sync.
 * Each chip keeps a fixed accent color; clicking cycles its value.
 */
const StatusBar = ({
  mode,
  model,
  effort,
  usedTokens,
  totalTokens,
  onCycleMode,
  onCycleModel,
  onCycleEffort,
}: StatusBarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 bg-white px-4 py-2.5 text-xs select-none">
      <button
        type="button"
        onClick={onCycleMode}
        title="Click to change mode (Shift+Tab)"
        className="flex cursor-pointer items-center gap-1.5 text-[var(--accent-purple)] hover:opacity-70"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--accent-purple)]" />
        ⏸ {mode} mode
      </button>
      <button
        type="button"
        onClick={onCycleModel}
        title="Click to change model (or type /model)"
        className="flex cursor-pointer items-center gap-1.5 text-[var(--accent-green)] hover:opacity-70"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--accent-green)]" />
        ⏵⏵ {model}
      </button>
      <button
        type="button"
        onClick={onCycleEffort}
        title="Click to change effort level (Shift+ArrowUp/Down)"
        className="flex cursor-pointer items-center gap-1.5 text-neutral-700 hover:opacity-70"
      >
        <span className="h-2 w-2 rounded-full bg-[var(--accent-yellow)]" />
        effort: {effort}
      </button>
      <span className="ml-auto flex items-center gap-1.5 tabular-nums text-neutral-700">
        <span className="h-2 w-2 rounded-full bg-[var(--accent-orange)]" />
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
