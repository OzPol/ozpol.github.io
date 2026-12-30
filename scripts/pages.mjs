const symbols = {
  mark: '<path d="M12 2.8 21 8v8l-9 5.2L3 16V8l9-5.2Z"/><circle cx="12" cy="12" r="2.2"/><path d="M12 9.8v-7M10.1 13.1 3 16m10.9-2.9L21 16"/>',
  layers: '<path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Zm-8 9 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5"/>',
  shield: '<path d="M12 3 5 6v5.2c0 4.2 2.6 7.4 7 9.8 4.4-2.4 7-5.6 7-9.8V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3m-11-5h4v4h-4z"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 1 0 0-6h-4a3 3 0 1 1 0-6h6"/>',
  uav: '<path d="m12 3 2 6.5 6 4v2.3l-6-1.5-.5 3.7 2.2 1.7v1.2L12 20l-3.7.9v-1.2l2.2-1.7-.5-3.7-6 1.5v-2.3l6-4L12 3Z"/>',
  graph: '<circle cx="5" cy="12" r="2.1"/><circle cx="18.2" cy="5" r="2.1"/><circle cx="18.2" cy="19" r="2.1"/><path d="M7 12h4m0 0 5.3-5.3M11 12l5.3 5.3"/>',
  wave: '<path d="M2 12c4.5 0 3-7 6.5-7s2.5 14 6 14 2-7 7.5-7"/>',
  leaf: '<path d="M4 20c4-2 5-8 11-10m-9 6C2 8 11 4 20 4c0 8-4 17-12 14"/>',
  radio: '<circle cx="12" cy="9" r="1.5"/><path d="M8.8 5.8a4.5 4.5 0 0 0 0 6.4m6.4-6.4a4.5 4.5 0 0 1 0 6.4M6 3a8.5 8.5 0 0 0 0 12m12-12a8.5 8.5 0 0 1 0 12m-9 6 3-7 3 7m-5-2h4"/>',
  map: '<circle cx="4.5" cy="12" r="1.7"/><circle cx="19.5" cy="5" r="1.7"/><circle cx="19.5" cy="19" r="1.7"/><path d="M6.2 12h6.2m-1.8 0 7.2-6.2M10.6 12l7.2 6.2"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  right: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  external: '<path d="M13 5h6v6m0-6-9 9m7-1.5V19H5V7h6.5"/>',
  book: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4V5Zm16 0h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6V5Z"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4m-9 4h6m-6 4h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.75"/><path d="m15 15 4 4"/>',
  sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m2.8-6.7 1.4 1.4m10.6 10.6 1.4 1.4m0-13.4-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
  moon: '<path d="M20 14.2A8.6 8.6 0 0 1 9.8 4 8.6 8.6 0 1 0 20 14.2Z"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
  play: '<path d="m9 5 11 7-11 7V5Z"/>',
  github: '<path d="M9 19c-3.5 1.1-3.5-1.8-5-2.2m10 4v-2.6a2.3 2.3 0 0 0-.6-1.8c2-.2 4.1-1 4.1-4.5a3.6 3.6 0 0 0-1-2.5c.1-.3.5-1.3-.1-2.6 0 0-.8-.3-2.7 1a9.4 9.4 0 0 0-4.8 0c-1.8-1.3-2.7-1-2.7-1-.5 1.3-.2 2.3 0 2.6a3.7 3.7 0 0 0-1 2.5c0 3.5 2.1 4.3 4.1 4.5a2.3 2.3 0 0 0-.6 1.8v2.6"/><circle cx="12" cy="12" r="10"/>',
};

