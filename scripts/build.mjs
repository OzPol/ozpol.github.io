import { copyFile, cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { parse } from 'yaml';
import { publicAwardsMarkdown, readAwards } from './awards.mjs';
import { archivePage, entryPage, layout, fusionDemo, escape } from './pages.mjs';
import { crossingDemo, waveformsDemo } from './demos.mjs';
import { researchGraph } from './research-graph.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const sourceDownload = process.argv.includes('--with-source-zip') ? 'downloads/Research_Atlas_GitHub_Pages.zip' : '';
const content = path.join(root, 'content');
const atlas = parse(await readFile(path.join(content, 'atlas.yaml'), 'utf8'));
const experience = parse(await readFile(path.join(content, 'experience.yaml'), 'utf8'));
const awards = readAwards(await readFile(path.join(content, 'awards.md'), 'utf8'));
const toolGroups = parse(await readFile(path.join(content, 'tools.yaml'), 'utf8'));
const topicById = new Map(atlas.topics.map(topic => [topic.id, topic]));
const methods = atlas.methods ?? [];
const methodById = new Map(methods.map(method => [method.id, method]));
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const simulations = {
  fusion: {
    active: 'synthesis', title: 'Two measurements, one estimate',
    description: 'Explore scalar sensor fusion with independent Gaussian measurements.', render: fusionDemo
  },
  crossing: {
    active: 'portfolio', title: 'Clearance at a shared crossing',
    description: 'Adjust one speed and compare the time windows for two vehicles at a crossing.', render: crossingDemo
  },
  waveforms: {
    active: 'synthesis', title: 'Waveforms & Phase',
    description: 'Explore the sum and Lissajous trace of two sinusoids.', render: waveformsDemo
  }
};

if (topicById.size !== atlas.topics.length || atlas.topics.some(topic => !slugPattern.test(topic.id))) {
  throw new Error('Topic IDs must be unique lowercase slugs.');
}
if (methodById.size !== methods.length || methods.some(method => !slugPattern.test(method.id) || !method.label)) {
  throw new Error('Method IDs must be unique lowercase slugs and have labels.');
}

function topicMembership(ids) {
  const membership = new Set(ids);
  for (const id of ids) {
    const path = new Set([id]);
    let parent = topicById.get(id).parent;
    while (parent) {
      if (path.has(parent) || !topicById.has(parent)) throw new Error(`Invalid parent for topic ${id}: ${parent}`);
      path.add(parent);
      membership.add(parent);
      parent = topicById.get(parent).parent;
    }
  }
  return [...membership];
}
topicMembership([...topicById.keys()]);

const markdown = new MarkdownIt({ html: false, linkify: false, typographer: true });
const markdownFence = markdown.renderer.rules.fence;
markdown.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const language = tokens[index].info.trim().split(/\s+/)[0] || 'Text';
  return `<div class="code-block"><div class="code-toolbar"><span>${escape(language)}</span>
<button class="copy-button" type="button" data-copy-code>Copy code</button></div>
${markdownFence(tokens, index, options, env, renderer)}</div>`;
};

function inlineMath(state, silent) {
  const start = state.pos;
  if (state.src[start] !== '$' || /[\s$]/.test(state.src[start + 1] ?? ' ')) return false;
  for (let end = start + 1; end < state.posMax; end++) {
    if (state.src[end] === '\\') {
      end++;
      continue;
    }
    if (state.src[end] !== '$' || /\s/.test(state.src[end - 1]) || /[\d$]/.test(state.src[end + 1] ?? '')) continue;
    if (!silent) state.push('inline_math', 'math', 0).content = state.src.slice(start + 1, end);
    state.pos = end + 1;
    return true;
  }
  return false;
}

function displayMath(state, start, end, silent) {
  const line = index => state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]).trim();
  if (line(start) !== '$$') return false;
  let close = start + 1;
  while (close < end && line(close) !== '$$') close++;
  if (close === end) return false;
  if (silent) return true;
  state.push('display_math', 'math', 0).content = state.getLines(start + 1, close, state.blkIndent, false).trim();
  state.line = close + 1;
  return true;
}

function renderMath(value, displayMode) {
  return katex.renderToString(value, { displayMode, throwOnError: true, strict: false, trust: false });
}
markdown.inline.ruler.after('escape', 'inline_math', inlineMath);
markdown.block.ruler.before('fence', 'display_math', displayMath, { alt: ['paragraph'] });
markdown.renderer.rules.inline_math = (tokens, index) => renderMath(tokens[index].content, false);
markdown.renderer.rules.display_math = (tokens, index) => `<div class="math-display">${renderMath(tokens[index].content, true)}</div>\n`;

