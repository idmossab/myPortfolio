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
  const { projects } = await server.ssrLoadModule("/src/content/portfolio.ts");
  const radio = projects.find((project) => project.id === "radio");
  const render = (project) =>
    renderToStaticMarkup(
      createElement(ProjectDialog, { project, onClose: () => {} }),
    );
  assert.match(
    render(radio),
    /Actual screenshot from the product’s store listing/,
  );
  const direct = {
    ...radio,
    id: "owner-supplied",
    media: {
      ...radio.media,
      caption: "Screenshot supplied by Mossab.",
      source: undefined,
    },
  };
  assert.match(render(direct), /Screenshot supplied by Mossab/);
  assert.doesNotMatch(render(direct), /store listing/);
  const uncaptioned = {
    ...direct,
    media: { ...direct.media, caption: undefined },
  };
  assert.doesNotMatch(render(uncaptioned), /<figcaption/);
  console.log(
    "PASS: store, directly supplied, and uncaptioned images keep accurate per-project attribution.",
  );
} finally {
  await server.close();
}
