import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { stringify } from 'yaml';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const run = promisify(execFile);

test('Generated pages resolve their local links and assets on a Pages subpath', async () => {
  const base = new URL('https://atlas.invalid/research-atlas/');
  const entries = await readdir(dist, { recursive: true, withFileTypes: true });
  const paths = entries.filter(entry => entry.isFile()).map(entry =>
    path.relative(dist, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
  const files = new Set(paths);
  const pages = new Map(await Promise.all(paths.filter(file => file.endsWith('.html')).map(async file =>
    [file, await readFile(path.join(dist, file), 'utf8')])));
  const anchors = new Map([...pages].map(([file, html]) =>
    [file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id))]));
  assert.ok(pages.has('index.html'), 'The homepage was generated');

  const broken = [];
  for (const [file, html] of pages) {
    for (const [, link] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
      const target = new URL(link.replaceAll('&amp;', '&'), new URL(file, base));
      if (target.origin !== base.origin) continue;
      let local = decodeURIComponent(target.pathname.slice(base.pathname.length));
      if (local === '' || local.endsWith('/')) local += 'index.html';
      const fragment = decodeURIComponent(target.hash.slice(1));
      if (!target.pathname.startsWith(base.pathname) || !files.has(local) ||
          (fragment && anchors.has(local) && !anchors.get(local).has(fragment))) {
        broken.push(`${file} → ${link}`);
      }
    }
  }
  assert.deepEqual([...new Set(broken)], []);
});

async function temporarySite(t) {
  const directory = await mkdtemp(path.join(tmpdir(), 'research-atlas-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await Promise.all([
    ...['content', 'scripts', 'src'].map(folder =>
      cp(path.join(root, folder), path.join(directory, folder), { recursive: true })),
    symlink(path.join(root, 'node_modules'), path.join(directory, 'node_modules'), 'junction')
  ]);
  return directory;
}

function writePaper(directory, slug, published = true) {
  const metadata = {
    published,
    title: 'Atlas pipeline fixture',
    dek: 'A test of the Markdown publishing pipeline.',
    byline: 'S. Noel',
    venue: 'Test journal',
    topics: ['ecological', 'biological'],
    methods: ['graph-theory'],
    keywords: ['atlasfixturekeyword'],
    citation: {
      key: 'atlas-fixture-2026',
      kind: 'article',
      authors: ['S. Noel'],
      year: 2026,
      publication: 'Test journal',
      url: 'https://example.org/atlas-fixture'
    }
  };
  return writeFile(path.join(directory, 'content', 'papers', `${slug}.md`),
    `---\n${stringify(metadata)}---\n## Key idea\n\nA fixture for the build test.\n`);
}

async function readGraph(directory) {
  const html = await readFile(path.join(directory, 'graph', 'index.html'), 'utf8');
  const data = html.match(/<script id="atlas-network-data" type="application\/json">([^<]+)<\/script>/);
  assert.ok(data, 'Research graph data is embedded in the page');
  return JSON.parse(data[1]);
}

