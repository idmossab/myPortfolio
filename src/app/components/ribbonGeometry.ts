import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";

export const TURN_DURATION_SECONDS = 25;
export const ANGULAR_SPEED = (Math.PI * 2) / TURN_DURATION_SECONDS;
export const PRESENTATION_TILT: [number, number, number] = [0.28, -0.18, -0.95];

/**
 * A solid, closed ribbon swept along an original trefoil centerline.
 * Orange and ivory are opposite physical faces, joined by thickness along both
 * edges. The full twist closes continuously; the hidden surfaces are designed,
 * not recovered from the reference PNG. No texture plane or tubular primitive.
 */
export function createRibbonGeometry(segments = 288, widthSegments = 10) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const stride = widthSegments + 1;
  const faceVertices = segments * stride;
  const thickness = 0.055;
  const tangent = new Vector3();
  const across = new Vector3();
  const normal = new Vector3();
  const point = new Vector3();

  for (let face = 0; face < 2; face++) {
    const side = face === 0 ? 1 : -1;
    for (let i = 0; i < segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const radius = 2 + 0.68 * Math.cos(3 * t);
      const radialDerivative = -2.04 * Math.sin(3 * t);
      point.set(
        radius * Math.cos(2 * t),
        radius * Math.sin(2 * t),
        0.94 * Math.sin(3 * t),
      );
      tangent
        .set(
          radialDerivative * Math.cos(2 * t) - 2 * radius * Math.sin(2 * t),
          radialDerivative * Math.sin(2 * t) + 2 * radius * Math.cos(2 * t),
          2.82 * Math.cos(3 * t),
        )
        .normalize();
      across.set(tangent.y, -tangent.x, 0).normalize();
      across.applyAxisAngle(tangent, t + 0.32 * Math.sin(3 * t) + 0.4);
      normal.crossVectors(tangent, across).normalize();
      const width = 1.38 * (1 + 0.07 * Math.cos(3 * t));
      for (let j = 0; j <= widthSegments; j++) {
        const v = (j / widthSegments) * 2 - 1;
        const crown = 0.055 * (1 - v * v);
        const height = crown + (side * thickness) / 2;
        positions.push(
          point.x + (across.x * width * v) / 2 + normal.x * height,
          point.y + (across.y * width * v) / 2 + normal.y * height,
          point.z + (across.z * width * v) / 2 + normal.z * height,
        );
        uvs.push(i / segments, j / widthSegments);
      }
    }
  }

  const geometry = new BufferGeometry();
  for (let face = 0; face < 2; face++) {
    const start = indices.length;
    const offset = face * faceVertices;
    for (let i = 0; i < segments; i++) {
      const next = (i + 1) % segments;
      for (let j = 0; j < widthSegments; j++) {
        const a = offset + i * stride + j;
        const b = offset + next * stride + j;
        const c = b + 1;
        const d = a + 1;
        if (face === 0) indices.push(a, b, c, a, c, d);
        else indices.push(a, c, b, a, d, c);
      }
    }
    geometry.addGroup(start, indices.length - start, face);
  }
  const edgeStart = indices.length;
  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    for (const j of [0, widthSegments]) {
      const a = i * stride + j;
      const b = next * stride + j;
      const c = b + faceVertices;
      const d = a + faceVertices;
      if (j === 0) indices.push(a, d, c, a, c, b);
      else indices.push(a, b, c, a, c, d);
    }
  }
  geometry.addGroup(edgeStart, indices.length - edgeStart, 2);
  // Center the actual solid before choosing its rotation axis and fit radius.
  const center = new Vector3();
  const bounds = {
    min: [Infinity, Infinity, Infinity],
    max: [-Infinity, -Infinity, -Infinity],
  };
  for (let i = 0; i < positions.length; i++) {
    const axis = i % 3;
    bounds.min[axis] = Math.min(bounds.min[axis], positions[i]);
    bounds.max[axis] = Math.max(bounds.max[axis], positions[i]);
  }
  center.set(
    ...(bounds.min.map((value, axis) => (value + bounds.max[axis]) / 2) as [
      number,
      number,
      number,
    ]),
  );
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] -= center.x;
    positions[i + 1] -= center.y;
    positions[i + 2] -= center.z;
  }
  let radiusSquared = 0;
  for (let i = 0; i < positions.length; i += 3) {
    radiusSquared = Math.max(
      radiusSquared,
      positions[i] ** 2 + positions[i + 1] ** 2 + positions[i + 2] ** 2,
    );
  }
  const scale = 2.4 / Math.sqrt(radiusSquared);
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(
      positions.map((v) => v * scale),
      3,
    ),
  );
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}
