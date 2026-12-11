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
    // Supprime uniquement les deux fichiers et le répertoire réservé par mkdtemp.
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
  test(`relit le GLB livré pour ${id}`, async () => {
    const result = await verify(id, await read(id, 'model.glb'));
    assert.equal(result.pass, true, JSON.stringify(result));
  });
}

test('rejette un GLB tronqué', async () => {
  const original = await read('plaque', 'model.glb');
  assert.equal((await verify('plaque', original.subarray(0, 40))).pass, false);
});

test('détecte un trou borgne même si le solide est fermé', async () => {
  const source = (await read('plaque', 'source.sculta')).toString()
    .replace('at=(-20,0,0), z0=-1', 'at=(-20,0,0), z0=3');
  const result = await verify('plaque', await exportModel(source));
  failed(result, 'débouchés');
  assert.equal(result.checks.find(({ name }) => name === 'GLB Khronos').pass, true);
});

test('détecte deux merlons lorsque la seconde fente est omise', async () => {
  const source = (await read('tour', 'source.sculta')).toString().replace(' | cut(box(6,32,8,z0=42))', '');
  failed(await verify('tour', await exportModel(source)), 'quatre merlons et largeur des fentes');
});

test('détecte les coins biseautés d’une plaque à côtés droits', async () => {
  const source = (await read('plaque', 'source.sculta')).toString()
    .replace('plaque = box(60, 36, ep, z0=0)', 'plaque = box(60, 36, ep, z0=0) | bevel(vertical,3)');
  failed(await verify('plaque', await exportModel(source)), 'diamètres et centres à trois hauteurs');
});

test('détecte un merlon amputé même si les quatre quadrants sont occupés', async () => {
  const source = (await read('tour', 'source.sculta')).toString()
    .replace('tour = tour | mat', 'tour = tour | cut(box(14,15,8,at=(15,10.5,46)))\ntour = tour | mat');
  failed(await verify('tour', await exportModel(source)), 'quatre merlons et largeur des fentes');
});

test('détecte un nœud perdu à l’export sans --scene', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString();
  failed(await verify('assemblage', await exportModel(source, false)), 'nœuds de maillage');
});

test('détecte deux pièces alignées avec un jeu radial insuffisant', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString().replaceAll('(5.5,', '(5.8,');
  failed(await verify('assemblage', await exportModel(source)), 'alésage, alignement, diamètres et jeu radial');
});

test('rejette un pion transmissif pour un assemblage opaque', async () => {
  const source = (await read('assemblage', 'source.sculta')).toString()
    .replace('metallic=0.5,roughness=0.4', 'metallic=0.5,roughness=0.4,transmission=0.9');
  failed(await verify('assemblage', await exportModel(source)), 'couleurs distinctes et opaques');
});

const supportSource = () => readFile(new URL(
  '../skills/sculta-assemblage/examples/support-double.sculta', import.meta.url,
), 'utf8');