export function escape(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function icon(name, className = '') {
  return `<svg class="icon ${className}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name] ?? symbols.graph}</svg>`;
}

const topicHref = (prefix, id = '') => `${prefix}${id ? `?topic=${encodeURIComponent(id)}` : ''}#library`;
const facetHref = (prefix, name, id) => `${prefix}?${new URLSearchParams({ [name]: id })}#library`;
const sectionLinks = [
  ['map', 'Research map', 'Map'],
  ['library', 'Paper library', 'Papers'],
  ['synthesis', 'Synthesis'],
  ['portfolio', 'Portfolio'],
  ['tools', 'Tools'],
  ['experience', 'Experience'],
  ['honors', 'Honors & Awards', 'Awards']
];

export function layout({ atlas, prefix, active, title, description, body, math, extraScript, sourceDownload }) {
  const home = prefix === './';
  const navHref = id => `${home ? '' : prefix}#${id}`;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f6f7f4">
  <title>${escape(title)} · ${escape(atlas.name)}</title>
  <link rel="icon" href="${prefix}assets/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${prefix}assets/styles.css">
  ${math ? `<link rel="stylesheet" href="${prefix}assets/katex.css">` : ''}
  <script src="${prefix}assets/theme.js"></script>
  <script src="${prefix}assets/site.js" defer></script>
  ${extraScript ? `<script src="${extraScript}" defer></script>` : ''}
</head>
<body${home ? ' data-atlas' : ''}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell topbar">
      <a class="brand" href="${navHref('map')}"><span class="brand-icon">${icon('mark')}</span><span>${escape(atlas.name)}</span></a>
      <nav aria-label="Main navigation" class="topnav">${sectionLinks.map(([id, label, short]) =>
    `<a href="${navHref(id)}"${active === id ? ' aria-current="location"' : ''}${short ? ` aria-label="${escape(label)}"` : ''}>${short
      ? `<span class="nav-full">${escape(label)}</span><span class="nav-short">${escape(short)}</span>` : escape(label)}</a>`).join('')}</nav>
      <button type="button" class="theme-toggle" aria-label="Dark theme" aria-pressed="false" title="Switch color theme">${icon('moon', 'moon-icon')}${icon('sun', 'sun-icon')}</button>
    </div>
  </header>
  <main class="shell" id="main" tabindex="-1">${body}</main>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <a class="brand" href="${navHref('map')}"><span class="brand-icon">${icon('mark')}</span><span>${escape(atlas.name)}</span></a>
      <span class="footer-role">${escape(atlas.role)}</span>
      <div class="footer-links">${sourceDownload ? `<a data-source-download href="${escape(sourceDownload)}" download>Download site ZIP ${icon('download')}</a>` : ''}<a href="${prefix}references.bib" download>BibTeX ${icon('download')}</a><a href="${escape(atlas.github)}">GitHub ${icon('external')}</a></div>
    </div>
  </footer>
</body>
</html>
`;
}

function topicsMarkup(topics, prefix = './') {
  return `<div class="topic-tags">${topics.map(topic =>
    `<a class="tag tone-${escape(topic.color)}" href="${escape(topicHref(prefix, topic.id))}" data-topic="${escape(topic.id)}">${escape(topic.label)}</a>`).join('')}</div>`;
}

function methodsMarkup(methods, prefix) {
  return methods?.length ? `<div class="method-tags">${methods.map(method =>
    `<a data-method="${escape(method.id)}" class="tag tone-teal" href="${escape(facetHref(prefix, 'method', method.id))}">${escape(method.label)}</a>`).join('')}</div>` : '';
}

function authorsMarkup(paper, prefix, compact) {
  const links = authors => authors.map(author =>
    `<a class="author-link" data-author="${escape(author.id)}" href="${escape(facetHref(prefix, 'author', author.id))}">${escape(author.label)}</a>`).join('<span aria-hidden="true">, </span>');
  const lead = paper.authorData.slice(0, compact ? 2 : 4);
  const rest = paper.authorData.slice(lead.length);
  return `<div class="${compact ? 'paper-byline' : 'entry-byline'} author-list">${links(lead)}${rest.length ?
    ` <details class="additional-authors"><summary>+${rest.length} ${rest.length === 1 ? 'author' : 'authors'}</summary><div>${links(rest)}</div></details>` : ''}</div>`;
}

function card(paper) {
  const keywords = [paper.title, paper.dek, paper.byline, paper.venue, paper.citation.key,
    paper.citation.doi, paper.citation.year, ...(paper.keywords ?? []),
    ...paper.authorData.map(author => author.label), ...paper.citation.authors,
    ...paper.searchTopicLabels,
    ...paper.methodData.flatMap(method => [method.label, ...(method.keywords ?? [])])].join(' ');
  return `<article class="paper-card tone-${escape(paper.topicData[0].color)}" data-paper
    data-topics="${escape(paper.topicIds.join(' '))}" data-authors="${escape(JSON.stringify(paper.authorData.map(author => author.id)))}"
    data-methods="${escape(paper.methodData.map(method => method.id).join(' '))}"
    data-search="${escape(keywords)}" data-year="${paper.citation.year}" data-title="${escape(paper.title)}">
    <div class="paper-meta"><span>${icon(paper.citation.kind === 'techreport' ? 'file' : 'book')} ${escape(paper.venue)}</span><time datetime="${paper.citation.year}">${paper.citation.year}</time></div>
    <h3><a href="./${paper.route}">${escape(paper.cardTitle ?? paper.title)} <span>${icon('right')}</span></a></h3>
    ${authorsMarkup(paper, './', true)}
    <p class="paper-dek">${escape(paper.dek)}</p>
    ${topicsMarkup(paper.topicData)}
  </article>`;
}

function topicMap(stats) {
  const children = topic => stats.filter(child => child.parent === topic.id);
  const node = (topic, primary = false) => {
    const expandable = children(topic).length > 0;
    const href = expandable ? `./?topic=${encodeURIComponent(topic.id)}#map` : topicHref('./', topic.id);
    return `<a href="${escape(href)}" data-topic="${escape(topic.id)}"${primary ? ' data-map-node' : ''}${expandable ? ` data-map-expand aria-expanded="false" aria-controls="branch-${escape(topic.id)}"` : ''} class="map-node tone-${escape(topic.color)}">
      <span class="node-icon">${icon(topic.icon)}</span><span>${escape(topic.label)}</span><span class="node-count">${topic.count}</span>
    </a>`;
  };
  const featured = stats.filter(topic => !topic.secondary);
  const extra = stats.filter(topic => topic.secondary);
  const middle = Math.ceil(featured.length / 2);
  return `<section class="map-panel" aria-labelledby="map-title">
    <div class="map-panel-head">
      <h2 id="map-title">${icon('map')} Topic map</h2>
      <a class="text-action map-graph-link" href="./graph/">Research graph ${icon('right')}</a>
    </div>
    <div class="map-stage">
      <canvas class="map-lines" aria-hidden="true"></canvas>
      <div class="map-column">${featured.slice(0, middle).map(topic => node(topic, true)).join('')}</div>
      <div class="map-hub"><span class="hub-logo">${icon('mark')}</span></div>
      <div class="map-column">${featured.slice(middle).map(topic => node(topic, true)).join('')}</div>
    </div>
    ${stats.filter(topic => children(topic).length).map(topic =>
    `<section class="map-branch tone-${escape(topic.color)}" id="branch-${escape(topic.id)}" data-map-branch="${escape(topic.id)}" aria-labelledby="branch-title-${escape(topic.id)}" hidden>
      <div class="branch-heading"><h3 id="branch-title-${escape(topic.id)}">${escape(topic.label)}</h3><a class="text-action" data-topic="${escape(topic.id)}" href="${escape(topicHref('./', topic.id))}">View papers ${icon('down')}</a></div>
      <div class="branch-grid">${children(topic).map(child => node(child)).join('')}</div>
    </section>`).join('')}
    <p class="map-caption"><span class="map-key" aria-hidden="true"></span>Select a theme to explore its topics and papers.</p>
    ${extra.length ? `<details class="map-more"><summary>More topics <span>${extra.length}</span></summary><div class="map-more-grid">${extra.map(topic => node(topic)).join('')}</div></details>` : ''}
  </section>`;
}

