import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

// Right-hand panel in the style of the project panel (native <dialog>: focus trap and Escape).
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
  useEffect(() => {
    if (!open) return dialog.current?.close();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = old;
    };
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className={`project-dialog side-panel ${className}`}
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
          <div className="dialog-header">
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
