"use client";

import React, { useMemo, useRef, useState } from "react";
import { estimateTokens, matchCommands } from "@/lib/harness";
import StatusBar from "./StatusBar";

export interface HarnessInputProps {
  /** Called with the executed command name, e.g. "/connect". */
  onCommand: (name: string) => void;
  /** Optional hook so parents can wire theme toggling without leaking state here. */
  onToggleTheme?: () => void;
}

const BASE_TOKENS = 512;
const CONTEXT_WINDOW = 200_000;

/**
 * Home-page harness input: prompt row + suggestions + mock status bar.
 * Mouse/touch first (clickable suggestions); keyboard works via focus + Enter.
 */
const HarnessInput = ({ onCommand, onToggleTheme }: HarnessInputProps) => {
  const [value, setValue] = useState<string>("");
  const [selected, setSelected] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // WHY: derive matches instead of storing them — single source of truth is the input value.
  const matches = useMemo(
    () => (value.startsWith("/") ? matchCommands(value.slice(1)) : []),
    [value],
  );
  const showSuggestions = value.startsWith("/") && matches.length > 0;

  const execute = (name: string) => {
    if (name === "/theme") {
      onToggleTheme?.();
    } else {
      onCommand(name);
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
      execute(matches[selected].name);
    } else if (e.key === "Escape") {
      setValue("");
    }
  };

  const usedTokens = BASE_TOKENS + estimateTokens(value);

  return (
    <section
      aria-label="command harness"
      className="w-full border-2 border-black bg-white shadow-[6px_6px_0_0_rgba(0,0,0,1)] dark:border-white/30 dark:bg-neutral-900 dark:shadow-[6px_6px_0_0_rgba(0,0,0,0.9)]"
    >
      {/* Suggestion list — visible while composing a /command */}
      {showSuggestions && (
        <ul className="border-b border-gray-300 dark:border-white/20">
          {matches.map((cmd, i) => (
            <li key={cmd.name}>
              <button
                type="button"
                onMouseEnter={() => setSelected(i)}
                onClick={() => execute(cmd.name)}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left font-mono text-sm ${
                  i === selected
                    ? "bg-green-100/60 text-green-900"
                    : "text-black dark:text-gray-200"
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
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="select-none font-mono text-sm text-pink-600 dark:text-pink-400">❯</span>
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
          className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-gray-400 dark:text-gray-100"
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      <StatusBar
        mode="plan"
        model="ox-alpha"
        effort="medium"
        usedTokens={usedTokens}
        totalTokens={CONTEXT_WINDOW}
      />
    </section>
  );
};

export default HarnessInput;