function isHttps(value) {
  try { return new URL(value).protocol === 'https:'; }
  catch { return false; }
}

const groupIds = new Set();
const toolNames = new Set();
for (const group of toolGroups) {
  if (!slugPattern.test(group.id) || groupIds.has(group.id) || !group.label || !group.icon ||
      !group.color || !Array.isArray(group.tools) || !group.tools.length) {
    throw new Error(`Invalid tool group: ${group.id}`);
  }
  groupIds.add(group.id);
  for (const tool of group.tools) {
    if (!tool.name || toolNames.has(tool.name) || !tool.mark || !isHttps(tool.url)) {
      throw new Error(`Invalid or duplicate tool: ${tool.name}`);
    }
    toolNames.add(tool.name);
  }
}

async function entries(section) {
  const directory = path.join(content, section);
  const records = [];
  for (const file of (await readdir(directory)).filter(file => file.endsWith('.md')).sort()) {
    const raw = await readFile(path.join(directory, file), 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!frontmatter) throw new Error(`Missing frontmatter in ${section}/${file}`);
    const entry = parse(frontmatter[1]);
    if (entry.published !== true) continue;
    const slug = path.basename(file, '.md');
    const topics = section === 'beyond' ? entry.topics ?? [] : entry.topics;
    if (!slugPattern.test(slug) || !entry.title || !entry.dek ||
        !Array.isArray(topics) || (section !== 'beyond' && !topics.length) ||
        new Set(topics).size !== topics.length || topics.some(id => !topicById.has(id))) {
      throw new Error(`Invalid title, description, or topics in ${section}/${file}`);
    }
    const methodIds = entry.methods ?? [];
    if (!Array.isArray(methodIds) || new Set(methodIds).size !== methodIds.length ||
        methodIds.some(id => !methodById.has(id))) throw new Error(`Invalid methods in ${section}/${file}`);
    for (const item of entry.resources ?? []) {
      if (!item.label ||
          (['link', 'repo', 'dataset', 'pdf'].includes(item.type) && !isHttps(item.url)) ||
          (item.type === 'youtube' && !/^[A-Za-z0-9_-]{11}$/.test(item.id)) ||
          (item.type === 'video' && (!isHttps(item.url) || !isHttps(item.captions))) ||
          (item.type === 'animation' && (!['projects', 'beyond'].includes(section) ||
            !/^[\w-]+\.mp4$/.test(item.file) || !/^[\w-]+\.(png|jpe?g|webp)$/.test(item.poster) || !item.caption)) ||
          (item.type === 'simulation' && !Object.hasOwn(simulations, item.id)) ||
          !['link', 'repo', 'dataset', 'pdf', 'youtube', 'video', 'simulation', 'animation'].includes(item.type)) {
        throw new Error(`Invalid resource in ${section}/${file}`);
      }
      if (item.type === 'animation') {
        for (const asset of [item.file, item.poster]) {
          await readFile(path.join(root, 'src', 'assets', section, asset));
        }
      }
    }
    records.push({
      ...entry,
      slug,
      section,
      route: `${section}/${slug}/`,
      source: `${section}/${file}`,
      raw,
      body: raw.slice(frontmatter[0].length),
      topics,
      topicIds: topicMembership(topics),
      methodData: methodIds.map(id => methodById.get(id)),
      topicData: topics.map(id => topicById.get(id))
    });
  }
  return records.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.title.localeCompare(b.title));
}

const papers = await entries('papers');
const syntheses = await entries('synthesis');
const projects = await entries('projects');
const beyond = await entries('beyond');
const allEntries = [...papers, ...syntheses, ...projects, ...beyond];
for (const entry of [...projects, ...beyond]) {
  if (!entry.label || (entry.figure && (!/^[\w-]+\.(png|jpe?g|webp|svg)$/.test(entry.figure.src) ||
      !entry.figure.alt || !entry.figure.caption))) {
    throw new Error(`Invalid portfolio metadata in ${entry.source}`);
  }
  if (entry.figure) await readFile(path.join(root, 'src', 'assets', entry.section, entry.figure.src));
}
for (const milestone of experience) {
  if (!milestone.date || !milestone.type || !milestone.title || !milestone.organization || !milestone.detail ||
      (milestone.link && (!milestone.link.label || !projects.some(project => project.slug === milestone.link.project)))) {
    throw new Error(`Invalid timeline milestone: ${milestone.title}`);
  }
}
const entryBySource = new Map(allEntries.map(entry => [entry.source, entry]));
const seenKeys = new Set();
const seenDois = new Set();
const authorAliases = atlas.authorAliases ?? {};

