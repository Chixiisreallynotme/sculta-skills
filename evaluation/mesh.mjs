import { NodeIO } from '@gltf-transform/core';
import validator from 'gltf-validator';

const epsilon = 0.0001; // millimetres
const key = (point) => point.map((value) => Math.round(value / epsilon)).join(',');
const sub = (a, b) => a.map((n, i) => n - b[i]);
const dot = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

export async function readGlb(bytes) {
  const validation = await validator.validateBytes(bytes, {
    format: 'glb',
    externalResourceFunction: () => Promise.reject(new Error('External GLB resource')),
    severityOverrides: { ACCESSOR_INDEX_TRIANGLE_DEGENERATE: 0 },
  });
  if (validation.issues.numErrors) return { validation, meshes: [] };
  const root = (await new NodeIO().readBinary(bytes)).getRoot();
  const scene = root.getDefaultScene();
  if (!scene || root.listScenes().length !== 1 || root.listAnimations().length) {
    throw new Error('Expected a single static scene');
  }
  const meshes = [];
  for (const child of scene.listChildren()) {
    child.traverse((node) => {
      const mesh = node.getMesh();
      if (!mesh) return;
      const matrix = node.getWorldMatrix();
      const triangles = [];
      const colors = [];
      for (const primitive of mesh.listPrimitives()) {
        const position = primitive.getAttribute('POSITION');
        const indices = primitive.getIndices();
        const count = indices ? indices.getCount() : position?.getCount();
        if (!position || !count || count % 3 || primitive.getMode() !== 4
            || node.getSkin() || primitive.listTargets().length) {
          throw new Error('A static triangle mesh is required');
        }
        const material = primitive.getMaterial();
        colors.push(material?.getAlphaMode() === 'BLEND' || material?.getBaseColorTexture()
          ? null : material?.getBaseColorFactor() ?? [1, 1, 1, 1]);
        const transformed = [];
        for (let i = 0; i < count; i++) {
          const index = indices ? indices.getScalar(i) : i;
          if (!transformed[index]) {
            const [x, y, z] = position.getElement(index, []);
            const world = [0, 1, 2].map((j) =>
              x * matrix[j] + y * matrix[j + 4] + z * matrix[j + 8] + matrix[j + 12]);
            // GLB uses metres and Y-up. The brief uses millimetres and Z-up.
            transformed[index] = [world[0] * 1000, -world[2] * 1000, world[1] * 1000];
          }
          if (i % 3 === 0) triangles.push([]);
          triangles.at(-1).push(transformed[index]);
        }
      }
      meshes.push({ name: node.getName(), triangles, colors });
    });
  }
  return { validation, meshes };
}

export function bounds(points) {
  const min = Array(points[0].length).fill(Infinity);
  const max = Array(points[0].length).fill(-Infinity);
  for (const point of points) {
    for (const [i, value] of point.entries()) {
      min[i] = Math.min(min[i], value);
      max[i] = Math.max(max[i], value);
    }
  }
  return { min, max };
}

export function topology(triangles) {
  const vertices = new Set();
  const edges = new Map();
  const neighbors = triangles.map(() => []);
  let volume = 0;
  let degenerate = 0;
  for (const [face, triangle] of triangles.entries()) {
    const [a, b, c] = triangle;
    volume += dot(a, cross(b, c)) / 6;
    const ids = triangle.map(key);
    if (new Set(ids).size < 3 || Math.hypot(...cross(sub(b, a), sub(c, a))) <= 1e-8) {
      degenerate++;
    }
    for (let i = 0; i < 3; i++) {
      const start = ids[i];
      const end = ids[(i + 1) % 3];
      vertices.add(start);
      const edgeKey = [start, end].sort().join('|');
      if (!edges.has(edgeKey)) edges.set(edgeKey, []);
      edges.get(edgeKey).push({ face, direction: start < end ? 1 : -1 });
    }
  }
  let invalidEdges = 0;
  for (const uses of edges.values()) {
    if (uses.length !== 2 || uses[0].direction === uses[1].direction) {
      invalidEdges++;
      continue;
    }
    const a = uses[0].face;
    const b = uses[1].face;
    neighbors[a].push(b);
    neighbors[b].push(a);
  }
  const seen = new Set();
  let components = 0;
  for (let i = 0; i < triangles.length; i++) {
    if (seen.has(i)) continue;
    components++;
    const pending = [i];
    while (pending.length) {
      const face = pending.pop();
      if (seen.has(face)) continue;
      seen.add(face);
      pending.push(...neighbors[face]);
    }
  }
  const genus = (2 * components - vertices.size + edges.size - triangles.length) / 2;
  return { components, invalidEdges, degenerate, genus, volume };
}

