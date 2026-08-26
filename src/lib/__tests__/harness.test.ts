import { describe, it, expect } from "vitest";
import {
  HARNESS_COMMANDS,
  parseInput,
  matchCommands,
  estimateTokens,
  MODES,
  EFFORTS,
  MODELS,
  cycleIndex,
} from "../harness";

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

describe("toggle cycles", () => {
  it("expose plan/act modes and three effort levels", () => {
    expect(MODES).toContain("plan");
    expect(EFFORTS).toEqual(["low", "medium", "high"]);
    expect(MODELS.length).toBeGreaterThan(1);
  });
});

describe("cycleIndex", () => {
  it("jumps to the exact value when the arg is valid", () => {
    expect(cycleIndex(EFFORTS, 0, "high")).toBe(2);
  });
  it("ignores invalid args and advances instead", () => {
    expect(cycleIndex(MODES, 0, "bogus")).toBe(1);
  });
  it("wraps around at the end without an arg", () => {
    expect(cycleIndex(EFFORTS, 2)).toBe(0);
  });
});
