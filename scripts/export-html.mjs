import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const output = path.resolve(process.argv[2] ?? 'Research_Atlas.html');
const origin = 'https://atlas.invalid';
const mainPattern = /<main class="shell" id="main" tabindex="-1">([\s\S]*?)<\/main>/;
const assetTypes = new Map([
  ['.svg', 'image/svg+xml'], ['.png', 'image/png'], ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'], ['.webp', 'image/webp'], ['.woff2', 'font/woff2'],
  ['.mp4', 'video/mp4'],
  ['.md', 'text/markdown;charset=utf-8'], ['.bib', 'text/plain;charset=utf-8']
]);
const files = await readdir(dist, { recursive: true });
const indexPages = (await Promise.all(files.filter(file => file.endsWith('/index.html')).sort()
  .map(async file => ({ file, page: await read(file) }))))
  .filter(({ page }) => !page.includes('<meta http-equiv="refresh"'));
const routes = new Set(indexPages.map(({ file }) => `/${file.replace(/index\.html$/, '')}`));

function read(file) {
  return readFile(path.join(dist, file), 'utf8');
}

const assets = new Map();
async function inlineAsset(file) {
  if (assets.has(file)) return assets.get(file);
  const type = assetTypes.get(path.extname(file));
  if (!type) throw new Error(`No standalone asset type for ${file}`);
  const binary = await readFile(path.join(dist, file));
  const url = `data:${type};base64,${binary.toString('base64')}`;
  assets.set(file, url);
  return url;
}

async function rewriteAttributes(html, file) {
  const source = new URL(file, `${origin}/`);
  const markup = html.replace(/href="([^"]+\.bib)" download(?=[\s>])/g, (_, href) =>
    `href="${href}" download="${path.posix.basename(href)}"`);
  const pattern = /\b(href|src|poster)="([^"]+)"/g;
  const chunks = [];
  let cursor = 0;
  for (const match of markup.matchAll(pattern)) {
    const [attribute, name, value] = match;
    const url = new URL(value.replaceAll('&amp;', '&'), source);
    if (url.origin !== origin) continue;
    const route = url.pathname.replace(/index\.html$/, '');
    let next;
    if (route === '/') {
      next = `${url.hash || '#map'}${url.search}`;
    } else if (routes.has(route)) {
      const section = url.hash && `?section=${encodeURIComponent(url.hash.slice(1))}`;
      next = `#${route}${section}`;
    } else {
      next = await inlineAsset(decodeURIComponent(url.pathname.slice(1)));
    }
    chunks.push(markup.slice(cursor, match.index), `${name}="${next}"`);
    cursor = match.index + attribute.length;
  }
  chunks.push(markup.slice(cursor));
  return chunks.join('');
}

async function inlineCss(file) {
  const css = await read(file);
  const urls = new Set([...css.matchAll(/url\((["']?)([^"')]+)\1\)/g)].map(match => match[2]));
  const inline = new Map(await Promise.all([...urls].map(async url =>
    [url, await inlineAsset(path.posix.join('assets', url))])));
  return `<style>${css.replace(/url\((["']?)([^"')]+)\1\)/g, (_, quote, url) => `url("${inline.get(url)}")`)}</style>`;
}

function scriptTag(source) {
  return `<script>${source.replace(/<\/script/gi, '<\\/script')}</script>`;
}

const templates = [];
const pageScripts = [];
for (const { file, page } of indexPages) {
  const title = page.match(/<title>(.*?)<\/title>/)?.[1];
  const section = page.match(/<nav aria-label="Main navigation" class="topnav">.*?<a href="(?:\.\.\/)+#([^"]+)" aria-current="location"/)?.[1];
  const main = page.match(mainPattern)?.[1];
  if (!main || !title || !section) throw new Error(`Unexpected page template in ${file}`);
  const route = `/${file.replace(/index\.html$/, '')}`;
  templates.push(`<template data-route="${route}" data-title="${title}" data-active="${section}">${await rewriteAttributes(main, file)}</template>`);
  if (file.startsWith('simulations/')) {
    const key = file.split('/')[1];
    pageScripts.push(`${JSON.stringify(route)}: () => {\n${await read(`simulations/${key}/${key}.js`)}\n}`);
  }
  if (file === 'graph/index.html') {
    pageScripts.push(`${JSON.stringify(route)}: () => {\n${await read('graph/graph.js')}\nreturn disposeResearchGraph;\n}`);
  }
}

const html = (await read('index.html'))
  .replace(/ *<link rel="stylesheet" href="\.\/assets\/styles\.css">\n/, '')
  .replace(/ *<script src="\.\/assets\/(?:site|theme)\.js"[^>]*><\/script>\n/g, '')
  .replace(/<a data-source-download\b[^>]*>.*?<\/a>/, '')
  .replace('<body data-atlas>', '<body data-atlas data-standalone>');
const licenses = await Promise.all(files.filter(file => file.startsWith('assets/fonts/') && file.endsWith('-LICENSE.txt')).sort()
  .map(async file => `${path.basename(file)}\n${await read(file)}`));
const assetsInHead = (await Promise.all(['assets/styles.css', 'assets/katex.css'].map(inlineCss))).join('\n')
  + '\n' + scriptTag(await read('assets/theme.js'));
const app = [
  ...templates,
  scriptTag(`window.atlasPageScripts = {\n${pageScripts.join(',\n')}\n};`),
  scriptTag(await readFile(path.join(root, 'src', 'standalone.js'), 'utf8')),
  scriptTag(await read('assets/site.js')),
  scriptTag('window.atlasStandalone.start();'),
  `<!--\n${licenses.join('\n\n').replaceAll('-->', '-- >')}\n-->`
].join('\n');
const standalone = (await rewriteAttributes(html, 'index.html'))
  .replace('</head>', () => `${assetsInHead}\n</head>`)
  .replace('</body>', () => `${app}\n</body>`);
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, standalone);
console.log(`Exported ${output}`);