export function section(triangles, z) {
  // Offset slices that coincide with a vertex within the test tolerance.
  const height = triangles.some((triangle) => triangle.some((p) => Math.abs(p[2] - z) < epsilon))
    ? z + 0.002 : z;
  const neighbors = new Map();
  const positions = new Map();
  for (const triangle of triangles) {
    const hits = [];
    for (let i = 0; i < 3; i++) {
      const a = triangle[i];
      const b = triangle[(i + 1) % 3];
      if ((a[2] > height) === (b[2] > height)) continue;
      const t = (height - a[2]) / (b[2] - a[2]);
      hits.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
    if (hits.length !== 2) continue;
    const ids = hits.map(key);
    if (ids[0] === ids[1]) continue;
    for (let i = 0; i < 2; i++) {
      positions.set(ids[i], hits[i]);
      if (!neighbors.has(ids[i])) neighbors.set(ids[i], new Set());
      neighbors.get(ids[i]).add(ids[1 - i]);
    }
  }
  if ([...neighbors.values()].some((edges) => edges.size !== 2)) {
    throw new Error(`Open or branching contours at Z=${z}`);
  }
  const loops = [];
  const remaining = new Set(positions.keys());
  while (remaining.size) {
    const start = remaining.values().next().value;
    const loop = [];
    let id = start;
    let previous;
    do {
      loop.push(positions.get(id));
      remaining.delete(id);
      const next = [...neighbors.get(id)].find((candidate) => candidate !== previous);
      previous = id;
      id = next;
    } while (id !== start);
    loops.push(loop);
  }
  return loops;
}

export function verticalHits(triangles, x, y) {
  const heights = [];
  for (const [a, b, c] of triangles) {
    const u = sub(b, a);
    const v = sub(c, a);
    const det = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(det) < 1e-9) continue;
    const s = ((x - a[0]) * v[1] - (y - a[1]) * v[0]) / det;
    const t = ((y - a[1]) * u[0] - (x - a[0]) * u[1]) / det;
    if (s >= -1e-8 && t >= -1e-8 && s + t <= 1 + 1e-8) {
      heights.push(a[2] + s * u[2] + t * v[2]);
    }
  }
  return heights.sort((a, b) => a - b).filter((z, i) => !i || z - heights[i - 1] > epsilon);
}

export function radialHits(loop, angle) {
  const dir = [Math.cos(angle), Math.sin(angle)];
  const hits = [];
  for (const [i, a] of loop.entries()) {
    const b = loop[(i + 1) % loop.length];
    const edge = sub(b, a);
    const det = dir[0] * edge[1] - dir[1] * edge[0];
    if (Math.abs(det) < 1e-9) continue;
    const t = (a[0] * dir[1] - a[1] * dir[0]) / det;
    const r = (a[0] * edge[1] - a[1] * edge[0]) / det;
    if (t >= -1e-8 && t <= 1 + 1e-8 && r > 0) hits.push(r);
  }
  return hits.sort((a, b) => a - b).filter((r, i) => !i || r - hits[i - 1] > epsilon);
}
