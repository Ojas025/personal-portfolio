"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

export interface PanelAction {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
}

export interface CommandPanelProps {
  open: boolean;
  onClose: () => void;
  actions: PanelAction[];
}

/**
 * opencode-style command panel: filterable list of toggle actions.
 * WHY a panel instead of icon buttons: discoverable keyboard-first control
 * surface that scales as actions grow (routes, sections) without UI clutter.
 */
const CommandPanel = ({ open, onClose, actions }: CommandPanelProps) => {
  const [query, setQuery] = useState<string>("");
  const [selected, setSelected] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Case-insensitive substring filter over labels/hints; resets selection each keystroke.
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || (a.hint ?? "").toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      // Focus after mount so the filter input is immediately typeable.
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  if (!open) return null;

  const execute = (action: PanelAction) => {
    action.run();
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selected]) execute(filtered[selected]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="command panel"
        className="w-full max-w-xl border-2 border-black bg-white shadow-lg dark:border-white/20 dark:bg-neutral-900"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Type a command… (/projects, theme, connect)"
          aria-label="filter commands"
          className="w-full border-b border-gray-300 bg-transparent px-4 py-3 font-mono text-sm outline-none placeholder:text-gray-400 dark:border-white/20 dark:text-gray-100"
          autoComplete="off"
          spellCheck={false}
        />
        <ul className="max-h-72 overflow-y-auto">
          {filtered.map((action, i) => (
            <li key={action.id}>
              <button
                type="button"
                onMouseEnter={() => setSelected(i)}
                onClick={() => execute(action)}
                className={`flex w-full items-center justify-between px-4 py-2 text-left font-mono text-sm ${
                  i === selected
                    ? "bg-green-100/60 text-green-900"
                    : "text-black dark:text-gray-200"
                }`}
              >
                <span>{action.label}</span>
                {action.hint && (
                  <span className="text-xs text-gray-500">{action.hint}</span>
                )}
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-3 font-mono text-sm text-gray-400">
              No matching commands
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default CommandPanel;
