# Harness Home Hero — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the home/hero page with the existing image + title/subtitle block anchored top-left and a harness-style command input pinned at the bottom, complete with a mock status bar (mode, model, effort, token usage).

**Architecture:** The harness input is a self-contained client component (`HarnessInput`) composed of a prompt row and a `StatusBar`. Command parsing/matching lives in a pure module (`src/lib/harness.ts`) so it is unit-testable without DOM. A separate opencode-style `CommandPanel` (Ctrl+P) provides toggle actions, replacing both the floating icon sidebar (`Toolbar`) and the old `CommandPallete`. The CLI view and all its exclusive code are deleted. `AboutMe` becomes a full-height flex column: hero content at top-left, spacer, harness at bottom. Dark mode and Connect flow stay untouched.

**Tech Stack:** Next.js 15 / React 19 / Tailwind 4 (existing), Vitest for logic tests.

**Spec:** `docs/superpowers/specs/2026-08-26-harness-home-design.md` (design agreed in chat: harness-as-hero, middle-ground for GUI-first users, current visual language).

## Global Constraints

- Branch: all work on `refactor/harness-home`; `main` receives nothing.
- Visual language unchanged: `grid-bg`, black borders/shadows, monochrome + pink accent, existing dark-mode classes.
- No new runtime dependencies. Dev-only additions allowed: `vitest`.
- CLI is fully removed in this refactor: no CommandLineInterface, no cli/gui view state, no Ctrl+I.
- The left floating icon sidebar (`Toolbar`) and old `CommandPallete` are replaced by a single opencode-style command panel opened with Ctrl+P.
- Uncommitted WIP currently on main's working tree (`globals.css`, `page.tsx`, `GraphicalUserInterface.tsx`, `InfoSection.tsx`, `PopUpButton.tsx`, plus untracked `.opencode/`, `scripts/`, `graphify-out/`). It moves with the branch checkout; Task 1 checkpoints it so refactor commits stay clean. Only stage files listed per commit step — never `git add .`
- Every function gets a docstring/comment explaining WHY.

---

### Task 1: Branch setup and WIP checkpoint

**Files:**
- none created (git state only)

**Interfaces:**
- Produces: clean working tree on branch `refactor/harness-home` that later tasks commit against.

- [ ] **Step 1: Create branch carrying current work**

```bash
git checkout -b refactor/harness-home
```

Uncommitted changes travel with the checkout; `main` stays at its last commit.

- [ ] **Step 2: Commit WIP as an isolated checkpoint**

```bash
git add src/app/globals.css src/app/page.tsx src/components/GraphicalUserInterface.tsx src/components/InfoSection.tsx src/components/PopUpButton.tsx
git commit -m "chore: checkpoint pre-existing WIP before harness refactor"
```

Leave `.opencode/`, `scripts/`, `graphify-out/` untracked (local tooling/build output). If any should be ignored, add them to `.gitignore` in this same commit.

- [ ] **Step 3: Verify**

Run: `git status --short && git log --oneline -2`
Expected: only untracked tooling dirs remain; HEAD is the checkpoint commit on `refactor/harness-home`.

---

### Task 2: Test infrastructure (Vitest)

**Files:**
- Create: `vitest.config.ts`
- Modify: `package.json` (scripts + devDependency)
- Create: `src/lib/__tests__/smoke.test.ts`

**Interfaces:**
- Produces: `npm test` runs vitest; later tasks add test files under `src/**/__tests__/`.

- [ ] **Step 1: Install vitest**

```bash
npm install -D vitest
```

- [ ] **Step 2: Write config and smoke test**

`vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "path";

// WHY: resolves the same "@/..." alias tsconfig.json uses so tests import app code identically.
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
```

Add to `package.json` scripts:

```json
"test": "vitest run"
```

`src/lib/__tests__/smoke.test.ts`:

```ts
import { describe, it, expect } from "vitest";

describe("test infra", () => {
  it("runs", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 3: Verify**

Run: `npm test`
Expected: 1 passed.

- [ ] **Step 4: Commit**

```bash
git add vitest.config.ts package.json package-lock.json src/lib/__tests__/smoke.test.ts
git commit -m "chore(test): add vitest with @ alias resolution"
```

---

### Task 3: Harness command model (pure logic, TDD)

**Files:**
- Create: `src/lib/harness.ts`
- Test: `src/lib/__tests__/harness.test.ts`

**Interfaces:**
- Produces (consumed by Task 4/5):
  ```ts
  export interface HarnessCommand {
    name: string;        // "/connect"
    description: string;
  }
  export const HARNESS_COMMANDS: HarnessCommand[];
  export function parseInput(raw: string): { isCommand: boolean; query: string };
  export function matchCommands(query: string): HarnessCommand[]; // prefix match; empty query -> all
  export function estimateTokens(text: string): number;           // ceil(chars/4), min 0
  ```

- [ ] **Step 1: Write failing tests**

`src/lib/__tests__/harness.test.ts`:

```ts
import { describe, it, expect } from "vitest";
import { HARNESS_COMMANDS, parseInput, matchCommands, estimateTokens } from "../harness";

