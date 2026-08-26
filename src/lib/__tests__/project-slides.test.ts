import { describe, expect, it } from "vitest";
import { moveProjectSlide } from "../project-slides";

describe("moveProjectSlide", () => {
  it("moves forward and backward without leaving slide bounds", () => {
    expect(moveProjectSlide(0, 1, 5)).toBe(1);
    expect(moveProjectSlide(4, 1, 5)).toBe(4);
    expect(moveProjectSlide(0, -1, 5)).toBe(0);
  });
});
