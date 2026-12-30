import { readFile, writeFile } from 'node:fs/promises';
import { publicAwardsMarkdown, readAwards } from './awards.mjs';

const source = process.argv[2];
if (!source) throw new Error('Provide the path to the private awards Markdown file');
const groups = readAwards(await readFile(source, 'utf8'), { allowPrivate: true });
const output = publicAwardsMarkdown(groups);
await writeFile(new URL('../content/awards.md', import.meta.url), output);
console.log('Updated content/awards.md. Review the public fields before committing.');
