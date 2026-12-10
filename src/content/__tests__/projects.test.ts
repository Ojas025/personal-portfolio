import { describe, expect, it } from "vitest";
import { PROJECTS } from "../projects";

const EXPECTED_SLUGS = [
  "vouch-ai",
  "flyt-ops",
  "luna-iris",
  "sovereign",
  "almostgpt",
  "neural-style-transfer",
  "qwen25-coder",
  "auto-annotator",
  "listenwithme",
  "alumni-portal",
];

describe("portfolio projects", () => {
  it("contains the complete curated project inventory", () => {
    expect(PROJECTS.map((project) => project.slug)).toEqual(EXPECTED_SLUGS);
  });

  it("gives every project recruiter-readable content and a source link", () => {
    for (const project of PROJECTS) {
      expect(project.description.length).toBeGreaterThan(45);
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);
      expect(project.tags.length).toBeGreaterThanOrEqual(3);
      expect(project.github).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("uses the correct listenwithme repository", () => {
    expect(PROJECTS.find((project) => project.slug === "listenwithme")?.github).toBe(
      "https://github.com/Ojas025/listenwithme",
    );
  });

  it("curates featured projects and media links", () => {
    expect(PROJECTS.filter((project) => project.featured).map((project) => project.slug)).toEqual([
      "vouch-ai",
      "flyt-ops",
      "luna-iris",
      "neural-style-transfer",
    ]);
    expect(PROJECTS.find((project) => project.slug === "vouch-ai")?.demo).toBe(
      "https://vouch-ai.pages.dev/",
    );
    expect(PROJECTS.find((project) => project.slug === "flyt-ops")?.architecture).toBe(
      "/projects/flyt-ops/architecture.png",
    );
  });
});
