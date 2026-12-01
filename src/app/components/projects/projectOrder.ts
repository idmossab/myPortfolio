import type { Project } from "../../../content/portfolio";
import { dictionaries } from "../../../content/i18n";

// Opens a project's detail panel.
export type OpenProject = (project: Project) => void;

// Projects have the same order in every language, so the English list is the reference.
const order = dictionaries.en.projects.map((p) => p.id);

export const projectCount = order.length;

// Entry number within section 02, e.g. "2.1" for the first project.
export const entryNumber = (project: Project) => `2.${order.indexOf(project.id) + 1}`;