function paperAuthors(names) {
  const authors = names.map(name => {
    const label = (Object.hasOwn(authorAliases, name) ? authorAliases[name] : name).normalize('NFC').trim().replace(/\s+/g, ' ');
    return { id: label.toLowerCase(), label };
  });
  return [...new Map(authors.map(author => [author.id, author])).values()];
}

function bibtex(entry) {
  const citation = entry.citation;
  const fields = {
    title: `{${entry.title}}`,
    author: citation.authors.join(' and '),
    year: citation.year,
    journal: citation.kind === 'article' ? citation.publication : undefined,
    booktitle: ['inproceedings', 'incollection'].includes(citation.kind) ? citation.publication : undefined,
    institution: citation.institution,
    publisher: citation.publisher,
    number: citation.number,
    volume: citation.volume,
    pages: citation.pages,
    eid: citation.eid,
    doi: citation.doi,
    url: citation.url
  };
  const lines = Object.entries(fields).filter(([, value]) => value !== undefined).map(([key, value]) =>
    `  ${key.padEnd(12)} = {${String(value).replace(/&/g, '\\&')}}`
  );
  return `@${citation.kind}{${citation.key},\n${lines.join(',\n')}\n}\n`;
}

for (const paper of papers) {
  const c = paper.citation;
  if (!c || !/^[a-z][a-z0-9-]+$/.test(c.key) || seenKeys.has(c.key) ||
      !Number.isInteger(c.year) || !Array.isArray(c.authors) || c.authors.length === 0 ||
      c.authors.some(author => typeof author !== 'string' || !author.trim()) ||
      !['article', 'inproceedings', 'incollection', 'techreport', 'misc'].includes(c.kind) ||
      !c.publication || !isHttps(c.url) || !paper.byline || !paper.venue) {
    throw new Error(`Invalid or duplicate citation metadata in ${paper.source}`);
  }
  const doi = c.doi?.toLowerCase();
  if (doi && (!/^10\.\d{4,9}\/\S+$/.test(doi) || seenDois.has(doi))) {
    throw new Error(`Invalid or duplicate DOI in ${paper.source}`);
  }
  seenKeys.add(c.key);
  if (doi) seenDois.add(doi);
  paper.authorData = paperAuthors(c.authors);
  paper.searchTopicLabels = paper.topicIds.map(id => topicById.get(id).label);
  paper.bibtex = bibtex(paper);
}

