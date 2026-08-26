import React, { useState } from "react";
import type { StatusBarProps } from "./types";

/** Cycle orders for the mock toggles — clicking a chip advances to the next value. */
const MODES = ["plan", "act"] as const;
const EFFORTS = ["low", "medium", "high"] as const;
const MODELS = ["ox-alpha", "ox-mini", "ox-max"] as const;

/**
 * Mock harness status line (mode/model/effort/tokens).
 * Purely presentational and self-contained: the toggle chips own their
 * mock state locally so HarnessInput stays focused on input handling.
 * Each chip keeps a fixed accent color; values cycle on click.
 */
const StatusBar = ({ usedTokens, totalTokens }: Omit<StatusBarProps, "mode" | "model" | "effort">) => {
  const [modeIdx, setModeIdx] = useState<number>(0);
  const [effortIdx, setEffortIdx] = useState<number>(1);
  const [modelIdx, setModelIdx] = useState<number>(0);

  /** Builds a click handler that advances an index within its cycle. */
  const cycler = (setter: React.Dispatch<React.SetStateAction<number>>, length: number) => () =>
    setter((prev) => (prev + 1) % length);

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-black bg-white px-4 py-2 text-xs select-none">
      <button
        type="button"
        onClick={cycler(setModeIdx, MODES.length)}
        title="Click to change mode"
        className="flex cursor-pointer items-center gap-1.5 text-violet-600 hover:text-violet-800"
      >
        <span className="h-2 w-2 rounded-full bg-violet-500" />
        ⏸ {MODES[modeIdx]} mode
      </button>
      <button
        type="button"
        onClick={cycler(setModelIdx, MODELS.length)}
        title="Click to change model"
        className="flex cursor-pointer items-center gap-1.5 text-sky-600 hover:text-sky-800"
      >
        <span className="h-2 w-2 rounded-full bg-sky-500" />
        ⏵⏵ {MODELS[modelIdx]}
      </button>
      <button
        type="button"
        onClick={cycler(setEffortIdx, EFFORTS.length)}
        title="Click to change effort level"
        className="flex cursor-pointer items-center gap-1.5 text-amber-600 hover:text-amber-800"
      >
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        effort: {EFFORTS[effortIdx]}
      </button>
      <span className="ml-auto flex items-center gap-1.5 tabular-nums text-green-700">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        ctx: {usedTokens.toLocaleString()} / {totalTokens / 1000}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
