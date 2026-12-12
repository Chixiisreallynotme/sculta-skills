import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const read = (file) => readFile(file, 'utf8');
const output = process.argv[2] ?? 'evaluation/runs/model-input';
const briefs = [];
for (const id of ['plaque', 'tour', 'assemblage', 'transfert']) {
  const file = await read(`evaluation/briefs/${id}.md`);
  const brief = file.split('## Brief for the model')[1]?.split('## Acceptance criteria')[0]?.trim();
  if (!brief) throw new Error(`Missing brief ${id}`);
  briefs.push(`## ${id}\n\n${brief}`);
}

async function documents(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const parts = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) parts.push(...await documents(file));
    else if (/\.(md|sculta)$/.test(file)) parts.push(`## ${file.replaceAll('\\', '/')}\n\n${await read(file)}`);
  }
  return parts;
}

const official = '# Official skill\n\n' + await read('node_modules/sculta-3d/SKILL.md');
const pack = '# Pack\n\n' + (await documents('skills')).join('\n\n');
const task = '\n\n# Task\n\nWrite one Sculta-Pipe file per brief. Follow the coordinate system, dimensions, part count, and part names. The evaluation command supplies the export options. Write all four scripts and stop.\n\n' + briefs.join('\n\n');
await mkdir(output, { recursive: true });
await writeFile(join(output, 'A.md'), official + task);
await writeFile(join(output, 'B.md'), official + '\n\n' + pack + task);