test('relit les trois pièces de l’assemblage à deux appuis', async () => {
  const result = await verify('support-double', await exportModel(await supportSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('contrôle le ressaut du brut avant le perçage', async () => {
  const [blank] = (await supportSource()).split('# detail');
  await verifySupportBlank(await exportModel(blank));
  const displacedSeat = blank.replace('at=(-17,0,0),z0=10', 'at=(-17,0,0),z0=11');
  const wrongBlank = await exportModel(displacedSeat);
  await assert.rejects(verifySupportBlank(wrongBlank), /Rayon XY/);
});

test('un appui correct ne masque pas un pion droit décollé', async () => {
  const source = (await supportSource()).replace('move(xd,yd,0)', 'move(xd,yd,0.2)');
  const result = await verify('support-double', await exportModel(source));
  failed(result, 'pion_droit · appui');
  assert.equal(result.checks.find(({ name }) => name === 'pion_gauche · appui').pass, true);
});

test('rejette un épaulement renflé entre deux hauteurs de mesure', async () => {
  const source = (await supportSource()).replace('(8,10),(8,15)', '(8,10),(9,11),(8,12),(8,15)');
  failed(await verify('support-double', await exportModel(source)), 'pion_gauche · diamètres, coaxialité et jeu radial');
});

test('rejette une tige renflée entre deux sections témoins', async () => {
  const source = (await supportSource()).replace('(4.5,3.2),(4.5,10)',
    '(4.5,3.2),(4.5,7.2),(4.85,7.5),(4.5,7.8),(4.5,10)');
  failed(await verify('support-double', await exportModel(source)), 'pion_gauche · diamètres, coaxialité et jeu radial');
});

const slideSource = () => readFile(new URL('./fixtures/glissiere.sculta', import.meta.url), 'utf8');

test('relit les trois appuis et les jeux asymétriques de la glissière', async () => {
  const result = await verify('glissiere', await exportModel(await slideSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('détecte le rail centré en Z avec les bonnes hauteurs de fond', async () => {
  const source = (await slideSource()).replace('box(60,30,10,z0=0)', 'box(60,30,10)');
  const result = await verify('glissiere', await exportModel(source));
  failed(result, 'rail · enveloppe, faces et volume');
  failed(result, 'curseur · jeux latéraux');
});

test('rejette une rainure débouchante seulement au milieu du rail', async () => {
  const source = (await slideSource()).replace('box(62,14,7', 'box(58,14,7');
  failed(await verify('glissiere', await exportModel(source)), 'rail · rainure débouchante');
});

test('détecte une butée qui pénètre le curseur', async () => {
  const source = (await slideSource()).replace('box(8,7.5,6,at=(16,-1,0)', 'box(8,7.5,6,at=(15.8,-1,0)');
  failed(await verify('glissiere', await exportModel(source)), 'appui curseur–butée');
});

test('rejette un évidement parasite sous la semelle du rail', async () => {
  const source = (await slideSource()).replace('rail = rail | mat',
    'rail = rail | cut(box(9,2.96,3,at=(16,-6.52,0),z0=-1))\nrail = rail | mat');
  failed(await verify('glissiere', await exportModel(source)), 'rail · logement à fond plein');
});

const gameSource = () => readFile(new URL('./fixtures/borne-jeu.sculta', import.meta.url), 'utf8');

test('relit la borne de jeu, ses appuis, sa palette et son budget', async () => {
  const result = await verify('borne-jeu', await exportModel(await gameSource()));
  assert.equal(result.pass, true, JSON.stringify(result));
});

test('rejette le jour entre coque et écran visible de côté', async () => {
  const source = (await gameSource()).replace('z0=-15,z1=15) | rot', 'z0=-13,z1=13) | rot');
  const result = await verify('borne-jeu', await exportModel(source));
  failed(result, 'appui ecran–coque');
  failed(result, 'appui voyant–coque');
});

test('vérifie l’accent ambre sur le GLB relu', async () => {
  const source = (await gameSource()).replace('color=(0.90,0.48,0.10)', 'color=(0.16,0.84,0.90)');
  failed(await verify('borne-jeu', await exportModel(source)), 'matériaux opaques et contraste fonctionnel');
});

test('détecte un défaut d’appui en bordure de l’écran', async () => {
  const source = (await gameSource()).replace('coque = coque | mat',
    'coque = coque | cut(box(2.5,4,3,at=(17.5,-15,81.5)))\ncoque = coque | mat');
  failed(await verify('borne-jeu', await exportModel(source)), 'appui ecran–coque');
});

test('détecte une saillie qui traverse l’écran hors des témoins fixes', async () => {
  const source = (await gameSource()).replace('coque = coque | mat',
    'coque = coque | add(box(2.5,4,3,at=(17.5,-16,81.5)))\ncoque = coque | mat');
  failed(await verify('borne-jeu', await exportModel(source)), 'appui ecran–coque');
});
