import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bounds, radialHits, readGlb, section, topology, verticalHits } from './mesh.mjs';

const near = (a, b, tol) => Number.isFinite(a) && Math.abs(a - b) <= tol + 1e-8;
const matches = (actual, expected, tolerance) =>
  actual.length === expected.length && actual.every((value, i) => near(value, expected[i], tolerance));
const polar = (radius, angle) => [radius * Math.cos(angle), radius * Math.sin(angle)];
const angles = Array.from({ length: 64 }, (_, i) => 2 * Math.PI * (i + 0.25) / 64);
const assert = (condition, message) => { if (!condition) throw new Error(message); };

function expectBounds(mesh, min, max, tolerance) {
  const actual = bounds(mesh.triangles.flat());
  assert(matches(actual.min, min, tolerance) && matches(actual.max, max, tolerance),
    `Bornes mesurées ${JSON.stringify(actual)}`);
  return actual;
}

function loopSize(loop) {
  const { min, max } = bounds(loop);
  return { min, max, width: max[0] - min[0], center: min.map((v, i) => (v + max[i]) / 2) };
}

function rectangle(loop, width, depth) {
  const { min, max } = bounds(loop);
  const half = [width / 2, depth / 2];
  assert(matches(min, half.map((value) => -value), 0.05) && matches(max, half, 0.05),
    `Contour rectangulaire hors cotes ${JSON.stringify({ min, max })}`);
  const aligned = loop.every((a, i) => {
    const b = loop[(i + 1) % loop.length];
    return half.some((value, axis) => [-value, value].some((side) =>
      near(a[axis], side, 0.05) && near(b[axis], side, 0.05)));
  });
  assert(aligned, 'Un segment du contour extérieur quitte les quatre côtés du rectangle');
}

function circle(loop, center, diameter, tolerance, centerTolerance = tolerance) {
  assert(loop, 'Contour circulaire absent');
  const { min, max, width, center: measured } = loopSize(loop);
  const height = max[1] - min[1];
  const points = loop.flatMap(([x, y], i) => {
    const [nx, ny] = loop[(i + 1) % loop.length];
    return [[x, y], [(x + nx) / 2, (y + ny) / 2]];
  });
  const radii = points.map(([x, y]) => Math.hypot(x - measured[0], y - measured[1]));
  const radiusError = Math.max(...radii.map((r) => Math.abs(r - diameter / 2)));
  const detail = { diameter: [width, height], center: measured, radiusError };
  assert(matches([width, height], [diameter, diameter], tolerance)
    && matches(measured, center, centerTolerance) && radiusError <= tolerance / 2,
  `Contour attendu Ø${diameter}, centre ${center}, mesuré ${JSON.stringify(detail)}`);
  return detail;
}

function expectRay(mesh, xy, expected, tolerance = 0.05) {
  const hits = verticalHits(mesh.triangles, ...xy);
  assert(matches(hits, expected, tolerance), `Rayon XY ${xy} → [${hits}], attendu [${expected}]`);
  return hits;
}

function plaque(check, mesh, transfer) {
  const [width, depth, thickness, radius] = transfer ? [48, 32, 5, 3] : [60, 36, 6, 4];
  const centers = transfer ? [[-13, -4], [11, 5]] : [[-20, 0], [20, 0]];
  const reach = transfer ? 20 : 26;
  check('enveloppe', () =>
    expectBounds(mesh, [-width / 2, -depth / 2, 0], [width / 2, depth / 2, thickness], 0.05));
  check('diamètres et centres à trois hauteurs', () => [0.25, thickness / 2, thickness - 0.25].map((z) => {
    const loops = section(mesh.triangles, z).map((loop) => ({ loop, ...loopSize(loop) }));
    loops.sort((a, b) => b.width - a.width);
    assert(loops.length === 3, `Z=${z}, ${loops.length} contours au lieu de 3`);
    rectangle(loops[0].loop, width, depth);
    const [left, right] = loops.slice(1).sort((a, b) => a.center[0] - b.center[0]);
    return { z, left: circle(left.loop, centers[0], radius * 2, 0.1),
      right: circle(right.loop, centers[1], radius * 2, 0.1) };
  }));
  check('débouchés', () => {
    for (const [x, y] of centers) {
      expectRay(mesh, [x, y], []);
      for (const angle of angles) {
        const [dx, dy] = polar(radius - 0.1, angle);
        expectRay(mesh, [x + dx, y + dy], []);
      }
    }
    return '130 rayons libres sur toute la hauteur';
  });
  check('épaisseur et volume', () => {
    const corners = [-1, 1].flatMap((x) => [-1, 1].map((y) =>
      [x * (width / 2 - 0.2), y * (depth / 2 - 0.2)]));
    const witnesses = [[0, 0], [0, 10], [-reach, 0], [reach, 0], ...corners]
      .map((xy) => expectRay(mesh, xy, [0, thickness]));
    const actual = topology(mesh.triangles).volume;
    const nominal = width * depth * thickness - 2 * Math.PI * radius ** 2 * thickness;
    assert(near(actual, nominal, nominal * 0.01), `Volume ${actual} attendu ${nominal} mm³`);
    return { witnesses, actual, nominal };
  });
}