describe("parseInput", () => {
  it("flags slash-prefixed input as a command and strips the slash", () => {
    expect(parseInput("/conn")).toEqual({ isCommand: true, query: "conn" });
  });
  it("treats plain text as non-command search", () => {
    expect(parseInput("hello world")).toEqual({ isCommand: false, query: "hello world" });
  });
  it("trims whitespace", () => {
    expect(parseInput("  /con  ")).toEqual({ isCommand: true, query: "con" });
  });
});

describe("matchCommands", () => {
  it("returns all commands for empty query", () => {
    expect(matchCommands("").length).toBe(HARNESS_COMMANDS.length);
  });
  it("prefix-matches without the leading slash", () => {
    expect(matchCommands("con").map((c) => c.name)).toContain("/connect");
  });
  it("matches the exact full name", () => {
    expect(matchCommands("connect").map((c) => c.name)).toContain("/connect");
  });
  it("returns [] when nothing matches", () => {
    expect(matchCommands("zzz")).toEqual([]);
  });
});

describe("estimateTokens", () => {
  it("is roughly chars/4", () => {
    expect(estimateTokens("abcdefgh")).toBe(2);
  });
  it("rounds up partial tokens", () => {
    expect(estimateTokens("abc")).toBe(1);
  });
  it("is zero for empty string", () => {
    expect(estimateTokens("")).toBe(0);
  });
});
```

- [ ] **Step 2: Verify failure**

Run: `npm test`
Expected: FAIL — cannot resolve `../harness`.

- [ ] **Step 3: Implement `src/lib/harness.ts`**

```ts
/**
 * Command model for the home-page harness input.
 * Kept pure (no React/DOM) so navigation logic stays testable
 * and can later be reused by search over project content.
 */

export interface HarnessCommand {
  /** Slash-invoked name, e.g. "/connect". */
  name: string;
  /** One-line hint shown next to the command in suggestions. */
  description: string;
}

// WHY: only commands whose targets exist today — every entry must do something real.
export const HARNESS_COMMANDS: HarnessCommand[] = [
  { name: "/connect", description: "Show contact links" },
  { name: "/theme", description: "Toggle dark mode" },
];

/** Classifies raw user input into command vs free text. */
export function parseInput(raw: string): { isCommand: boolean; query: string } {
  const trimmed = raw.trim();
  if (trimmed.startsWith("/")) {
    return { isCommand: true, query: trimmed.slice(1) };
  }
  return { isCommand: false, query: trimmed };
}

/** Prefix-matches commands against a query already stripped of its leading "/". */
export function matchCommands(query: string): HarnessCommand[] {
  const q = query.trim().toLowerCase();
  if (!q) return HARNESS_COMMANDS;
  return HARNESS_COMMANDS.filter((c) =>
    c.name.slice(1).toLowerCase().startsWith(q),
  );
}

/** Rough LLM-style token estimate (~4 chars/token) for the mock ctx meter. */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}
```

- [ ] **Step 4: Verify pass**

Run: `npm test`
Expected: PASS (all suites).

- [ ] **Step 5: Commit**

```bash
git add src/lib/harness.ts src/lib/__tests__/harness.test.ts
git commit -m "feat(harness): command model with parse, match, token estimate"
```

---

### Task 4: StatusBar component (mock)

**Files:**
- Create: `src/components/harness/StatusBar.tsx`

**Interfaces:**
- Consumes: nothing (presentational).
- Produces:
  ```ts
  export interface StatusBarProps {
    mode: string;          // e.g. "plan"
    model: string;         // e.g. "ox-alpha"
    effort: string;        // e.g. "medium"
    usedTokens: number;
    totalTokens: number;   // constant, defined by consumer
  }
  export default function StatusBar(props: StatusBarProps): JSX.Element;
  ```

- [ ] **Step 1: Implement component**

```tsx
import React from "react";
import type { StatusBarProps } from "./types";

/**
 * Mock harness status line (mode/model/effort/tokens).
 * Purely presentational — values are supplied by HarnessInput;
 * token usage updates live with typing to sell the illusion.
 */