function renderEntry(entry) {
  const tokens = markdown.parse(entry.body, {});
  const headings = [];
  const ids = new Set();
  tokens.forEach((token, index) => {
    if (token.type === 'heading_open') {
      if (token.tag === 'h1') throw new Error(`Use level-2 and lower headings in ${entry.source}`);
      const label = tokens[index + 1].content;
      const base = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
      let id = base;
      for (let suffix = 2; ids.has(id); suffix++) id = `${base}-${suffix}`;
      ids.add(id);
      token.attrSet('id', id);
      if (token.tag === 'h2') headings.push({ id, label, index });
    }
    for (const child of token.children ?? []) {
      const href = child.type === 'link_open' ? child.attrGet('href') : undefined;
      if (!href || !/^(?:\.\.?\/|[\w-]+\.md)/.test(href)) continue;
      const [file, fragment] = href.split('#', 2);
      if (!file.endsWith('.md')) continue;
      const target = entryBySource.get(path.posix.normalize(path.posix.join(path.posix.dirname(entry.source), file)));
      if (!target) throw new Error(`Broken Markdown link from ${entry.source}: ${href}`);
      child.attrSet('href', `../../${target.route}${fragment ? `#${fragment}` : ''}`);
    }
  });
  const html = list => markdown.renderer.render(list, markdown.options, {});
  const preamble = html(tokens.slice(0, headings[0]?.index ?? tokens.length));
  if (entry.section !== 'papers') return { html: html(tokens), headings };
  const sections = headings.map(({ id, label, index }, section) => {
    const bodyEnd = headings[section + 1]?.index ?? tokens.length;
    return `<details class="reading-section" id="${escape(id)}"${section === 0 ? ' open' : ''}>
      <summary>${escape(label)}<span aria-hidden="true"></span></summary>
      <div class="prose">${html(tokens.slice(index + 3, bodyEnd))}</div>
    </details>`;
  });
  return { html: preamble + sections.join('\n'), headings };
}

const stats = atlas.topics.map(topic => ({
  ...topic,
  count: papers.filter(paper => paper.topicIds.includes(topic.id)).length
}));
const methodStats = methods.map(method => ({
  ...method,
  count: papers.filter(paper => paper.methods?.includes(method.id)).length
})).filter(method => method.count);

await rm(dist, { force: true, recursive: true });
await mkdir(dist, { recursive: true });
async function write(file, value) {
  const destination = path.join(dist, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, value);
}
await cp(path.join(root, 'src', 'assets'), path.join(dist, 'assets'), { recursive: true });
await cp(path.join(root, 'src', 'simulations'), path.join(dist, 'simulations'), { recursive: true });

const fonts = path.join(dist, 'assets', 'fonts');
await mkdir(fonts, { recursive: true });
const packages = path.join(root, 'node_modules');
for (const [pkg, file] of [
  ['@fontsource-variable/instrument-sans', 'instrument-sans-latin-wght-normal.woff2'],
  ['@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff2'],
  ['@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-400-normal.woff2']
]) {
  await copyFile(path.join(packages, pkg, 'files', file), path.join(fonts, file));
}
for (const pkg of ['@fontsource-variable/instrument-sans', '@fontsource/instrument-serif', '@fontsource/ibm-plex-mono', 'katex']) {
  await copyFile(path.join(packages, pkg, 'LICENSE'), path.join(fonts, `${pkg.split('/').at(-1)}-LICENSE.txt`));
}
await cp(path.join(packages, 'katex', 'dist', 'fonts'), fonts, {
  recursive: true,
  filter: item => !/\.(ttf|woff)$/.test(item)
});
const katexCss = await readFile(path.join(packages, 'katex', 'dist', 'katex.min.css'), 'utf8');
await write('assets/katex.css', katexCss.replace(/,url\(fonts\/[^)]+\.(?:ttf|woff)\) format\("[^"]+"\)/g, ''));

await write('.nojekyll', '');
await write('honors/awards.md', publicAwardsMarkdown(awards));
await write('index.html', layout({
  atlas, prefix: './', active: 'map', title: 'Research Atlas', description: atlas.description,
  body: archivePage({ atlas, stats, papers, syntheses, projects, methodStats, experience, awards, beyond, toolGroups }),
  sourceDownload
}));
for (const id of ['industry', 'research', 'education', 'honors']) {
  const destination = `../#${id}`;
  await write(`${id}/index.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${destination}">
<title>Research Atlas</title><meta name="robots" content="noindex"></head>
<body><a href="${destination}">Continue to the Research Atlas</a></body></html>`);
}
if (sourceDownload) {
  const writer = fileURLToPath(new URL('./export-source.py', import.meta.url));
  execFileSync('python3', [writer, path.join(dist, sourceDownload)], { stdio: 'inherit' });
}
await write('references.bib', papers.map(paper => paper.bibtex).join('\n'));
for (const entry of allEntries) {
  const related = papers.filter(paper => paper !== entry && paper.topics.some(topic => entry.topics.includes(topic)))
    .map(paper => ({ paper, overlap: paper.topics.filter(topic => entry.topics.includes(topic)).length }))
    .sort((a, b) => b.overlap - a.overlap).slice(0, 3).map(item => item.paper);
  await write(`${entry.route}index.html`, layout({
    atlas, prefix: '../../', title: entry.title, description: entry.dek, math: true,
    active: { papers: 'library', synthesis: 'synthesis', projects: 'portfolio', beyond: 'portfolio' }[entry.section],
    body: entryPage(entry, renderEntry(entry), related)
  }));
  await write(`${entry.route}note.md`, entry.raw);
  if (entry.bibtex) await write(`${entry.route}reference.bib`, entry.bibtex);
}
for (const [id, { active, title, description, render }] of Object.entries(simulations)) {
  await write(`simulations/${id}/index.html`, layout({
    atlas, prefix: '../../', active, title, description, body: render(), extraScript: `./${id}.js`
  }));
}
await write('graph/index.html', layout({
  atlas, prefix: '../', active: 'map', title: 'Research Graph',
  description: 'Explore how the topics, papers, and researchers in the atlas connect.',
  body: researchGraph({ stats, papers }), extraScript: './graph.js'
}));
await copyFile(path.join(root, 'src', 'graph', 'graph.js'), path.join(dist, 'graph', 'graph.js'));
console.log(`Built ${papers.length} paper notes, ${syntheses.length} syntheses, ${projects.length} projects, ${beyond.length} Beyond the Lab stories, and ${Object.keys(simulations).length} interactive examples.`);