function tour(check, mesh) {
  check('sol et hauteur', () => {
    const { min, max } = bounds(mesh.triangles.flat());
    assert(matches([min[2], max[2]], [0, 48], 0.1), `Altitudes mesurées ${[min[2], max[2]]}`);
    return [min[2], max[2]];
  });
  check('profil du socle, du fût et de la couronne', () =>
    [[3, 34], [6, 34], [10, 22], [22, 20], [34, 18], [41, 28]].map(([z, diameter]) => {
      const loops = section(mesh.triangles, z);
      assert(loops.length === 1, `Z=${z}, ${loops.length} contours au lieu de 1`);
      return { z, ...circle(loops[0], [0, 0], diameter, 0.3, 0.15) };
    }));
  check('quatre merlons et largeur des fentes', () => [43, 45, 47].map((z) => {
    const loops = section(mesh.triangles, z);
    assert(loops.length === 4, `Section haute avec ${loops.length} îlots`);
    const quadrants = new Set();
    for (const loop of loops) {
      const { min, max, center } = loopSize(loop);
      const signs = center.map(Math.sign);
      const inner = [0, 1].map((i) => signs[i] > 0 ? min[i] : max[i]);
      assert(matches(inner, signs.map((v) => v * 3), 0.2), `Bords intérieurs mesurés ${inner}`);
      for (let degrees = 16; degrees <= 74; degrees += 2) {
        const [x, y] = polar(1, degrees * Math.PI / 180);
        const hits = radialHits(loop, Math.atan2(signs[1] * y, signs[0] * x));
        assert(hits.length === 2 && near(hits[1], 14, 0.2),
          `Arc extérieur du merlon ${signs} en Z=${z}, rayon mesuré ${hits.at(-1)}`);
      }
      quadrants.add(signs.join(','));
    }
    assert(quadrants.size === 4, 'Un quadrant ne contient aucun merlon');
    return { z, quadrants: [...quadrants] };
  }));
  check('profondeur des fentes et dessus des merlons', () => {
    const slots = [[0, 0], [0, 8], [8, 0], [0, -8], [-8, 0]].map((xy) => expectRay(mesh, xy, [0, 42], 0.15));
    const tops = [[7, 7], [7, -7], [-7, 7], [-7, -7]].map((xy) => {
      const top = verticalHits(mesh.triangles, ...xy).at(-1);
      assert(near(top, 48, 0.15), `Sommet du merlon en XY ${xy} → ${top}`);
      return top;
    });
    return { slots, tops };
  });
}

