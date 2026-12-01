// Distance in pixels from one card to the next in a horizontal carousel track
// (1 when there are fewer than two cards, so dividing by it is always safe).
export function cardStep(track: HTMLElement | null): number {
  const cards = track?.children;
  if (!cards || cards.length < 2) return 1;
  return (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
}
