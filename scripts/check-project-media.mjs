import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { ProjectDialog } = await server.ssrLoadModule(
    "/src/app/components/ProjectDialog.tsx",
  );
  const projects = (await server.ssrLoadModule("/src/content/i18n.ts")).dictionaries.en.projects;
  const render = (project) =>
    renderToStaticMarkup(
      createElement(ProjectDialog, { project, onClose: () => {} }),
    );
  for (const project of projects) {
    const html = render(project);
    assert.match(html, new RegExp(project.title));
    assert.doesNotMatch(html, /limitation|TODO/i, project.id);
  }
  const extensions = render(projects.find((p) => p.id === "extensions"));
  assert.match(extensions, /inspector-details\.png/);
  assert.match(extensions, /chromewebstore\.google\.com/);
  console.log(
    `PASS: ${projects.length} project dialogs render without limitation or TODO text; extensions show store screenshots.`,
  );
} finally {
  await server.close();
}