function assemblage(check, socle, pion, extensions) {
  check('enveloppe du socle et sommet du pion', () => {
    const base = expectBounds(socle, [-18, -15, 0], [18, 15, 10], 0.05);
    const pin = expectBounds(pion, [-9, -9, 4], [9, 9, 15], 0.1);
    assert(near(pin.max[2], 15, 0.05), `Sommet mesuré ${pin.max[2]}`);
    return { base, pin };
  });
  check('fond et jeu axial', () => {
    const floor = [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]]
      .map((xy) => expectRay(socle, xy, [0, 3], 0.1));
    const pin = expectRay(pion, [0, 0], [4, 15], 0.1);
    const gaps = floor.map((hits) => pin[0] - hits[1]);
    assert(gaps.every((gap) => near(gap, 1, 0.1)), `Jeux axiaux mesurés ${gaps}`);
    return { floor, gaps };
  });
  check('alésage, alignement, diamètres et jeu radial', () => {
    const shoulder = section(pion.triangles, 12);
    assert(shoulder.length === 1, 'Section de l’épaulement irrégulière');
    circle(shoulder[0], [0, 0], 18, 0.15, 0.1);
    return [4.25, 7, 9.75].map((z) => {
      const base = section(socle.triangles, z).sort((a, b) => loopSize(a).width - loopSize(b).width);
      const stem = section(pion.triangles, z);
      assert(base.length === 2 && stem.length === 1, `Contours inattendus en Z=${z}`);
      rectangle(base[1], 36, 30);
      const bore = circle(base[0], [0, 0], 12, 0.15, 0.1);
      const shaft = circle(stem[0], [0, 0], 11, 0.15, 0.1);
      const gaps = angles.map((angle) => {
        const edge = radialHits(base[0], angle);
        const pin = radialHits(stem[0], angle);
        assert(edge.length === 1 && pin.length === 1, `Section radiale ambiguë en Z=${z}`);
        return edge[0] - pin[0];
      });
      assert(gaps.every((gap) => near(gap, 0.5, 0.1)),
        `Jeu radial Z=${z} entre ${Math.min(...gaps)} et ${Math.max(...gaps)} mm`);
      return { z, bore, shaft, gap: [Math.min(...gaps), Math.max(...gaps)] };
    });
  });
  check('contact de l’épaulement', () =>
    Array.from({ length: 8 }, (_, i) => {
      const xy = polar(7.5, Math.PI * i / 4);
      const base = expectRay(socle, xy, [0, 10]);
      const pin = expectRay(pion, xy, [10, 15]);
      assert(near(pin[0] - base[1], 0, 0.05), 'Appui décollé ou pénétrant');
      return pin[0] - base[1];
    }));
  check('couleurs distinctes et opaques', () => {
    assert(!extensions.includes('KHR_materials_transmission'),
      'Le GLB comprend un matériau transmissif');
    assert([socle, pion].every((mesh) =>
      mesh.colors.length && mesh.colors.every((rgba) => rgba?.[3] === 1)),
    'Couleur de base opaque manquante');
    const separation = Math.min(...socle.colors.flatMap((a) =>
      pion.colors.map((b) => Math.hypot(...a.slice(0, 3).map((v, i) => v - b[i])))));
    assert(separation > 0.1, `Distance entre couleurs ${separation}`);
    return separation;
  });
}

function supportBaseGeometry(base, drilled) {
  const box = expectBounds(base, [-32, -18, 0], [32, 18, 14], 0.05);
  for (const z of [1, 4, 8, 11, 13.5]) {
    const loops = section(base.triangles, z).sort((a, b) => loopSize(b).width - loopSize(a).width);
    assert(loops.length, `Contour d'embase absent en Z=${z}`);
    if (!drilled) assert(loops.length === 1, `Contour du brut en Z=${z}, trouvé ${loops.length}`);
    if (z < 10) rectangle(loops[0], 64, 36);
    else rectangle(loops[0].map(([x, y]) => [x - 16, y]), 32, 36);
  }
  for (const x of [-31, -1, 1, 31]) {
    for (const y of [-17, 0, 17]) expectRay(base, [x, y], [0, x < 0 ? 10 : 14]);
  }
  return box;
}

export async function verifySupportBlank(bytes) {
  const asset = await readGlb(bytes);
  const base = asset.meshes.find(({ name }) => name === 'embase');
  assert(base, 'Embase du brut absente ou export GLB invalide');
  return supportBaseGeometry(base, false);
}