function portfolio(projects, hasBeyond) {
  return `<section class="portfolio-section" id="portfolio" aria-labelledby="selected-work">
    <div class="section-heading"><h2 id="selected-work">Selected Work</h2>${hasBeyond ? `<a class="text-action" href="#beyond-the-lab">Beyond the Lab ${icon('down')}</a>` : ''}</div>
    <div class="project-grid">${projects.map(project => {
      const repo = project.resources?.find(item => item.type === 'repo');
      return `<article class="project-card tone-${escape(project.topicData[0].color)}">
        <span class="project-type mono">${icon(project.icon ?? project.topicData[0].icon)}${escape(project.label)}</span>
        <h3><a href="./${project.route}">${escape(project.cardTitle ?? project.title)} ${icon('right')}</a></h3>
        <p>${escape(project.dek)}</p>
        <div class="project-actions">${topicsMarkup(project.topicData)}
          ${repo ? `<a class="project-repo" href="${escape(repo.url)}" aria-label="${escape(repo.label)}">${icon('github')} GitHub</a>` : ''}
        </div>
      </article>`;
    }).join('')}</div>
  </section>`;
}

function experienceSection(experience) {
  const pendingAnchors = new Set(['Industry', 'Research', 'Education']);
  return `<section class="portfolio-section" id="experience" aria-labelledby="experience-title">
    <div class="section-heading"><h2 id="experience-title">Experience</h2></div>
    <ol class="timeline">${experience.map(item => {
      const anchor = pendingAnchors.delete(item.type) ? ` id="${item.type.toLowerCase()}"` : '';
      return `<li class="timeline-item"${anchor}>
        <span class="timeline-date mono">${escape(item.date)}</span>
        <article class="timeline-card">
          <span class="timeline-type mono">${escape(item.type)}</span>
          <h3>${escape(item.title)}</h3>
          <p class="timeline-organization">${escape(item.organization)}</p>
          <p>${escape(item.detail)}</p>
          ${item.link ? `<a class="text-action" href="./projects/${escape(item.link.project)}/">${escape(item.link.label)} ${icon('right')}</a>` : ''}
        </article>
      </li>`;
    }).join('')}</ol>
  </section>`;
}

