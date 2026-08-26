import React from "react";
import type { StatusBarProps } from "./types";

/**
 * Mock harness status line (mode/model/effort/tokens).
 * Purely presentational — values are supplied by HarnessInput;
 * token usage updates live with typing to sell the illusion.
 */
const StatusBar = ({ mode, model, effort, usedTokens, totalTokens }: StatusBarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-black bg-white px-4 py-2 font-mono text-xs text-gray-600 select-none dark:border-white/20 dark:bg-black/60 dark:text-gray-400">
      <span>⏸ {mode} mode</span>
      <span>⏵⏵ {model}</span>
      <span>effort: {effort}</span>
      <span className="ml-auto tabular-nums">
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
