import { describe, expect, it } from "vitest";
import { shouldHandleProjectNavigation } from "../project-navigation";

describe("shouldHandleProjectNavigation", () => {
  it("accepts unmodified left and right arrows outside editable controls", () => {
    expect(shouldHandleProjectNavigation({ key: "ArrowLeft", target: null })).toBe(true);
    expect(shouldHandleProjectNavigation({ key: "ArrowRight", target: null })).toBe(true);
  });

  it("does not steal arrows from inputs, textareas, selects, or editable content", () => {
    for (const target of [
      { tagName: "INPUT", isContentEditable: false },
      { tagName: "TEXTAREA", isContentEditable: false },
      { tagName: "SELECT", isContentEditable: false },
      { tagName: "DIV", isContentEditable: true },
    ]) {
      expect(shouldHandleProjectNavigation({ key: "ArrowRight", target })).toBe(false);
    }
  });

  it("ignores modified keys and non-navigation keys", () => {
    expect(shouldHandleProjectNavigation({ key: "ArrowLeft", target: null, altKey: true })).toBe(false);
    expect(shouldHandleProjectNavigation({ key: "Enter", target: null })).toBe(false);
  });
});
