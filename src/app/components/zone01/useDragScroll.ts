import { useRef, type MouseEvent, type PointerEvent } from "react";

// Lets a mouse drag a horizontal track sideways (touch screens already swipe natively).
// `onRelease` runs after a real drag (not after a plain click), e.g. to snap to the nearest card.
export function useDragScroll(onRelease: () => void) {
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.x;
    // Only a move of more than 5px counts as a drag; smaller moves are still a click.
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      event.currentTarget.classList.add("is-dragging");
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (d.moved) event.currentTarget.scrollLeft = d.left - dx;
  };

  const endDrag = (event: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved) {
      drag.current = null;
      return;
    }
    event.currentTarget.classList.remove("is-dragging");
    onRelease();
    window.setTimeout(() => (drag.current = null), 0); // keep "dragging" until the click below has been swallowed
  };

  // Releasing the mouse after a drag also fires a click on the card underneath: ignore that click.
  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (drag.current?.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return {
    isDragging: () => !!drag.current?.moved,
    handlers: { onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag, onClickCapture },
  };
}
