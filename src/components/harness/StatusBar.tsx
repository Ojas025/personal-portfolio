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
        title="Click to change mode (or type /mode)"
        className="flex cursor-pointer items-center gap-1.5 text-blue-700 hover:text-blue-500"
      >
        <span className="h-2 w-2 rounded-full bg-blue-500" />
        ⏸ {mode} mode
      </button>
      <button
        type="button"
        onClick={onCycleModel}
        title="Click to change model (or type /model)"
        className="flex cursor-pointer items-center gap-1.5 text-green-900 hover:text-green-700"
      >
        <span className="h-2 w-2 rounded-full bg-green-500" />
        ⏵⏵ {model}
      </button>
      <button
        type="button"
        onClick={onCycleEffort}
        title="Click to change effort level (or type /effort)"
        className="flex cursor-pointer items-center gap-1.5 text-neutral-700 hover:text-black"
      >
        <span className="h-2 w-2 rounded-full bg-yellow-300" />
        effort: {effort}
      </button>
      <span className="ml-auto flex items-center gap-1.5 tabular-nums text-neutral-700">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
