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
