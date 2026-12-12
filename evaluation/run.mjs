import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { verify, verifySupportBlank } from './verify.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const cli = resolve(dirname(require.resolve('sculta-3d')), '../bin/sculta.mjs');
const fixtures = {
  plaque: ['sculta-dimensioned-part', { plaque: [[-30, -18, 0], [30, 18, 6]] }],
  tour: ['sculta-silhouette', { tour: [[-17, -17, 0], [17, 17, 48]] }],
  assemblage: ['sculta-assembly', {
    socle: [[-18, -15, 0], [18, 15, 10]], pion: [[-9, -9, 4], [9, 9, 15]],
  }],
  'support-double': ['sculta-assembly', {
    embase: [[-32, -18, 0], [32, 18, 14]],
    pion_gauche: [[-23, -12, 3.2], [-7, 4, 15]],
    pion_droit: [[6, -5, 6.5], [26, 15, 18]],
  }],
};

function sculta(...args) {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8', timeout: 20_000 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Sculta (${result.status}) ${result.stderr || result.stdout}`);
  return result.stdout.trim();
}

function stage(report, expected) {
  if (Object.keys(report.parts).sort().join() !== Object.keys(expected).sort().join()) {
    throw new Error('Unexpected stock solid names or count');
  }
  for (const [part, [min, max]] of Object.entries(expected)) {
    const p = report.parts[part];
    if (!p.watertight || p.non_manifold_edges || p.components !== 1 || p.genus !== 0
        || ![...p.bbox_min, ...p.bbox_max].every((v, i) => Math.abs(v - [...min, ...max][i]) <= 0.05)) {
      throw new Error(`Stock solid failed acceptance criteria ${part}`);
    }
  }
}

function inspectObservation(id, observation) {
  const { parts, lint } = observation;
  const contacts = lint?.contacts ?? [];
  const expectedGenus = id === 'plaque' || id === 'transfert' ? 2 : 0;
  const pieceCount = { assemblage: 2, 'support-double': 3, glissiere: 3, 'borne-jeu': 4 }[id] ?? 1;
  if (Object.keys(parts).length !== pieceCount
      || Object.values(parts).some((part) => !part.watertight || !part.consistent_winding
        || part.non_manifold_edges || part.non_manifold_verts || part.boundary_edges
        || part.degenerate_faces || part.components !== 1 || part.genus !== expectedGenus
        || !(part.signed_volume > 0))) {
    throw new Error('Sculta invariants failed acceptance criteria');
  }
  if (id === 'assemblage' && !(
    contacts.length === 1 && contacts[0].kind === 'FlushContact'
    && [contacts[0].a, contacts[0].b].sort().join(',') === 'pion,socle'
  )) throw new Error(`Missing Sculta contact or collision ${JSON.stringify(contacts)}`);
  const expectedContacts = {
    'support-double': 'embase,pion_droit|embase,pion_gauche',
    glissiere: 'butee,curseur|butee,rail|curseur,rail',
  }[id];
  if (expectedContacts) {
    const flush = contacts.filter(({ kind }) => kind === 'FlushContact')
      .map(({ a, b }) => [a, b].sort().join(',')).sort();
    if (flush.join('|') !== expectedContacts
        || contacts.some(({ kind }) => kind !== 'FlushContact')) {
      throw new Error(`Expected contacts ${expectedContacts}, observed Sculta contacts ${JSON.stringify(contacts)}`);
    }
  }
}

async function run(id, directory, candidate, version) {
  const output = join(directory, id);
  await mkdir(output);
  const [skill, expected] = fixtures[id] ?? [];
  const input = candidate || join(root, 'skills', skill, 'examples', `${id}.sculta`);
  const code = await readFile(input, 'utf8');
  const source = join(output, 'source.sculta');
  await writeFile(source, code);
  let step = 'stock geometry';
  const result = { id, version, pass: false };
  try {
    if (!candidate) {
      const base = join(output, 'base.sculta');
      const [baseCode, detail] = code.split(/^# detail\s*$/m);
      if (!detail) throw new Error('Missing # detail marker');
      const baseQueries = id === 'support-double' ? '\nfeatures(embase)\nsection(embase,12)\n' : '';
      await writeFile(base, baseCode + baseQueries);
      const baseExport = join(output, 'base.glb');
      const flags = id === 'support-double' ? ['--scene', '--out', baseExport] : [];
      const observation = JSON.parse(sculta('eval', '--strict', '--json', ...flags, base));
      await writeFile(join(output, 'base.json'), JSON.stringify(observation, null, 2));
      stage(observation, expected);
      if (id === 'support-double') {
        const measured = await verifySupportBlank(await readFile(baseExport));
        await writeFile(join(output, 'base-mesures.json'), JSON.stringify(measured, null, 2));
      }
    }
    step = 'Sculta evaluation and export';
    const glb = join(output, 'model.glb');
    const png = join(output, 'quad.png');
    const observation = JSON.parse(sculta(
      'eval', '--strict', '--critique', '--json', '--scene',
      '--out', glb, '--render', png, '--view', 'quad', source,
    ));
    await writeFile(join(output, 'sculta.json'), JSON.stringify(observation, null, 2));
    step = 'Sculta invariants';
    try {
      inspectObservation(id, observation);
    } catch (error) {
      result.scultaBlocker = error.message;
    }
    step = 'independent validation';
    result.export = await verify(id, await readFile(glb));
    step = 'previews';
    const views = ['quad', 'front', 'top', 'iso'];
    for (const view of views) {
      const path = join(output, `${view}.png`);
      if (view !== 'quad') sculta('render', '--scene', '--size', '512', '--view', view, '--out', path, source);
      const image = await readFile(path);
      if (image.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' || image.length < 500) {
        throw new Error(`PNG ${view} could not be read`);
      }
    }
    result.views = views;
    result.pass = result.export.pass && !result.scultaBlocker;
  } catch (error) {
    result.blocker = { step, message: error.message };
  }
  await writeFile(join(output, 'result.json'), JSON.stringify(result, null, 2) + '\n');
  return result;
}

try {
  const [selection = 'all', out, supplied, ...extra] = process.argv.slice(2);
  const ids = selection === 'all' ? Object.keys(fixtures) : [selection];
  const valid = ids.every((id) => Object.hasOwn(fixtures, id)
    || (['transfert', 'glissiere', 'borne-jeu'].includes(id) && supplied));
  if (extra.length || !valid || (supplied && selection === 'all')) {
    throw new Error('Usage npm run eval -- [all|plaque|tour|assemblage|transfert|support-double|glissiere|borne-jeu] [new-output-directory] [candidate.sculta]');
  }
  const version = sculta('--version');
  const directory = resolve(out ?? join(root, 'evaluation', 'runs', String(Date.now())));
  await mkdir(dirname(directory), { recursive: true });
  await mkdir(directory); // A new directory prevents stale outputs from affecting the run.
  const results = [];
  for (const id of ids) {
    const result = await run(id, directory, supplied && resolve(supplied), version);
    const failures = result.export?.checks.filter((check) => !check.pass) ?? [];
    console.log(JSON.stringify({ id, pass: result.pass, blocker: result.blocker, scultaBlocker: result.scultaBlocker, failures }));
    results.push(result);
  }
  console.log(directory);
  if (results.some((result) => !result.pass)) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