function honorsSection(groups) {
  return `<section class="portfolio-section" id="honors" aria-labelledby="honors-title">
    <div class="section-heading">
      <h2 id="honors-title">Honors &amp; Awards</h2>
      <a class="text-action" href="./honors/awards.md" download="awards.md" aria-label="Download honors and awards as Markdown">Markdown ${icon('download')}</a>
    </div>
    ${groups.map(({ label, awards }) => `<h3 class="award-group">${escape(label)}</h3>
      <ul class="awards-grid">${awards.map(({ date, title, detail }) => `<li>
        <h4>${escape(title)}</h4>
        ${date ? `<span class="mono">${escape(date)}</span>` : ''}
        ${title.startsWith(detail) ? '' : `<p class="award-detail">${escape(detail)}</p>`}
      </li>`).join('')}</ul>`).join('')}
  </section>`;
}

function toolsSection(groups) {
  const middle = Math.ceil(groups.length / 2);
  const node = group => `<a class="map-node tone-${escape(group.color)}" data-map-node data-jump href="#tools-${escape(group.id)}">
    <span class="node-icon">${icon(group.icon)}</span><span>${escape(group.label)}</span><span class="node-count">${group.tools.length}</span>
  </a>`;
  return `<section class="portfolio-section" id="tools" aria-labelledby="tools-title">
    <div class="section-heading"><h2 id="tools-title">Tools</h2></div>
    <div class="map-panel tools-map">
      <div class="map-stage" role="group" aria-label="Tools map">
        <canvas class="map-lines" aria-hidden="true"></canvas>
        <div class="map-column">${groups.slice(0, middle).map(node).join('')}</div>
        <div class="map-hub" aria-hidden="true"><span class="hub-logo">${icon('chip')}</span></div>
        <div class="map-column">${groups.slice(middle).map(node).join('')}</div>
      </div>
      <p class="map-caption"><span class="map-key" aria-hidden="true"></span>Select a group to open its tool links.</p>
    </div>
    <div class="tools-groups">${groups.map((group, index) => `<details class="reading-section tools-group tone-${escape(group.color)}" id="tools-${escape(group.id)}"${index === 0 ? ' open' : ''}>
      <summary>${escape(group.label)}<span aria-hidden="true"></span></summary>
      <ul class="tools-list">${group.tools.map(tool => `<li><a href="${escape(tool.url)}">
        <span class="tool-mark mono" aria-hidden="true">${escape(tool.mark)}</span><span>${escape(tool.name)}</span>${icon('external')}
      </a></li>`).join('')}</ul>
    </details>`).join('')}</div>
  </section>`;
}

function beyondSection(entries) {
  return entries.length ? `<section class="portfolio-section" id="beyond-the-lab" aria-labelledby="beyond-title">
    <div class="section-heading"><h2 id="beyond-title">Beyond the Lab</h2></div>
    <div class="project-grid">${entries.map(entry => `<article class="project-card tone-teal">
      ${entry.figure ? `<img class="story-image" src="./assets/beyond/${escape(entry.figure.src)}" alt="${escape(entry.figure.alt)}" loading="lazy" decoding="async">` : ''}
      <span class="project-type mono">${icon(entry.icon ?? 'layers')}${escape(entry.label)}</span>
      <h3><a href="./${entry.route}">${escape(entry.title)} ${icon('right')}</a></h3>
      <p>${escape(entry.dek)}</p>
    </article>`).join('')}</div>
  </section>` : '';
}