function supportDouble(check, nodes, extensions) {
  const base = nodes.embase;
  const interfaces = [
    { name: 'pion_gauche', xy: [-15, -4], floor: 2, seat: 10, bottom: 3.2, top: 15,
      bore: 10, stem: 9, shoulder: 16, heights: [3.5, 6.5, 9.5] },
    { name: 'pion_droit', xy: [16, 5], floor: 5.5, seat: 14, bottom: 6.5, top: 18,
      bore: 13.5, stem: 12, shoulder: 20, heights: [7, 10.5, 13.5] },
  ];
  check('embase, plateaux et ressaut', () => supportBaseGeometry(base, true));
  for (const fit of interfaces) {
    const pin = nodes[fit.name];
    check(`${fit.name} · diamètres, coaxialité et jeu radial`, () => {
      for (const [x, y, z] of pin.triangles.flat()) {
        const radius = Math.hypot(x - fit.xy[0], y - fit.xy[1]);
        const maxRadius = (z < fit.seat - 0.001 ? fit.stem : fit.shoulder) / 2;
        assert(radius <= maxRadius + 0.125,
          `Rayon local ${radius} en Z=${z}, maximum nominal ${maxRadius} mm`);
      }
      const shoulder = section(pin.triangles, (fit.seat + fit.top) / 2);
      assert(shoulder.length === 1, 'Section de l’épaulement irrégulière');
      const cap = circle(shoulder[0], fit.xy, fit.shoulder, 0.15, 0.1);
      const sections = fit.heights.map((z) => {
        const inner = section(base.triangles, z).sort((a, b) => loopSize(b).width - loopSize(a).width);
        const expectedHoles = interfaces.filter((item) => item.floor < z && z < item.seat).length;
        assert(inner.length === expectedHoles + 1,
          `Z=${z}, ${inner.length} contours d’embase, attendu ${expectedHoles + 1}`);
        const distance = (loop) => Math.hypot(...loopSize(loop).center.map((value, i) => value - fit.xy[i]));
        const bore = inner.slice(1).sort((a, b) => distance(a) - distance(b))[0];
        const shaft = section(pin.triangles, z);
        assert(shaft.length === 1, `Z=${z}, ${shaft.length} contours de tige, attendu 1`);
        const boreSize = circle(bore, fit.xy, fit.bore, 0.15, 0.1);
        const stemSize = circle(shaft[0], fit.xy, fit.stem, 0.15, 0.1);
        const recenter = (loop) => loop.map(([x, y]) => [x - fit.xy[0], y - fit.xy[1]]);
        const aperture = recenter(bore);
        const shank = recenter(shaft[0]);
        const gaps = angles.map((angle) => {
          const outer = radialHits(aperture, angle);
          const inner = radialHits(shank, angle);
          assert(outer.length === 1 && inner.length === 1, `Z=${z}, section radiale ambiguë`);
          return outer[0] - inner[0];
        });
        const gap = [Math.min(...gaps), Math.max(...gaps)];
        const target = (fit.bore - fit.stem) / 2;
        assert(matches(gap, [target, target], 0.1), `Z=${z}, jeu radial ${gap} mm, attendu ${target}`);
        return { z, bore: boreSize, stem: stemSize, gap };
      });
      return { shoulder: cap, sections };
    });
    check(`${fit.name} · fond, jeu axial et sommet`, () => {
      const cap = bounds(pin.triangles.flat()).max[2];
      assert(near(cap, fit.top, 0.05), `Sommet mesuré ${cap}, attendu ${fit.top}`);
      const witnesses = [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]];
      return witnesses.map(([x, y]) => {
        const xy = [fit.xy[0] + x, fit.xy[1] + y];
        const floor = expectRay(base, xy, [0, fit.floor], 0.1)[1];
        const bottom = expectRay(pin, xy, [fit.bottom, fit.top], 0.1)[0];
        const gap = bottom - floor;
        assert(near(gap, fit.bottom - fit.floor, 0.1), `Jeu axial mesuré ${gap}`);
        return { xy, floor, gap };
      });
    });
    check(`${fit.name} · appui`, () => {
      const radius = (fit.bore + fit.shoulder) / 4;
      return Array.from({ length: 8 }, (_, i) => {
        const [dx, dy] = polar(radius, Math.PI * i / 4);
        const xy = [fit.xy[0] + dx, fit.xy[1] + dy];
        const seat = expectRay(base, xy, [0, fit.seat])[1];
        const foot = expectRay(pin, xy, [fit.seat, fit.top])[0];
        assert(near(foot - seat, 0, 0.05), `Appui en XY ${xy}, écart ${foot - seat}`);
        return foot - seat;
      });
    });
  }
  check('pions séparés', () => {
    const gap = bounds(nodes.pion_droit.triangles.flat()).min[0]
      - bounds(nodes.pion_gauche.triangles.flat()).max[0];
    assert(gap > 0, `Enveloppes des pions superposées en X ${gap}`);
    return gap;
  });
  check('trois couleurs distinctes et opaques', () => opaqueColors(nodes, extensions));
}

function opaqueColors(nodes, extensions) {
    assert(!extensions.includes('KHR_materials_transmission'), 'Le GLB comprend un matériau transmissif');
    const values = Object.values(nodes);
    for (const node of values) {
      assert(node.colors.length && node.colors.every((rgba) => rgba?.[3] === 1),
        `Couleur opaque manquante sur ${node.name}`);
      const first = node.colors[0];
      assert(node.colors.every((rgba) => matches(rgba, first, 1e-6)), `Couleur non uniforme sur ${node.name}`);
    }
    const distances = values.flatMap((node, i) => values.slice(i + 1).map((other) =>
      Math.hypot(...node.colors[0].slice(0, 3).map((v, j) => v - other.colors[0][j]))));
    assert(Math.min(...distances) > 0.1, `Couleurs trop proches ${distances}`);
    return distances;
}

