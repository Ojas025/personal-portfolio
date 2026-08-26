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
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-black bg-white px-4 py-2.5 text-xs select-none">
      <button
        type="button"
        onClick={onCycleMode}
        title="Click to change mode (or type /mode)"
        className="flex cursor-pointer items-center gap-1.5 text-violet-600 hover:text-violet-800"
      >
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        ⏸ {mode} mode
      </button>
      <button
        type="button"
        onClick={onCycleModel}
        title="Click to change model (or type /model)"
        className="flex cursor-pointer items-center gap-1.5 text-sky-600 hover:text-sky-800"
      >
        <span className="h-2 w-2 rounded-full bg-sky-500" />
        ⏵⏵ {model}
      </button>
      <button
        type="button"
        onClick={onCycleEffort}
        title="Click to change effort level (or type /effort)"
        className="flex cursor-pointer items-center gap-1.5 text-amber-600 hover:text-amber-800"
      >
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        effort: {effort}
      </button>
      <span className="ml-auto flex items-center gap-1.5 tabular-nums text-green-700">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