export function archivePage({ atlas, stats, papers, syntheses, projects, methodStats, experience, awards, beyond, toolGroups }) {
  const filter = topic => `<a href="${escape(topicHref('./', topic.id))}" data-topic="${escape(topic.id)}" class="topic-filter tone-${escape(topic.color)}"${topic.id === '' ? ' aria-current="true"' : ''}>
    <span class="filter-icon">${icon(topic.icon)}</span><span>${escape(topic.label)}</span><span class="filter-count">${topic.count}</span>
  </a>`;
  const extra = stats.filter(topic => topic.secondary);
  return `<section class="hero" id="map" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow"><span></span>${escape(atlas.role)}</p>
      <h1 id="hero-title">Research <em>atlas.</em></h1>
      <p class="hero-dek">${escape(atlas.description)}</p>
      <a href="#library" class="primary-button">Explore papers ${icon('down')}</a>
    </div>
    ${topicMap(stats)}
  </section>
  <section class="library-section" id="library" aria-labelledby="library-title">
    <div class="section-heading">
      <h2 id="library-title">Paper library</h2>
      <a href="./references.bib" download class="text-action">${icon('download')} Download bibliography</a>
    </div>
    <div class="archive-layout">
      <aside class="filters" aria-label="Paper topics">
        <nav class="topic-list" aria-label="Filter by research topic">
          <span class="filter-heading mono">Topics</span>
          ${[{id: '', label: 'All topics', icon: 'layers', color: 'jade', count: papers.length}, ...stats.filter(topic => !topic.secondary)].map(filter).join('')}
          ${extra.length ? `<details class="filter-more"><summary>More topics</summary><div>${extra.map(filter).join('')}</div></details>` : ''}
        </nav>
        ${methodStats.length ? `<details class="filter-methods"><summary>Methods</summary><div>${methodStats.map(method =>
    `<a class="method-filter" data-method="${escape(method.id)}" href="${escape(facetHref('./', 'method', method.id))}">
            <span>${escape(method.label)}</span><span class="filter-count">${method.count}</span>
          </a>`).join('')}</div></details>` : ''}
      </aside>
      <div class="library-results">
        <div class="result-controls" data-search-controls hidden>
          <label class="search-box">${icon('search')} <span class="sr-only">Search papers</span>
            <input id="paper-search" type="search" placeholder="Search titles, authors, keywords…" autocomplete="off" spellcheck="false">
          </label>
          <label class="sort-box"><span class="sr-only">Sort papers</span><select id="paper-sort"><option value="editorial">Reading order</option><option value="recent">Newest first</option><option value="oldest">Oldest first</option><option value="title">Title A–Z</option></select></label>
        </div>
        <div class="active-facets" data-active-facets hidden>
          <button type="button" data-clear-facet="author" hidden></button>
          <button type="button" data-clear-facet="method" hidden></button>
        </div>
        ${stats.map(topic => {
          const entries = [...syntheses, ...projects].filter(entry => entry.topicIds.includes(topic.id));
          return entries.length ? `<div class="topic-related" data-topic-related="${escape(topic.id)}" hidden>
            <span class="mono">Also in this topic</span>
            <ul>${entries.map(entry => `<li><a href="./${entry.route}">${escape(entry.cardTitle ?? entry.title)} ${icon('right')}</a></li>`).join('')}</ul>
          </div>` : '';
        }).join('')}
        <p class="result-count mono" id="result-count" aria-live="polite">${papers.length} references</p>
        <div class="paper-grid" id="paper-results">${papers.map(card).join('')}</div>
        <button class="subtle-button more-papers" type="button" data-more-papers hidden>Show more papers</button>
        <div class="empty-results" id="empty-results" hidden><p>No papers match these filters.</p><button class="subtle-button" type="button" data-reset>Clear filters</button></div>
      </div>
    </div>
  </section>
  <section class="synthesis-section" id="synthesis" aria-labelledby="synthesis-title">
    <div class="section-heading"><h2 id="synthesis-title">Synthesis</h2></div>
    <div class="synthesis-grid">${syntheses.map(entry => `
      <article class="synthesis-card">
        <span class="synthesis-symbol">${icon(entry.topicData[0].icon)}</span>
        <div><h3><a href="./${entry.route}">${escape(entry.title)}</a></h3><p>${escape(entry.dek)}</p>${topicsMarkup(entry.topicData)}</div>
        <a class="synthesis-arrow" href="./${entry.route}" aria-label="Read ${escape(entry.title)}">${icon('right')}</a>
      </article>`).join('')}</div>
  </section>
  ${portfolio(projects, beyond.length > 0)}
  ${toolsSection(toolGroups)}
  ${experienceSection(experience)}
  ${honorsSection(awards)}
  ${beyondSection(beyond)}`;
}

