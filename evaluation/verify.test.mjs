import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtemp, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { verify, verifySupportBlank } from './verify.mjs';

const require = createRequire(import.meta.url);
const cli = resolve(dirname(require.resolve('sculta-3d')), '../bin/sculta.mjs');
const read = (id, asset) => readFile(new URL(`./results/reference/${id}/${asset}`, import.meta.url));

async function exportModel(code, scene = true) {
  const directory = await mkdtemp(join(tmpdir(), 'sculta-skills-'));
  try {
    const source = join(directory, 'source.sculta');
    const model = join(directory, 'model.glb');
    await writeFile(source, code);
    const command = spawnSync(process.execPath, [
      cli, 'eval', '--strict', ...(scene ? ['--scene'] : []), '--out', model, source,
    ], { encoding: 'utf8', timeout: 20_000 });
    assert.equal(command.status, 0, command.stderr || command.stdout);
    return await readFile(model);
  } finally {
    // Remove only the two temporary files and the directory created by mkdtemp.
    await rm(join(directory, 'source.sculta'), { force: true });
    await rm(join(directory, 'model.glb'), { force: true });
    await rmdir(directory);
  }
}

function failed(result, name) {
  assert.equal(result.pass, false);
  assert.equal(result.checks.find((check) => check.name === name)?.pass, false, JSON.stringify(result));
}

for (const id of ['plaque', 'tour', 'assemblage']) {
  test(`reads back the reference GLB for ${id}`, async () => {
    const result = await verify(id, await read(id, 'model.glb'));
    assert.equal(result.pass, true, JSON.stringify(result));
  });
}

test('rejects a truncated GLB', async () => {
  const original = await read('plaque', 'model.glb');
  assert.equal((await verify('plaque', original.subarray(0, 40))).pass, false);
});

test('detects a blind hole in a watertight solid', async () => {
  const source = (await read('plaque', 'source.sculta')).toString()
    .replace('at=(-20,0,0), z0=-1', 'at=(-20,0,0), z0=3');
  const result = await verify('plaque', await exportModel(source));
  failed(result, 'through openings');
  assert.equal(result.checks.find(({ name }) => name === 'Khronos GLB validation').pass, true);
});

test('detects two merlons when the second slot is omitted', async () => {
  const source = (await read('tour', 'source.sculta')).toString().replace(' | cut(box(6,32,8,z0=42))', '');
  failed(await verify('tour', await exportModel(source)), 'four merlons and slot widths');
});

test('detects chamfered corners on a straight-sided plate', async () => {
  const source = (await read('plaque', 'source.sculta')).toString()
    .replace('plaque = box(60, 36, ep, z0=0)', 'plaque = box(60, 36, ep, z0=0) | bevel(vertical,3)');
  failed(await verify('plaque', await exportModel(source)), 'diameters and centers at three heights');
});

test('detects a cutaway merlon even when all four quadrants are occupied', async () => {
  const source = (await read('tour', 'source.sculta')).toString()
    .replace('tour = tour | mat', 'tour = tour | cut(box(14,15,8,at=(15,10.5,46)))\ntour = tour | mat');
  failed(await verify('tour', await exportModel(source)), 'four merlons and slot widths');
});

test('detects a node lost when exporting without --scene', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString();
  failed(await verify('assemblage', await exportModel(source, false)), 'mesh nodes');
});

test('detects two aligned parts with insufficient radial clearance', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString().replaceAll('(5.5,', '(5.8,');
  failed(await verify('assemblage', await exportModel(source)), 'bore, alignment, diameters, and radial clearance');
});

test('rejects a transmissive pin in an opaque assembly', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString()
    .replace('metallic=0.5,roughness=0.4', 'metallic=0.5,roughness=0.4,transmission=0.9');
  failed(await verify('assemblage', await exportModel(source)), 'distinct opaque colors');
});

const supportSource = () => readFile(new URL(
  '../skills/sculta-assembly/examples/support-double.sculta', import.meta.url,
), 'utf8');