test('New Markdown drives the library, researcher links, graph, and BibTeX', async t => {
  const site = await temporarySite(t);
  const slug = 'atlas-test-published-paper';
  const draft = 'atlas-test-draft';
  await Promise.all([writePaper(site, slug), writePaper(site, draft, false)]);
  await run(process.execPath, ['scripts/build.mjs'], { cwd: site });

  const output = path.join(site, 'dist');
  const [baseline, graph, home, bib, paper, reference] = await Promise.all([
    readGraph(dist),
    readGraph(output),
    readFile(path.join(output, 'index.html'), 'utf8'),
    readFile(path.join(output, 'references.bib'), 'utf8'),
    readFile(path.join(output, 'papers', slug, 'index.html'), 'utf8'),
    readFile(path.join(output, 'papers', slug, 'reference.bib'), 'utf8')
  ]);
  const card = [...home.matchAll(/<article\b[^>]*\bdata-paper\b[\s\S]*?<\/article>/g)]
    .map(([markup]) => markup).find(markup => markup.includes(`href="./papers/${slug}/"`));
  assert.ok(card, 'The published note has a library card');
  assert.match(card, /data-search="[^"]*atlasfixturekeyword/);
  assert.match(card, /data-methods="graph-theory"/);
  const authorLink = paper.match(/data-author="steven noel" href="([^"]+)"/);
  assert.ok(authorLink, 'The paper links to the canonical author');
  const authorFilter = new URL(authorLink[1], `https://atlas.invalid/papers/${slug}/`);
  assert.equal(authorFilter.pathname, '/');
  assert.equal(authorFilter.searchParams.get('author'), 'steven noel');
  assert.equal(authorFilter.hash, '#library');
  assert.match(reference, /^@article\{atlas-fixture-2026,/);
  assert.ok(bib.includes(reference.trim()), 'The complete bibliography includes the citation');

  const node = graph.papers.find(paper => paper.id === slug);
  assert.ok(node, 'The published note has a paper node');
  assert.deepEqual(node.topics, ['ecological', 'biological']);
  assert.deepEqual(node.membership, ['ecological', 'biological', 'resilience']);
  assert.deepEqual(node.authors, ['steven noel']);
  const authorPapers = network => network.authors.find(author => author.id === 'steven noel')?.papers ?? [];
  assert.deepEqual(authorPapers(graph).toSorted(), [...authorPapers(baseline), slug].sort());
  for (const id of node.membership) {
    assert.equal(graph.topics.find(topic => topic.id === id).count,
      baseline.topics.find(topic => topic.id === id).count + 1, id);
  }
  assert.ok(!home.includes(`/papers/${draft}/`), 'Drafts have no library card');
  assert.ok(!graph.papers.some(paper => paper.id === draft), 'Drafts have no paper node');
  await assert.rejects(readFile(path.join(output, 'papers', draft, 'index.html')), { code: 'ENOENT' });
});

test('Duplicate citations fail the build', async t => {
  const site = await temporarySite(t);
  await Promise.all([writePaper(site, 'atlas-test-paper-a'), writePaper(site, 'atlas-test-paper-b')]);
  await assert.rejects(run(process.execPath, ['scripts/build.mjs'], { cwd: site }),
    error => error.code === 1 && error.stderr.includes('Invalid or duplicate citation metadata'));
});

test('Awards sync keeps distinct rows and exports only the public fields', async t => {
  const site = await temporarySite(t);
  const record = path.join(site, 'local-record.md');
  await writeFile(record, `# Local record

## Academic honors

| Date | Award | Organization | Amount (USD) | Notes |
| --- | --- | --- | ---: | --- |
| Fall 2026 | First & Second Award | Foundation | $99 | Private reminder |
| Fall 2026 | Third Award | Foundation | | |

## Professional recognition

| Date | Award | Organization |
| --- | --- | --- |
| | Service Award | Example Co. |

### Record notes

Personal details
`);
  await run(process.execPath, ['scripts/sync-awards.mjs', record], { cwd: site });
  await run(process.execPath, ['scripts/build.mjs'], { cwd: site });
  const content = await readFile(path.join(site, 'content/awards.md'), 'utf8');
  const download = await readFile(path.join(site, 'dist/honors/awards.md'), 'utf8');
  const html = await readFile(path.join(site, 'dist/index.html'), 'utf8');
  assert.equal(download, content);
  assert.match(content, /First & Second Award/);
  assert.match(html, /First &amp; Second Award/);
  assert.match(html, /Third Award/);
  assert.match(html, /Service Award/);
  assert.equal(html.match(/Fall 2026/g)?.length, 2);
  assert.doesNotMatch(content + html, /\$99|Private reminder|Personal details|Amount \(USD\)/);
});

test('A repeated year is allowed, but a duplicate award row fails the build', async t => {
  const site = await temporarySite(t);
  const row = '| 2026 | Research Fellowship | University |';
  await writeFile(path.join(site, 'content/awards.md'),
    ['## Awards', '', '| Date | Award | Organization |', '| --- | --- | --- |', row, row].join('\n'));
  await assert.rejects(run(process.execPath, ['scripts/build.mjs'], { cwd: site }),
    error => error.code === 1 && error.stderr.includes('Incomplete or duplicate award'));
});