function resourceLinks(resources, prefix, section) {
  return resources.map(item => {
    if (item.type === 'youtube') {
      const watch = `https://www.youtube.com/watch?v=${item.id}`;
      return `<div class="video-resource"><div class="media-actions">
        <button class="subtle-button" type="button" data-video="${item.id}" data-video-title="${escape(item.label)}">${icon('play')} ${escape(item.label)}</button>
        <a href="${watch}">YouTube ${icon('external')}</a>
      </div><div class="video-frame" hidden></div></div>`;
    }
    if (item.type === 'video') {
      return `<figure class="video-resource"><video controls preload="none" title="${escape(item.label)}" src="${escape(item.url)}">
        <track kind="captions" src="${escape(item.captions)}" srclang="en" label="English"></video><figcaption>${escape(item.label)}</figcaption></figure>`;
    }
    if (item.type === 'animation') {
      const directory = `${prefix}assets/${section}/`;
      return `<figure class="video-resource project-animation">
        <video controls playsinline preload="none" aria-label="${escape(item.label)}"
          poster="${directory}${escape(item.poster)}" src="${directory}${escape(item.file)}"></video>
        <figcaption>${escape(item.caption)}</figcaption>
      </figure>`;
    }
    const simulation = item.type === 'simulation';
    return `<a class="resource-link" href="${escape(simulation ? `${prefix}simulations/${item.id}/` : item.url)}">${icon(item.type === 'repo' ? 'github' : simulation ? 'graph' : 'file')}${escape(item.label)}${icon(simulation ? 'right' : 'external', 'tail-icon')}</a>`;
  }).join('');
}

