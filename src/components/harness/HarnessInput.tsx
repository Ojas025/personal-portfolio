"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  EFFORTS,
  MODELS,
  MODES,
  cycleIndex,
  estimateTokens,
  matchCommands,
} from "@/lib/harness";

export interface HarnessInputProps {
  /** Called with the executed command name, e.g. "/connect". */
  onCommand: (name: string) => void;
  /** Optional hook so parents can wire theme toggling without leaking state here. */
  onToggleTheme?: () => void;
  /** Called with plain (non-slash) text on submit — the "send a message" path. */
  onSend?: (text: string) => void;
}

const BASE_TOKENS = 512;
const CONTEXT_WINDOW = 200_000;

/** Toggle commands that open an inline picker when typed without a value. */
type PickerKind = "mode" | "model" | "effort";
const PICKER_VALUES: Record<PickerKind, readonly string[]> = {
  mode: MODES,
  model: MODELS,
  effort: EFFORTS,
};
const PICKER_COMMANDS: Record<string, PickerKind> = {
  "/mode": "mode",
  "/model": "model",
  "/effort": "effort",
};

/** Compact token count: 512 -> "512", 12345 -> "12k". */
const formatTokens = (n: number): string =>
  n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`;

/**
 * Compact floating harness, docked to the side of the screen (not a
 * full-width bar). Prompt + explicit [↵] submit + one-line status.
 * Owns the mode/model/effort state so slash commands and status
 * chip clicks drive the same values; a bare toggle command opens
 * an inline value picker.
 */
const HarnessInput = ({ onCommand, onToggleTheme, onSend }: HarnessInputProps) => {
  const [value, setValue] = useState<string>("");
  const [selected, setSelected] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [modeIdx, setModeIdx] = useState<number>(0);
  const [effortIdx, setEffortIdx] = useState<number>(1);
  const [modelIdx, setModelIdx] = useState<number>(0);

  const [picker, setPicker] = useState<PickerKind | null>(null);
  const [pickerSel, setPickerSel] = useState<number>(0);

  // Auto-focus so typing immediately lands in the harness.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Split "effort high" -> cmd="effort", args=["high"]; matching uses the word only.
  const { cmdPart, args } = useMemo(() => {
    const parts = value.startsWith("/") ? value.slice(1).trim().split(/\s+/) : [];
    return { cmdPart: parts[0] ?? "", args: parts.slice(1) };
  }, [value]);

  const matches = useMemo(
    () => (value.startsWith("/") ? matchCommands(cmdPart) : []),
    [value, cmdPart],
  );
  const showSuggestions = !picker && value.startsWith("/") && matches.length > 0;

  const currentIndex = (kind: PickerKind): number =>
    kind === "mode" ? modeIdx : kind === "model" ? modelIdx : effortIdx;

  const applyIndex = (kind: PickerKind, idx: number) => {
    if (kind === "mode") setModeIdx(idx);
    else if (kind === "model") setModelIdx(idx);
    else setEffortIdx(idx);
  };

  /** Executes a command by name; toggle commands take an optional exact value,
   * and fall back to opening the inline picker when none is given. */
  const execute = (name: string, extraArgs: string[] = []) => {
    const arg = (extraArgs[0] ?? "").toLowerCase();
    if (name === "/theme") {
      onToggleTheme?.();
    } else if (name === "/connect") {
      onCommand(name);
    } else if (PICKER_COMMANDS[name]) {
      const kind = PICKER_COMMANDS[name];
      const idx = PICKER_VALUES[kind].indexOf(arg);
      if (idx !== -1) {
        applyIndex(kind, idx);
      } else {
        setPickerSel(currentIndex(kind));
        setPicker(kind);
      }
    }
    setValue("");
    setSelected(0);
    inputRef.current?.focus();
  };

  const choosePicked = (idx: number) => {
    if (!picker) return;
    applyIndex(picker, idx);
    setPicker(null);
    inputRef.current?.focus();
  };

  /** Shared submit path for the [↵] button and the Enter key. */
  const submit = () => {
    if (picker) {
      choosePicked(pickerSel);
    } else if (showSuggestions) {
      execute("/" + cmdPart, args);
    } else if (value.trim()) {
      onSend?.(value.trim());
      setValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Global shortcuts (work regardless of picker/suggestion state):
    // Shift+Tab cycles mode; Shift+ArrowUp/Down cycle effort.
    if (e.shiftKey && e.key === "Tab") {
      e.preventDefault();
      setModeIdx((prev) => cycleIndex(MODES, prev));
      return;
    }
    if (e.shiftKey && e.key === "ArrowUp") {
      e.preventDefault();
      setEffortIdx((prev) => cycleIndex(EFFORTS, prev));
      return;
    }
    if (e.shiftKey && e.key === "ArrowDown") {
      e.preventDefault();
      setEffortIdx((prev) => cycleIndex(EFFORTS, prev));
      return;
    }

    if (picker) {
      const values = PICKER_VALUES[picker];
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setPickerSel((prev) => (prev + 1) % values.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setPickerSel((prev) => (prev - 1 + values.length) % values.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        choosePicked(pickerSel);
      } else if (e.key === "Escape") {
        setPicker(null);
      }
      return;
    }

    if (showSuggestions) {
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
      return;
    }

    // Plain text: Enter sends it as a message; Escape clears the draft.
    if (e.key === "Enter" && value.trim()) {
      e.preventDefault();
      onSend?.(value.trim());
      setValue("");
    } else if (e.key === "Escape") {
      setValue("");
    }
  };

  const usedTokens = BASE_TOKENS + estimateTokens(value);

  return (
    <section
      aria-label="command harness"
      className="fixed bottom-5 right-5 z-30 w-[22rem] max-w-[calc(100vw-2.5rem)] border-2 border-black bg-[color-mix(in_srgb,var(--accent-yellow)_14%,white)] shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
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
                className={`flex w-full items-center gap-2 px-3 py-1.5 text-left text-xs ${
                  i === selected ? "bg-green-100/60 text-green-900" : "text-black"
                }`}
              >
                <span className="font-bold">{cmd.name}</span>
                <span className="truncate text-gray-500">{cmd.description}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Inline value picker — opens for bare /mode, /model, /effort */}
      {picker && (
        <ul className="border-b border-gray-300">
          {PICKER_VALUES[picker].map((val, i) => {
            const isCurrent = i === currentIndex(picker);
            return (
              <li key={val}>
                <button
                  type="button"
                  onMouseEnter={() => setPickerSel(i)}
                  onClick={() => choosePicked(i)}
                  className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs ${
                    i === pickerSel ? "bg-green-100/60 text-green-900" : "text-black"
                  }`}
                >
                  <span className={isCurrent ? "font-bold" : ""}>{val}</span>
                  {isCurrent && <span className="text-[10px] text-gray-500">current</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {/* Prompt row */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span className="select-none text-sm text-[var(--accent-orange)]">❯</span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="/ command or message…"
          aria-label="harness input"
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          autoComplete="off"
          spellCheck={false}
        />
      </div>

      {/* Action + status row */}
      <div className="flex items-center gap-3 border-t border-gray-300 px-3 py-1.5 text-[11px] select-none">
        <button
          type="button"
          onClick={submit}
          title="Submit (Enter)"
          aria-label="submit"
          className="cursor-pointer border border-black bg-white px-1.5 py-0.5 font-bold hover:bg-green-100/60"
        >
          ↵
        </button>
        <button
          type="button"
          onClick={() => setModeIdx((prev) => cycleIndex(MODES, prev))}
          title="Mode (Shift+Tab)"
          className="cursor-pointer font-bold text-[var(--accent-purple)] hover:opacity-70"
        >
          ● {MODES[modeIdx]}
        </button>
        <button
          type="button"
          onClick={() => setModelIdx((prev) => cycleIndex(MODELS, prev))}
          title="Model (or /model)"
          className="cursor-pointer text-neutral-700 hover:opacity-70"
        >
          model: {MODELS[modelIdx]}
        </button>
        <button
          type="button"
          onClick={() => setEffortIdx((prev) => cycleIndex(EFFORTS, prev))}
          title="Effort (Shift+↑/↓)"
          className="cursor-pointer text-neutral-700 hover:opacity-70"
        >
          eff: {EFFORTS[effortIdx]}
        </button>
        <span className="ml-auto tabular-nums text-neutral-700">
          ctx: {formatTokens(usedTokens)}/{CONTEXT_WINDOW / 1000}k
        </span>
      </div>
    </section>
  );
};

export default HarnessInput;
