import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

// Phone only (mobile.css): content folds under a toggle. Wider screens hide the toggle and always show the content.
export function Collapse({
  id,
  label,
  meta,
  className = "",
  children,
}: {
  id: string;
  label: string;
  meta?: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`collapse ${open ? "is-open " : ""}${className}`}>
      <button type="button" className="collapse-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>
          {label}
          {meta && <small> · {meta}</small>}
        </span>
        <Plus size={20} aria-hidden="true" />
      </button>
      <div id={id} className="collapse-body">
        {children}
      </div>
    </div>
  );
}