function axisFaces(triangles, planes) {
  for (const triangle of triangles) {
    assert(planes.some((axisPlanes, axis) => axisPlanes.some((plane) =>
      triangle.every((point) => near(point[axis], plane, 0.05)))),
    `Face hors des plans du brief près de ${triangle[0]}`);
  }
}

function glissiere(check, nodes, extensions) {
  const { rail, curseur, butee } = nodes;
  const permute = (mesh, axes) => ({
    triangles: mesh.triangles.map((triangle) =>
      triangle.map((point) => axes.map((axis) => point[axis]))),
  });
  const [railY, sliderY, stopY] = [rail, curseur, butee].map((mesh) => permute(mesh, [0, 2, 1]));
  const [railX, sliderX, stopX] = [rail, curseur, butee].map((mesh) => permute(mesh, [1, 2, 0]));
  check('rail · enveloppe, faces et volume', () => {
    const box = expectBounds(rail, [-30, -15, 0], [30, 15, 10], 0.05);
    axisFaces(rail.triangles, [[-30, 30, 11.5, 20.5], [-15, 15, -8, 6, -5, 3], [0, 2, 4, 10]]);
    const volume = topology(rail.triangles).volume;
    assert(near(volume, 12816, 12816 * 0.005), `Volume de rail ${volume}, attendu 12816`);
    return { ...box, volume };
  });
  check('rail · rainure débouchante', () => {
    for (const z of [4.1, 7, 9.9]) {
      const tracks = section(rail.triangles, z).sort((a, b) => loopSize(a).center[1] - loopSize(b).center[1]);
      assert(tracks.length === 2, `Z=${z}, ${tracks.length} contours de flanc, attendu 2`);
      rectangle(tracks[0].map(([x, y]) => [x, y + 11.5]), 60, 7);
      rectangle(tracks[1].map(([x, y]) => [x, y - 10.5]), 60, 9);
    }
    for (const x of [-29.9, -15, 0, 10, 23, 29.9]) {
      expectRay(rail, [x, -1], [0, 4]);
      for (const z of [4.1, 7, 9.9]) expectRay(railY, [x, z], [-15, -8, 6, 15]);
    }
    return expectRay(railX, [-1, 7], []);
  });
  check('rail · logement à fond plein', () => {
    for (const z of [0.1, 1, 1.9]) {
      const loops = section(rail.triangles, z);
      assert(loops.length === 1, `Z=${z}, ${loops.length} contours sous le logement, attendu 1`);
      rectangle(loops[0], 60, 30);
    }
    for (const z of [2.1, 3, 3.9]) {
      const loops = section(rail.triangles, z).sort((a, b) => loopSize(b).width - loopSize(a).width);
      assert(loops.length === 2, `Z=${z}, ${loops.length} contours au logement, attendu 2`);
      rectangle(loops[0], 60, 30);
      rectangle(loops[1].map(([x, y]) => [x - 16, y + 1]), 9, 8);
    }
    for (const x of [11.6, 16, 20.4]) {
      for (const y of [-4.9, -1, 2.9]) expectRay(rail, [x, y], [0, 2]);
      expectRay(railY, [x, 3], [-15, -5, 3, 15]);
    }
    for (const y of [-4.9, -1, 2.9]) expectRay(railX, [y, 3], [-30, 11.5, 20.5, 30]);
    return expectRay(railX, [-1, 1.9], [-30, 30]);
  });
  for (const [mesh, min, max, target] of [
    [curseur, [-18, -7.4, 4], [12, 5.6, 9], 1950],
    [butee, [12, -4.75, 2], [20, 2.75, 8], 360],
  ]) {
    check(`${mesh.name} · enveloppe, faces et volume`, () => {
      const box = expectBounds(mesh, min, max, 0.05);
      axisFaces(mesh.triangles, min.map((v, i) => [v, max[i]]));
      const volume = topology(mesh.triangles).volume;
      assert(near(volume, target, target * 0.005), `Volume ${volume}, attendu ${target}`);
      return { ...box, volume };
    });
  }
  check('curseur · jeux latéraux', () => [-17, 0, 11].flatMap((x) =>
    [4.1, 6, 8.9].map((z) => {
      const channel = expectRay(railY, [x, z], [-15, -8, 6, 15]);
      const slider = expectRay(sliderY, [x, z], [-7.4, 5.6]);
      const gaps = [slider[0] - channel[1], channel[2] - slider[1]];
      assert(matches(gaps, [0.6, 0.4], 0.05), `Jeux du curseur en X/Z ${x},${z} : ${gaps}`);
      return gaps;
    })));
  check('butée · jeux du logement', () => [2.1, 3, 3.9].map((z) => {
    const pocketX = expectRay(railX, [-1, z], [-30, 11.5, 20.5, 30]);
    const pocketY = expectRay(railY, [16, z], [-15, -5, 3, 15]);
    const sx = expectRay(stopX, [-1, z], [12, 20]);
    const sy = expectRay(stopY, [16, z], [-4.75, 2.75]);
    const gaps = [sx[0] - pocketX[1], pocketX[2] - sx[1], sy[0] - pocketY[1], pocketY[2] - sy[1]];
    assert(matches(gaps, [0.5, 0.5, 0.25, 0.25], 0.05), `Jeux de la butée en Z=${z} : ${gaps}`);
    return gaps;
  }));
  check('appui rail–curseur', () => [-17, 0, 11].flatMap((x) =>
    [-6, -1, 5].map((y) => verifyContact(
      expectRay(rail, [x, y], [0, 4])[1], expectRay(curseur, [x, y], [4, 9])[0],
    ))));
  check('appui rail–butée', () => [12.5, 16, 19.5].flatMap((x) =>
    [-4, -1, 2].map((y) => verifyContact(
      expectRay(rail, [x, y], [0, 2])[1], expectRay(butee, [x, y], [2, 8])[0],
    ))));
  check('appui curseur–butée', () => [-4, -1, 2].flatMap((y) =>
    [4.2, 6, 7.8].map((z) => verifyContact(
      expectRay(sliderX, [y, z], [-18, 12])[1], expectRay(stopX, [y, z], [12, 20])[0],
    ))));
  check('trois couleurs distinctes et opaques', () => opaqueColors(nodes, extensions));
}

