import { useState } from "react";
import type { Project } from "../../../content/portfolio";

// Remembers which entry (e.g. which extension tab) each project shows. Only the browser visual has several.
export function useEntries() {
  const [entries, setEntries] = useState<Record<string, number>>({});
  const entryOf = (project: Project) => entries[project.id] ?? 0;
  const setEntry = (project: Project) => (index: number) =>
    setEntries((current) => ({ ...current, [project.id]: index }));
  return { entryOf, setEntry };
}