export function entryPage(entry, rendered, related) {
  const prefix = '../../';
  const isPaper = entry.section === 'papers';
  const isProject = entry.section === 'projects';
  const isBeyond = entry.section === 'beyond';
  const [backId, backLabel] = isPaper ? ['library', 'Paper library']
    : isProject ? ['portfolio', 'Selected Work']
    : isBeyond ? ['beyond-the-lab', 'Beyond the Lab'] : ['synthesis', 'Synthesis'];
  const animations = (entry.resources ?? []).filter(item => item.type === 'animation');
  const resources = (entry.resources ?? []).filter(item => item.type !== 'animation');
  const topic = escape(entry.topicData[0]?.color ?? 'teal');
  const cite = entry.citation;
  return `<article class="entry tone-${topic}">
    <header class="entry-head">
      <a class="back-link" href="${prefix}#${backId}">${icon('left')} ${backLabel}</a>
      ${isPaper ? `<div class="entry-meta mono">${icon(cite.kind === 'techreport' ? 'file' : 'book')}${escape(entry.venue)} <span>·</span> <time datetime="${cite.year}">${cite.year}</time></div>` : ''}
      ${isProject || isBeyond ? `<div class="entry-meta mono">${icon(entry.icon ?? entry.topicData[0]?.icon ?? 'layers')} ${escape(entry.label)}</div>` : ''}
      <h1>${escape(entry.title)}</h1>
      ${isPaper ? authorsMarkup(entry, prefix, false) : ''}
      <p class="entry-dek">${escape(entry.dek)}</p>
      ${entry.topicData.length ? topicsMarkup(entry.topicData, prefix) : ''}
      ${methodsMarkup(entry.methodData, prefix)}
      <div class="entry-actions">
        ${isPaper ? `<a class="primary-button" href="${escape(cite.url)}">Open original ${icon('external')}</a>
        <a class="subtle-button" href="./reference.bib" download>Download BibTeX ${icon('download')}</a>` : ''}
        <a class="subtle-button" href="./note.md" download="${escape(entry.slug)}.md">Markdown ${icon('download')}</a>
      </div>
    </header>
    <div class="reading-layout">
      <div class="${isPaper ? 'reading-body' : 'reading-body prose reading-synthesis'}">
        ${resourceLinks(animations, prefix, entry.section)}
        ${entry.figure ? `<figure class="entry-figure">
          <img src="${prefix}assets/${entry.section}/${escape(entry.figure.src)}" alt="${escape(entry.figure.alt)}" decoding="async">
          <figcaption>${escape(entry.figure.caption)}</figcaption></figure>` : ''}
        ${rendered.html}
        ${resources.length ? `<section class="entry-resources" id="resources"><h2>Resources</h2>${resourceLinks(resources, prefix, entry.section)}</section>` : ''}
        ${related.length ? `<section class="related" id="related"><h2>Related notes</h2>${related.map(paper =>
    `<a href="${prefix}${paper.route}"><span>${escape(paper.cardTitle ?? paper.title)}</span>${icon('right')}</a>`).join('')}</section>` : ''}
      </div>
      <aside class="entry-rail">
        <nav aria-label="In this note">
          <h2 class="mono">In this note</h2>${rendered.headings.map(heading =>
    `<a href="#${escape(heading.id)}" data-jump>${escape(heading.label)}</a>`).join('')}
          ${resources.length ? '<a href="#resources">Resources</a>' : ''}${related.length ? '<a href="#related">Related notes</a>' : ''}
        </nav>
        ${isPaper ? `<div class="citation-card">
          <h2 class="mono">Citation key</h2>
          <code>${escape(cite.key)}</code>
          ${cite.doi ? `<a class="doi-link" href="https://doi.org/${escape(cite.doi)}">${escape(cite.doi)} ${icon('external')}</a>` : ''}
          <button class="subtle-button" type="button" data-copy-id="bibtex-value">Copy BibTeX</button>
          <pre hidden id="bibtex-value">${escape(entry.bibtex)}</pre>
        </div>` : ''}
      </aside>
    </div>
  </article>`;
}

export function fusionDemo() {
  return `<article class="entry">
    <header class="entry-head">
      <a class="back-link" href="../../papers/dellaert2017factorgraphs/">${icon('left')} Factor Graphs for Robot Perception</a>
      <h1>Two measurements, one estimate</h1>
      <p class="entry-dek">A scalar least-squares example. Two independent Gaussian sensors observe the same position. Change their standard deviations to see how the estimate and its uncertainty move.</p>
    </header>
    <div class="fusion-layout">
      <form class="fusion-controls">
        <label for="sigma-a"><span>Sensor A · 2 m</span><output for="sigma-a" id="sigma-a-value">0.8 m</output></label>
        <input type="range" min="0.2" max="3" step="0.1" value="0.8" id="sigma-a" aria-label="Sensor A standard deviation">
        <label for="sigma-b"><span>Sensor B · 6 m</span><output for="sigma-b" id="sigma-b-value">1.2 m</output></label>
        <input type="range" min="0.2" max="3" step="0.1" value="1.2" id="sigma-b" aria-label="Sensor B standard deviation">
        <div class="fusion-answer"><span class="mono">Fused estimate</span><output id="fused-value" aria-live="polite">3.23 ± 0.67 m</output><small>Mean ± one standard deviation</small></div>
      </form>
      <figure class="fusion-figure">
        <svg id="fusion-plot" viewBox="0 0 640 235" role="img" aria-labelledby="plot-title">
          <title id="plot-title">Likelihood curves for the two sensors and their fused estimate</title>
          <g class="plot-axis"><path d="M44 26V194H616"/><text x="44" y="219">−2 m</text><text x="208" y="219">2 m</text><text x="371" y="219">6 m</text><text x="534" y="219">10 m</text></g>
          <path id="curve-a" class="curve curve-a"/><path id="curve-b" class="curve curve-b"/><path id="curve-fused" class="curve curve-fused"/>
        </svg>
        <figcaption class="plot-legend"><span class="legend-a">Sensor A</span><span class="legend-b">Sensor B</span><span class="legend-fused">Fused</span><span>Curves scaled to equal peak height</span></figcaption>
      </figure>
    </div>
  </article>`;
}
