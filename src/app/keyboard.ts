import type { KeyboardEvent } from "react";

// Tab lists: arrow keys go to the next/previous tab (wrapping at the ends), Home/End to the first/last.
// Returns the index to select, or null when the key is not one of these.
export function nextTabIndex(key: string, current: number, count: number): number | null {
  const targets: Record<string, number> = {
    ArrowRight: current + 1,
    ArrowDown: current + 1,
    ArrowLeft: current - 1,
    ArrowUp: current - 1,
    Home: 0,
    End: count - 1,
  };
  if (!(key in targets)) return null;
  return (targets[key] + count) % count;
}

// Keyboard handler for a role="tablist": selects the next tab and moves focus to it.
export function onTabListKeyDown(
  event: KeyboardEvent<HTMLElement>,
  count: number,
  current: number,
  select: (index: number) => void,
) {
  const next = nextTabIndex(event.key, current, count);
  if (next === null) return;
  event.preventDefault();
  select(next);
  event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus();
}
