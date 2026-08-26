"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  EFFORTS,
  MODELS,
  MODES,
  cycleIndex,
  estimateTokens,
  matchCommands,
} from "@/lib/harness";
import StatusBar from "./StatusBar";

export interface HarnessInputProps {
  /** Called with the executed command name, e.g. "/connect". */
  onCommand: (name: string) => void;
  /** Optional hook so parents can wire theme toggling without leaking state here. */
  onToggleTheme?: () => void;
  /** Called with plain (non-slash) text on Enter — the "send a message" path. */
  onSend?: (text: string) => void;
}

const BASE_TOKENS = 512;
const CONTEXT_WINDOW = 200_000;

/**
 * Home-page harness input: prompt row + suggestions + mock status bar.
 * Owns the mode/model/effort state so slash commands ("/effort high")
 * and status-bar chip clicks drive the same values.
 */
const HarnessInput = ({ onCommand, onToggleTheme }: HarnessInputProps) => {
  const [value, setValue] = useState<string>("");
  const [selected, setSelected] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [modeIdx, setModeIdx] = useState<number>(0);
  const [effortIdx, setEffortIdx] = useState<number>(1);
  const [modelIdx, setModelIdx] = useState<number>(0);

  // Split "effort high" -> cmd="effort", args=["high"]; matching uses the word only.
  const { cmdPart, args } = useMemo(() => {
    const parts = value.startsWith("/") ? value.slice(1).trim().split(/\s+/) : [];
    return { cmdPart: parts[0] ?? "", args: parts.slice(1) };
  }, [value]);

  const matches = useMemo(
    () => (value.startsWith("/") ? matchCommands(cmdPart) : []),
    [value, cmdPart],
  );
  const showSuggestions = value.startsWith("/") && matches.length > 0;

  /** Executes a command by name; toggle commands accept an optional exact value. */
  const execute = (name: string, extraArgs: string[] = []) => {
    const arg = (extraArgs[0] ?? "").toLowerCase();
    switch (name) {
      case "/theme":
        onToggleTheme?.();
        break;
      case "/connect":
        onCommand(name);
        break;
      case "/mode":
        setModeIdx((prev) => cycleIndex(MODES, prev, arg));
        break;
      case "/effort":
        setEffortIdx((prev) => cycleIndex(EFFORTS, prev, arg));
        break;
      case "/model":
        setModelIdx((prev) => cycleIndex(MODELS, prev, arg));
        break;
      default:
        break;
    }
    setValue("");
    setSelected(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((prev) => (prev + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute("/" + cmdPart, args);
    } else if (e.key === "Escape") {
      setValue("");
    }
  };

  const usedTokens = BASE_TOKENS + estimateTokens(value);

  return (
    <section
      aria-label="command harness"
      className="w-full border-2 bg-white shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
    >
      {/* Suggestion list — visible while composing a /command */}
      {showSuggestions && (
        <ul className="border-b border-gray-300">
          {matches.map((cmd, i) => (
            <li key={cmd.name}>
              <button
                type="button"
                onMouseEnter={() => setSelected(i)}
                onClick={() => execute(cmd.name, args)}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left text-sm ${
                  i === selected ? "bg-green-100/60 text-green-900" : "text-black"
                }`}
              >
                <span className="font-bold">{cmd.name}</span>
                <span className="text-gray-500">{cmd.description}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Prompt row */}
      <div className="flex items-center gap-2 px-4 py-5">
        <span className="select-none text-base text-pink-600">❯</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="/ type a command…"
          aria-label="harness input"
          className="w-full bg-transparent text-base outline-none placeholder:text-gray-400"
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <StatusBar
        usedTokens={usedTokens}
        totalTokens={CONTEXT_WINDOW}
        mode={MODES[modeIdx]}
        effort={EFFORTS[effortIdx]}
        model={MODELS[modelIdx]}
        onCycleMode={() => setModeIdx((prev) => cycleIndex(MODES, prev))}
        onCycleEffort={() => setEffortIdx((prev) => cycleIndex(EFFORTS, prev))}
        onCycleModel={() => setModelIdx((prev) => cycleIndex(MODELS, prev))}
      />
    </section>
  );
};

export default HarnessInput;
