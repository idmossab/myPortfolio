import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { Matrix4 } from "three";
import { createRibbonGeometry } from "../src/app/components/ribbonGeometry.ts";

const geometry = createRibbonGeometry();
try {
  const positions = geometry.attributes.position;
  const normals = geometry.attributes.normal;
  const indices = geometry.index.array;
  assert.ok(
    indices.length / 3 < 30000,
    "Geometry stays within a modest triangle budget",
  );
  const edges = new Map();
  for (let i = 0; i < indices.length; i += 3) {
    assert.equal(
      new Set(indices.slice(i, i + 3)).size,
      3,
      "No collapsed indexed faces",
    );
    for (const [a, b] of [
      [indices[i], indices[i + 1]],
      [indices[i + 1], indices[i + 2]],
      [indices[i + 2], indices[i]],
    ]) {
      const key = a < b ? `${a},${b}` : `${b},${a}`;
      const edge = edges.get(key) || { count: 0, winding: 0 };
      edge.count++;
      edge.winding += a < b ? 1 : -1;
      edges.set(key, edge);
    }
  }
  for (const edge of edges.values()) {
    assert.equal(
      edge.count,
      2,
      "The front, back, edges, and closing seam form a closed manifold",
    );
    assert.equal(edge.winding, 0, "Adjacent faces agree on outward winding");
  }
  for (let i = 0; i < positions.count; i++) {
    assert.ok(
      Math.hypot(positions.getX(i), positions.getY(i), positions.getZ(i)) <=
        2.40001,
      "Full rotation stays inside the chosen fit sphere",
    );
    assert.ok(
      Math.abs(
        Math.hypot(normals.getX(i), normals.getY(i), normals.getZ(i)) - 1,
      ) < 0.0001,
      "Surface normals are finite unit vectors",
    );
  }
  // Resolve Drei's pinned BVH dependency without assuming a flattened node_modules.
  const require = createRequire(import.meta.url);
  const fromDrei = createRequire(
    require.resolve("@react-three/drei/package.json"),
  );
  const { MeshBVH } = await import(fromDrei.resolve("three-mesh-bvh"));
  const bvh = new MeshBVH(geometry, { indirect: true });
  let intersections = 0;
  bvh.bvhcast(bvh, new Matrix4(), {
    intersectsTriangles: (a, b, ai, bi) => {
      const i = bvh.resolveTriangleIndex(ai),
        j = bvh.resolveTriangleIndex(bi);
      if (i >= j) return false;
      const av = [indices[i * 3], indices[i * 3 + 1], indices[i * 3 + 2]],
        bv = [indices[j * 3], indices[j * 3 + 1], indices[j * 3 + 2]];
      if (av.some((v) => bv.includes(v))) return false;
      if (a.intersectsTriangle(b)) intersections++;
      return false;
    },
  });
  assert.equal(intersections, 0, "Nonadjacent faces do not self-intersect");
  console.log(
    `PASS: closed, consistently wound solid; ${positions.count} vertices, ${indices.length / 3} triangles, no nonadjacent surface intersections.`,
  );
} finally {
  geometry.dispose();
}
