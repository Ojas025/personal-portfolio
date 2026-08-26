import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/content/projects";
import { hasTechIcon } from "../tech-icons";

describe("tech icon coverage", () => {
  it("maps every project technology to an intentional icon", () => {
    const tags = PROJECTS.flatMap((project) => project.tags);
    expect(tags.filter((tag) => !hasTechIcon(tag))).toEqual([]);
  });
});
