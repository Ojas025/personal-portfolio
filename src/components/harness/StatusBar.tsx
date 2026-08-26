import React from "react";
import type { StatusBarProps } from "./types";

/**
 * Mock harness status line (mode/model/effort/tokens).
 * Purely presentational — values are supplied by HarnessInput;
 * token usage updates live with typing to sell the illusion.
 * Each chip gets its own accent color so the bar reads as a
 * playful status readout instead of a gray footer.
 */
const StatusBar = ({ mode, model, effort, usedTokens, totalTokens }: StatusBarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-black bg-white px-4 py-2 font-mono text-xs select-none dark:border-white/30 dark:bg-neutral-900">
      <span className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400">
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        ⏸ {mode} mode
      </span>
      <span className="flex items-center gap-1.5 text-sky-600 dark:text-sky-400">
        <span className="h-2 w-2 rounded-full bg-sky-500" />
        ⏵⏵ {model}
      </span>
      <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        effort: {effort}
      </span>
      <span className="ml-auto flex items-center gap-1.5 tabular-nums text-green-700 dark:text-green-400">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