function verifyContact(support, part) {
  const gap = part - support;
  assert(near(gap, 0, 0.05), `Écart ou pénétration à l’appui de ${gap} mm`);
  return gap;
}

function borneJeu(check, nodes, extensions) {
  const cm = (mesh, axes = [0, 1, 2]) => ({
    ...mesh,
    triangles: mesh.triangles.map((triangle) =>
      triangle.map((vertex) => axes.map((axis) => vertex[axis] / 10))),
  });
  const socle = cm(nodes.socle);
  const coque = cm(nodes.coque);
  const ecran = cm(nodes.ecran);
  const voyant = cm(nodes.voyant);
  const shellY = cm(nodes.coque, [0, 2, 1]);
  const panelsY = [nodes.ecran, nodes.voyant].map((mesh) => cm(mesh, [0, 2, 1]));
  const bodySection = (z) => section(nodes.coque.triangles, z * 10)
    .map((loop) => loop.map((point) => point.map((value) => value / 10)));
  const inRange = (value, min, max) => value >= min - 1e-4 && value <= max + 1e-4;
  const depthBounds = (mesh) => bounds(mesh.triangles.flat());
  check('socle · empreinte, centrage et hauteur', () => {
    const box = depthBounds(socle);
    const [width, depth] = box.max.map((value, i) => value - box.min[i]);
    const center = box.min.slice(0, 2).map((value, i) => (value + box.max[i]) / 2);
    assert(matches([width, depth], [64, 54], 2) && matches(center, [0, 0], 1)
      && matches([box.min[2], box.max[2]], [0, 12], 0.5), `Socle mesuré ${JSON.stringify(box)} cm`);
    return box;
  });
  check('coque · profil et hauteur', () => {
    const box = depthBounds(coque);
    assert(matches([box.min[2], box.max[2]], [12, 110], 0.5), `Coque mesurée ${JSON.stringify(box)} cm`);
    return [[35, 28, 40], [90, 52, 58]].map(([z, min, max]) => {
      const loops = bodySection(z);
      assert(loops.length === 1, `Z=${z}, profil à ${loops.length} contours`);
      const profile = loopSize(loops[0]);
      assert(inRange(profile.width, min, max) && near(profile.center[0], 0, 1)
        && matches([profile.min[1], profile.max[1]], [-15, 15], 0.5),
      `Profil coque à Z=${z} : largeur ${profile.width}, XY ${JSON.stringify(profile)} cm`);
      return { z, ...profile };
    });
  });
  for (const [mesh, minimum, maximum] of [
    [ecran, [-19, -17, 72], [19, -15, 98]],
    [voyant, [-8, -17, 61], [8, -15, 65]],
  ]) {
    check(`${mesh.name} · taille et position en façade`, () => {
      const box = depthBounds(mesh);
      assert([0, 1, 2].every((axis) => near(box.min[axis], minimum[axis], axis === 1 ? 0.5 : 1)
        && near(box.max[axis], maximum[axis], axis === 1 ? 0.5 : 1)),
      `${mesh.name} mesuré ${JSON.stringify(box)} cm`);
      return box;
    });
  }
  check('marge autour de l’écran et séparation du voyant', () => {
    const screen = depthBounds(ecran);
    const signal = depthBounds(voyant);
    const panelGap = screen.min[2] - signal.max[2];
    assert(panelGap >= 5, `Séparation écran–voyant ${panelGap} cm`);
    const margins = [74, 85, 96].map((z) => {
      const base = bodySection(z);
      assert(base.length === 1, `Contour écran–coque absent ou multiple en Z=${z}`);
      const { min, max } = bounds(base[0]);
      const sides = [screen.min[0] - min[0], max[0] - screen.max[0]];
      assert(sides.every((value) => value >= 1), `Marge en Z=${z} : ${sides} cm`);
      return sides;
    });
    const cap = depthBounds(coque).max[2] - screen.max[2];
    assert(cap >= 1, `Marge au-dessus de l’écran ${cap} cm`);
    return { panelGap, margins, cap };
  });
  function faceGap(a, b, xy, axis, expected) {
    const front = verticalHits(a.triangles, ...xy);
    const back = verticalHits(b.triangles, ...xy);
    const faces = [front.at(-1), back[0]];
    const gap = faces[1] - faces[0];
    // Les positions GLB flottantes peuvent excéder la cote limite de quelques unités du dernier bit.
    assert(front.length === 2 && back.length === 2 && near(gap, 0, 0.25 + 1e-5)
      && matches(faces, [expected, expected], 0.5),
    `Appui suivant ${axis} au témoin ${xy} : faces ${JSON.stringify(faces)}, attendu ${expected} cm`);
    return gap;
  }
  function panelWitnesses(panel, width, heights) {
    const box = depthBounds(panel);
    const span = [0, 1].map((axis) => [box.min[axis] + 0.5, box.max[axis] - 0.5]);
    const vertices = shellY.triangles.flat().filter(([x, z, y]) =>
      x >= box.min[0] - 1 && x <= box.max[0] + 1
      && z >= box.min[1] - 1 && z <= box.max[1] + 1 && y < -9);
    const axes = span.map(([low, high], axis) => {
      const positions = [...new Set([low, high, ...vertices.map((point) =>
        Math.round(point[axis] * 1000) / 1000).filter((value) => value > low && value < high)])].sort((a, b) => a - b);
      if (positions.length > 26) {
        return Array.from({ length: 25 }, (_, i) => low + (high - low) * (i + 0.5) / 25);
      }
      return positions.slice(1).map((value, i) => (value + positions[i]) / 2);
    });
    const fixed = [-width, 0, width].flatMap((x) => heights.map((z) => [x, z]));
    const adaptive = axes[0].flatMap((x) => axes[1].map((z) => [x, z]));
    return { fixed, adaptive };
  }
  check('appui coque–socle', () => [[0, 0], [-5, 0], [5, 0], [0, -5], [0, 5]]
    .map((point) => faceGap(socle, coque, point, 'Z', 12)));
  for (const [panel, width, heights] of [[panelsY[0], 12, [75, 85, 95]], [panelsY[1], 4, [62, 63, 64]]]) {
    check(`appui ${panel.name}–coque`, () => {
      const { fixed, adaptive } = panelWitnesses(panel, width, heights);
      const gaps = fixed.map((point) => faceGap(panel, shellY, point, 'Y', -15));
      for (const point of adaptive) {
        const panelFaces = verticalHits(panel.triangles, ...point);
        if (panelFaces.length !== 2) continue;
        const shellFaces = verticalHits(shellY.triangles, ...point);
        if (shellFaces.length) {
          const penetration = panelFaces[1] - shellFaces[0];
          assert(penetration <= 0.25 + 1e-5,
            `Pénétration de ${penetration} cm au témoin X/Z ${point}`);
        }
        if (near(panelFaces[1], -15, 0.1)) gaps.push(faceGap(panel, shellY, point, 'Y', -15));
      }
      return gaps;
    });
  }
  check('budget de triangles du GLB', () => {
    const total = Object.values(nodes).reduce((sum, mesh) => sum + mesh.triangles.length, 0);
    assert(total <= 1000, `Budget dépassé : ${total} triangles`);
    return total;
  });
  check('matériaux opaques et contraste fonctionnel', () => {
    assert(!extensions.includes('KHR_materials_transmission'), 'Le GLB comprend un matériau transmissif');
    const colors = {};
    for (const mesh of Object.values(nodes)) {
      assert(mesh.colors.length && mesh.colors.every((rgba) => rgba?.[3] === 1),
        `Couleur opaque manquante sur ${mesh.name}`);
      colors[mesh.name] = mesh.colors[0].slice(0, 3);
      assert(mesh.colors.every((rgba) => matches(rgba.slice(0, 3), colors[mesh.name], 1e-6)),
        `Couleur non uniforme sur ${mesh.name}`);
    }
    const srgb = (color) => color.map((v) =>
      v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
    const [sr, sg, sb] = srgb(colors.socle);
    const [cr, cg, cb] = srgb(colors.coque);
    const [er, eg, eb] = srgb(colors.ecran);
    const [vr, vg, vb] = srgb(colors.voyant);
    const families = {
      socle: Math.max(sr, sg, sb) <= 0.42 && sb >= sr && sg >= sr - 0.05,
      coque: Math.max(cr, cg, cb) <= 0.48 && cg - cr >= 0.035 && cb - cr >= 0.035,
      ecran: eg >= 0.55 && eb >= 0.55 && eg - er >= 0.15 && eb - er >= 0.15,
      voyant: vr >= 0.55 && vg >= 0.20 && vr - vg >= 0.05 && vg - vb >= 0.10,
    };
    const luminance = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const contrast = (luminance(colors.ecran) + 0.05) / (luminance(colors.coque) + 0.05);
    assert(Object.values(families).every(Boolean) && contrast >= 2,
      `Familles ${JSON.stringify(families)}, contraste écran/coque ${contrast}, couleurs ${JSON.stringify(colors)}`);
    return { colors, contrast };
  });
}

export async function verify(id, bytes) {
  if (!['plaque', 'tour', 'assemblage', 'transfert', 'support-double', 'glissiere', 'borne-jeu'].includes(id)) {
    throw new Error(`Brief inconnu ${id}`);
  }
  const plate = id === 'plaque' || id === 'transfert';
  const checks = [];
  function check(name, run) {
    try {
      checks.push({ name, pass: true, measured: run() });
    } catch (error) {
      checks.push({ name, pass: false, blocker: error.message });
    }
  }
  let asset;
  try {
    asset = await readGlb(bytes);
    check('GLB Khronos', () => {
      const { numErrors, numWarnings, messages } = asset.validation.issues;
      assert(numErrors === 0, messages.map(({ code }) => code).join(', '));
      return { numErrors, numWarnings, messages };
    });
  } catch (error) {
    checks.push({ name: 'lecture GLB', pass: false, blocker: String(error) });
  }
  if (checks.every(({ pass }) => pass)) {
    const { meshes } = asset;
    const names = meshes.map(({ name }) => name).sort();
    const assembly = id === 'assemblage';
    const double = id === 'support-double';
    const sliding = id === 'glissiere';
    const videoGame = id === 'borne-jeu';
    const expected = { assemblage: 'pion,socle', 'support-double': 'embase,pion_droit,pion_gauche',
      glissiere: 'butee,curseur,rail', 'borne-jeu': 'coque,ecran,socle,voyant' }[id];
    check('nœuds de maillage', () => {
      assert(expected ? names.join(',') === expected : names.length === 1,
        `Nœuds obtenus [${names}]`);
      return names;
    });
    for (const mesh of meshes) {
      check(`topologie ${mesh.name}`, () => {
        const t = topology(mesh.triangles);
        assert(t.components === 1 && !t.invalidEdges && !t.degenerate
          && t.volume > 0 && t.genus === (plate ? 2 : 0), JSON.stringify(t));
        return t;
      });
    }
    if (checks.find(({ name }) => name === 'nœuds de maillage').pass) {
      if (plate) plaque(check, meshes[0], id === 'transfert');
      if (id === 'tour') tour(check, meshes[0]);
      if (expected) {
        const nodes = Object.fromEntries(meshes.map((mesh) => [mesh.name, mesh]));
        const extensions = asset.validation.info.extensionsUsed ?? [];
        if (double) supportDouble(check, nodes, extensions);
        if (assembly) assemblage(check, nodes.socle, nodes.pion, extensions);
        if (sliding) glissiere(check, nodes, extensions);
        if (videoGame) borneJeu(check, nodes, extensions);
      }
    }
  }
  return { id, pass: checks.every(({ pass }) => pass), checks };
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  try {
    const result = await verify(process.argv[2], await readFile(process.argv[3]));
    console.log(JSON.stringify(result, null, 2));
    if (!result.pass) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
