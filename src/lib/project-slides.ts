/** Moves a project carousel index while keeping it within available slides. */
export function moveProjectSlide(current: number, direction: -1 | 1, total: number): number {
  return Math.max(0, Math.min(total - 1, current + direction));
}