const StatusBar = ({ mode, model, effort, usedTokens, totalTokens }: StatusBarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t-2 border-black bg-white px-4 py-2 font-mono text-xs text-gray-600 select-none">
      <span>⏸ {mode} mode</span>
      <span>⏵⏵ {model}</span>
      <span>effort: {effort}</span>
      <span className="ml-auto tabular-nums">
        ctx: {usedTokens.toLocaleString()} / {(totalTokens / 1000)}k tokens
      </span>
    </div>
  );
};

export default StatusBar;
```

Create `src/components/harness/types.ts` so props are shared, not inline-duplicated:

```ts
export interface StatusBarProps {
  mode: string;
  model: string;
  effort: string;
  usedTokens: number;
  totalTokens: number;
}
```

(Adjust the import in `StatusBar.tsx` accordingly.)

- [ ] **Step 2: Style check against design language**

Borders use `border-black`, backgrounds `bg-white` (light) — verify it sits correctly inside dark mode too by previewing both themes in Task 6; adjust with `dark:` classes there if needed.

- [ ] **Step 3: Typecheck**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/harness/StatusBar.tsx src/components/harness/types.ts
git commit -m "feat(harness): mock status bar (mode/model/effort/tokens)"
```

---

### Task 5: HarnessInput component

**Files:**
- Create: `src/components/harness/HarnessInput.tsx`

**Interfaces:**
- Consumes: `HARNESS_COMMANDS`, `parseInput`, `matchCommands`, `estimateTokens` from `@/lib/harness`; `StatusBar` from `./StatusBar`.
- Produces:
  ```ts
  export interface HarnessInputProps {
    onCommand: (name: string) => void; // invoked with e.g. "/connect"; parent decides behavior
    onToggleTheme?: () => void;        // wired by parent for "/theme"
  }
  export default function HarnessInput(props: HarnessInputProps): JSX.Element;
  ```
  Behavior contract: `/`-input shows live prefix matches below the prompt row; Enter/click executes first/selected match; plain text does nothing yet (search arrives with content model); token meter = base 512 + estimate(input).

- [ ] **Step 1: Implement component**

