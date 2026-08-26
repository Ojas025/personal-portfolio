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