test('reads back all three parts of the two-seat assembly', async () => {
  const result = await verify('support-double', await exportModel(await supportSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('checks the stock step before drilling', async () => {
  const [blank] = (await supportSource()).split('# detail');
  await verifySupportBlank(await exportModel(blank));
  const displacedSeat = blank.replace('at=(-17,0,0),z0=10', 'at=(-17,0,0),z0=11');
  const wrongBlank = await exportModel(displacedSeat);
  await assert.rejects(verifySupportBlank(wrongBlank), /XY ray/);
});

test('flags a right-pin gap even when the left pin is seated', async () => {
  const source = (await supportSource()).replace('move(xd,yd,0)', 'move(xd,yd,0.2)');
  const result = await verify('support-double', await exportModel(source));
  failed(result, 'pion_droit · contact');
  assert.equal(result.checks.find(({ name }) => name === 'pion_gauche · contact').pass, true);
});

test('rejects a shoulder bulge between sample elevations', async () => {
  const source = (await supportSource()).replace('(8,10),(8,15)', '(8,10),(9,11),(8,12),(8,15)');
  failed(await verify('support-double', await exportModel(source)), 'pion_gauche · diameters, coaxiality, and radial clearance');
});

test('rejects a stem bulge between sampled sections', async () => {
  const source = (await supportSource()).replace('(4.5,3.2),(4.5,10)',
    '(4.5,3.2),(4.5,7.2),(4.85,7.5),(4.5,7.8),(4.5,10)');
  failed(await verify('support-double', await exportModel(source)), 'pion_gauche · diameters, coaxiality, and radial clearance');
});

const slideSource = () => readFile(new URL('./fixtures/glissiere.sculta', import.meta.url), 'utf8');

test('reads back the three slide contacts and asymmetric clearances', async () => {
  const result = await verify('glissiere', await exportModel(await slideSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('detects a Z-centered rail despite the correct floor heights', async () => {
  const source = (await slideSource()).replace('box(60,30,10,z0=0)', 'box(60,30,10)');
  const result = await verify('glissiere', await exportModel(source));
  failed(result, 'rail · bounds, faces, and volume');
  failed(result, 'slider · side clearances');
});

test('rejects a groove that stops short of the rail ends', async () => {
  const source = (await slideSource()).replace('box(62,14,7', 'box(58,14,7');
  failed(await verify('glissiere', await exportModel(source)), 'rail · through groove');
});

test('detects a stop overlapping the slider', async () => {
  const source = (await slideSource()).replace('box(8,7.5,6,at=(16,-1,0)', 'box(8,7.5,6,at=(15.8,-1,0)');
  failed(await verify('glissiere', await exportModel(source)), 'slider–stop contact');
});

test('rejects an unintended cutout beneath the rail foot', async () => {
  const source = (await slideSource()).replace('rail = rail | mat',
    'rail = rail | cut(box(9,2.96,3,at=(16,-6.52,0),z0=-1))\nrail = rail | mat');
  failed(await verify('glissiere', await exportModel(source)), 'rail · pocket with a solid floor');
});

const gameSource = () => readFile(new URL('./fixtures/borne-jeu.sculta', import.meta.url), 'utf8');

test('reads back the game terminal, contacts, color palette, and triangle budget', async () => {
  const result = await verify('borne-jeu', await exportModel(await gameSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('rejects the gap between the shell and screen visible from the side', async () => {
  const source = (await gameSource()).replace('z0=-15,z1=15) | rot', 'z0=-13,z1=13) | rot');
  const result = await verify('borne-jeu', await exportModel(source));
  failed(result, 'ecran–shell contact');
  failed(result, 'voyant–shell contact');
});

test('checks the amber accent in the exported GLB', async () => {
  const source = (await gameSource()).replace('color=(0.90,0.48,0.10)', 'color=(0.16,0.84,0.90)');
  failed(await verify('borne-jeu', await exportModel(source)), 'opaque materials and functional contrast');
});

test('detects poor contact at the screen edge', async () => {
  const source = (await gameSource()).replace('coque = coque | mat',
    'coque = coque | cut(box(2.5,4,3,at=(17.5,-15,81.5)))\ncoque = coque | mat');
  failed(await verify('borne-jeu', await exportModel(source)), 'ecran–shell contact');
});

test('detects a protrusion through the screen outside the fixed sampling points', async () => {
  const source = (await gameSource()).replace('coque = coque | mat',
    'coque = coque | add(box(2.5,4,3,at=(17.5,-16,81.5)))\ncoque = coque | mat');
  failed(await verify('borne-jeu', await exportModel(source)), 'ecran–shell contact');
});
