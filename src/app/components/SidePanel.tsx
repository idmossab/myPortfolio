import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { X } from "lucide-react";

const SHEET = "(max-width: 767px)"; // phones: a bottom sheet instead of a right-hand panel

// Right-hand panel for the project and product details (native <dialog>: focus trap and Escape).
// On phones it is a bottom sheet at 55%; dragging its top bar up expands it, down shrinks or closes it.
export function SidePanel({
  open,
  onClose,
  className,
  labelledBy,
  kicker,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  className: string;
  labelledBy: string;
  kicker: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dragStart = useRef<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!open) return dialog.current?.close();
    setExpanded(false);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = old;
    };
  }, [open]);

  // Dragging only from the top bar, so it never competes with scrolling the content.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!matchMedia(SHEET).matches || (event.target as Element).closest("button")) return;
    dragStart.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = dialog.current;
    if (dragStart.current === null || !el) return;
    el.style.transition = "none";
    el.style.transform = `translateY(${Math.max(0, event.clientY - dragStart.current)}px)`;
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const el = dialog.current;
    if (dragStart.current === null || !el) return;
    const dy = event.clientY - dragStart.current;
    dragStart.current = null;
    el.style.transition = "";
    el.style.transform = "";
    if (dy < -40) setExpanded(true);
    else if (dy > 60) {
      if (expanded) setExpanded(false);
      else el.close();
    }
  };

  return (
    <dialog
      ref={dialog}
      className={`project-dialog is-sheet ${className}${expanded ? " is-expanded" : ""}`}
      aria-labelledby={labelledBy}
      onClose={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      {open && (
        <div className="project-dialog-inner">
          <div
            className="dialog-header"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <span>{kicker}</span>
            <button
              className="dialog-close"
              onClick={() => dialog.current?.close()}
              aria-label={closeLabel}
              autoFocus
            >
              <X size={24} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