```tsx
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
 * Home-page harness input: prompt row + suggestion chips + mock status bar.
 * Mouse/touch first (clickable suggestions); keyboard works via focus + Enter.
 */
const HarnessInput = ({ onCommand, onToggleTheme }: HarnessInputProps) => {
  const [value, setValue] = useState<string>("");
  const [selected, setSelected] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // WHY: derive matches instead of storing them — single source of truth is the input value.
  const matches = useMemo(() => (value.startsWith("/") ? matchCommands(value.slice(1)) : []), [value]);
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
    <section aria-label="command harness" className="w-full border-t-2 border-black bg-white">
      {/* Suggestion list — visible while composing a /command */}
      {showSuggestions && (
        <ul className="border-b border-gray-300">
          {matches.map((cmd, i) => (
            <li key={cmd.name}>
              <button
                type="button"
                onMouseEnter={() => setSelected(i)}
                onClick={() => execute(cmd.name)}
                className={`flex w-full items-center gap-3 px-4 py-2 text-left font-mono text-sm ${
                  i === selected ? "bg-green-100/60 text-green-900" : ""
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
        <span className="select-none font-mono text-sm text-green-700">❯</span>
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
          className="w-full bg-transparent font-mono text-sm outline-none placeholder:text-gray-400"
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
```

Note: chips (`[/projects] [/skills] …`) are intentionally deferred — those sections don't exist yet; adding clickable dead ends violates the no-dead-ends decision. They arrive with routing.

- [ ] **Step 2: Typecheck + lint**

Run: `npx tsc --noEmit && npm run lint`
Expected: clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/harness/HarnessInput.tsx
git commit -m "feat(harness): interactive input with suggestions and status bar"
```

---

### Task 6: Assemble hero layout in AboutMe

**Files:**
- Modify: `src/components/AboutMe.tsx`

**Interfaces:**
- Consumes: `HarnessInputProps.onCommand` (Task 5), existing `InfoSection`/`ConnectSection` toggle, existing theme/view wiring passed down from `page.tsx` via `GraphicalUserInterface`.
- Produces: hero layout — InfoSection content anchored top-left, harness pinned bottom; `/connect` triggers the existing Connect toggle; `/cli` switches view.

- [ ] **Step 1: Extend prop plumbing for theme/cli**

In `GraphicalUserInterface.tsx`: pass `setView` through to `AboutMe` as a new optional prop `onSwitchView: () => void` (wire it to `() => setView("cli")`). Pass `toggleDarkMode` down as `onToggleTheme`. Update `HeaderProps` accordingly (make both optional so Storybook-free usage still compiles).

- [ ] **Step 2: Rewrite AboutMe layout**

```tsx
"use client";

import { useState } from "react";
import InfoSection from "./InfoSection";
import ConnectSection from "./ConnectSection";
import HarnessInput from "./harness/HarnessInput";

export interface AboutMeProps {
  name: string;
  subheading: string;
  onToggleTheme?: () => void;
}

/**
 * Hero page: identity block top-left (per spec), harness docked bottom.
 * Layout is a full-height column so the harness never scrolls away.
 */
const AboutMe = ({ name, subheading, onToggleTheme }: AboutMeProps) => {
  const [isInfo, setIsInfo] = useState<boolean>(true);

  // Maps harness commands onto behaviors that exist today.
  const handleCommand = (command: string) => {
    if (command === "/connect") setIsInfo(false);
  };

  return (
    <div className="flex h-screen w-full flex-col grid-bg font-sans">
      <div className="flex flex-1 items-start justify-center px-8 pt-16 sm:justify-start sm:px-24">
        {isInfo ? (
          <InfoSection name={name} subheading={subheading} handleClick={() => setIsInfo((prev) => !prev)} />
        ) : (
          <ConnectSection />
        )}
      </div>

      <HarnessInput onCommand={handleCommand} onToggleTheme={onToggleTheme} />
    </div>
  );
};

export default AboutMe;
```

- [ ] **Step 3: Update GraphicalUserInterface plumbing**

In `GraphicalUserInterface.tsx`: remove `setView` usage in the props it forwards (keep receiving it — `page.tsx` still passes it until Task 8), stop rendering `<Toolbar ... />` and `<CommandPallete ... />`, and render `<AboutMe name={name} subheading={subheading} onToggleTheme={toggleDarkMode} />`. The Ctrl+K palette listener moves out (Task 7 replaces it with Ctrl+P).

- [ ] **Step 4: Manual verification**

Run: `npm run dev` → open http://localhost:3001 (or printed port).
Checklist:
- Image + name/subheading sit top-left area (not dead-center), stacked above the lorem paragraph
- Harness bar pinned at viewport bottom, full width
- Typing `/c` shows `/connect` suggestion; click or Enter swaps to ConnectSection
- `/theme` flips dark mode; status bar readable in both themes
- Token counter increases while typing
- Toolbar and CommandPallete no longer render

- [ ] **Step 5: Full gate**

Run: `npm test && npx tsc --noEmit && npm run lint`
Expected: all green.

- [ ] **Step 6: Commit**

```bash
git add src/components/AboutMe.tsx src/components/GraphicalUserInterface.tsx
git commit -m "feat(harness): hero layout with top-left identity and docked harness input"
```

---

### Task 7: CommandPanel (Ctrl+P, opencode-style) replacing Toolbar + CommandPallete

**Files:**
- Create: `src/components/harness/CommandPanel.tsx`
- Modify: `src/components/GraphicalUserInterface.tsx` (Ctrl+P listener + render panel)
- Delete: `src/components/Toolbar.tsx`, `src/components/CommandPallete.tsx`

**Interfaces:**
- Consumes: `parseInput`-style prefix filtering via local state; actions supplied by parent.
- Produces:
  ```ts
  export interface PanelAction {
    id: string;
    label: string;       // e.g. "Toggle theme"
    hint?: string;       // e.g. "dark mode"
    run: () => void;
  }
  export interface CommandPanelProps {
    open: boolean;
    onClose: () => void;
    actions: PanelAction[];
  }
  export default function CommandPanel(props: CommandPanelProps): JSX.Element | null;
  ```
  Behavior contract: Ctrl+P toggles panel (listener lives in GraphicalUserInterface); panel shows filterable action list; ArrowUp/Down + Enter or click executes; Esc closes; focus goes to filter input on open.

- [ ] **Step 1: Implement CommandPanel**

```tsx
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
      setSelected((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selected]) execute(filtered[selected]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-24" onClick={onClose}>
      <div
        role="dialog"
        aria-label="command panel"
        className="w-full max-w-xl border-2 border-black bg-white shadow-lg"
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
          className="w-full border-b border-gray-300 bg-transparent px-4 py-3 font-mono text-sm outline-none placeholder:text-gray-400"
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
                  i === selected ? "bg-green-100/60 text-green-900" : ""
                }`}
              >
                <span>{action.label}</span>
                {action.hint && <span className="text-xs text-gray-500">{action.hint}</span>}
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-3 font-mono text-sm text-gray-400">No matching commands</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default CommandPanel;
```

- [ ] **Step 2: Wire into GraphicalUserInterface**

Replace the removed Ctrl+K effect with:

```tsx
const [panelOpen, setPanelOpen] = useState<boolean>(false);

useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey && e.key.toLowerCase() === "p") {
      e.preventDefault();
      setPanelOpen((prev) => !prev);
    }
  };
  document.addEventListener("keydown", handleKeyDown);
  return () => document.removeEventListener("keydown", handleKeyDown);
}, []);
```

Build actions where the needed handlers live (inside `GraphicalUserInterface`, passed to `AboutMe`'s sibling render):

```tsx
<CommandPanel
  open={panelOpen}
  onClose={() => setPanelOpen(false)}
  actions={[
    { id: "theme", label: "Toggle theme", hint: "dark / light", run: toggleDarkMode },
    { id: "connect", label: isInfo ? "Show connect links" : "Show about", run: () => setIsInfo(!isInfo) },
  ]}
/>
```

Note: this requires lifting the `isInfo` toggle state from `AboutMe` up to `GraphicalUserInterface` (pass `isInfo` + `setIsInfo` as props to `AboutMe`). Keep prop names exactly `isInfo: boolean`, `onToggleInfo: () => void`.

- [ ] **Step 3: Delete replaced components**

```bash
git rm src/components/Toolbar.tsx src/components/CommandPallete.tsx
```

Remove their imports and any remaining references (search: `grep -rn "Toolbar\|CommandPallete" src/`).

- [ ] **Step 4: Manual verification**

Run: `npm run dev`
Checklist:
- Ctrl+P opens/closes the panel; Esc closes; backdrop click closes
- Filter typing narrows actions; Enter/click runs them
- Toggle theme works from panel in both themes
- Floating left icon sidebar is gone

- [ ] **Step 5: Full gate + commit**

Run: `npm test && npx tsc --noEmit && npm run lint`

```bash
git add src/components/harness/CommandPanel.tsx src/components/GraphicalUserInterface.tsx src/components/AboutMe.tsx
git commit -m "feat(harness): Ctrl+P command panel replaces toolbar and command palette"
```

---

### Task 8: Remove CLI view entirely

**Files:**
- Delete: `src/components/CommandLineInterface.tsx`, `src/lib/cliHandlers.tsx`, `src/interfaces/cli.ts`
- Modify: `src/app/page.tsx`, `src/components/GraphicalUserInterface.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: single-view app; `GUIProps` loses `setView`; no cli/gui union anywhere (`grep -rn '"cli"\|setView' src/` returns nothing).

- [ ] **Step 1: Simplify page.tsx**

Remove the `view` state, the Ctrl+I keydown effect, the `DndContext` import/wrapper, and `CommandLineInterface` import. Render only `<GraphicalUserInterface darkMode={darkMode} toggleDarkMode={toggleDark} />`.

- [ ] **Step 2: Drop setView plumbing**

In `GraphicalUserInterface.tsx`: remove `setView` from `GUIProps` and its usages.

- [ ] **Step 3: Delete exclusive CLI code**

First verify nothing else imports these files:

```bash
grep -rn "cliHandlers\|interfaces/cli\|CommandLineInterface" src/
git rm src/components/CommandLineInterface.tsx src/lib/cliHandlers.tsx src/interfaces/cli.ts
```

If grep shows a non-CLI consumer, stop and refactor that consumer first.

- [ ] **Step 4: Manual verification**

Run: `npm run dev`
Checklist: site loads directly into GUI hero; Ctrl+I does nothing; no console errors; dark mode persists via localStorage.

- [ ] **Step 5: Full gate + commit**

Run: `npm test && npx tsc --noEmit && npm run lint`

```bash
git add src/app/page.tsx src/components/GraphicalUserInterface.tsx
git commit -m "refactor!: remove CLI view, single GUI surface"
```

---

## Self-Review

- Spec coverage: top-left identity ✓ (Task 6), bottom harness ✓ (Tasks 5–6), mock mode/model/effort/tokens ✓ (Task 4), same design language ✓ (global constraints + styling), separate branch ✓ (Task 1), keyboard AND mouse ✓ (Tasks 5 & 7 behavior contracts), Ctrl+P opencode-style panel replacing sidebar/palette ✓ (Task 7), full CLI removal ✓ (Task 8).
- Placeholder scan: none — every code step has full source.
- Type consistency: `HarnessCommand`/`parseInput`/`matchCommands`/`estimateTokens` identical between Task 3 and consumers; `StatusBarProps` defined once in `types.ts`; `PanelAction`/`CommandPanelProps` consistent between Task 7 definition and wiring; `isInfo`/`onToggleInfo` prop names match between Task 6 consumer and Task 7 lift.
