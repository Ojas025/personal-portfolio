type NavigationTarget = {
  tagName?: string;
  isContentEditable?: boolean;
} | null;

interface ProjectNavigationEvent {
  key: string;
  target: EventTarget | NavigationTarget;
  altKey?: boolean;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
}

const EDITABLE_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

const isNavigationTarget = (target: EventTarget | NavigationTarget): target is Exclude<NavigationTarget, null> =>
  typeof target === "object" &&
  target !== null &&
  ("tagName" in target || "isContentEditable" in target);

/** Arrow keys page projects only when they are not needed by an editable control. */
export const shouldHandleProjectNavigation = ({
  key,
  target,
  altKey = false,
  ctrlKey = false,
  metaKey = false,
  shiftKey = false,
}: ProjectNavigationEvent): boolean => {
  if (key !== "ArrowLeft" && key !== "ArrowRight") return false;
  if (altKey || ctrlKey || metaKey || shiftKey) return false;
  if (!isNavigationTarget(target)) return true;

  return !target.isContentEditable && !EDITABLE_TAGS.has(target.tagName ?? "");
};
