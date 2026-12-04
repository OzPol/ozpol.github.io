const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeColor.content = dark ? '#111419' : '#f6f7f4';
}
syncTheme();

themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.setItem('research-atlas-theme', theme); } catch {}
  syncTheme();
});

for (const mapStage of document.querySelectorAll('.map-stage')) {
  const canvas = mapStage.querySelector('canvas');
  const hub = mapStage.querySelector('.map-hub');
  const nodes = [...mapStage.querySelectorAll('[data-map-node]')];
  const context = canvas.getContext('2d');
  if (context) {
    function drawMap() {
      const area = mapStage.getBoundingClientRect();
      if (!area.width || !area.height) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(area.width * pixelRatio);
      canvas.height = Math.round(area.height * pixelRatio);
      context.scale(pixelRatio, pixelRatio);
      const core = hub.getBoundingClientRect();
      const centerX = core.left - area.left + core.width / 2;
      const centerY = core.top - area.top + core.height / 2;
      const stageStyle = getComputedStyle(mapStage);
      const lineWidth = root.dataset.theme === 'dark' ? 1.2 : 1.55;
      for (const node of nodes) {
        const rect = node.getBoundingClientRect();
        const left = rect.right < core.left;
        const nodeX = (left ? rect.right : rect.left) - area.left;
        const nodeY = rect.top - area.top + rect.height / 2;
        const midX = (nodeX + centerX) / 2;
        const active = node.hasAttribute('aria-current') || node.matches(':hover, :focus-visible');
        context.strokeStyle = active ? getComputedStyle(node).getPropertyValue('--tone').trim() : stageStyle.getPropertyValue('--line-map').trim();
        context.lineWidth = active ? 1.9 : lineWidth;
        context.beginPath();
        context.moveTo(centerX, centerY);
        context.bezierCurveTo(midX, centerY, midX, nodeY, nodeX, nodeY);
        context.stroke();
        context.fillStyle = context.strokeStyle;
        context.beginPath();
        context.arc(nodeX, nodeY, 2.5, 0, Math.PI * 2);
        context.fill();
      }
    }
    let animation;
    const redraw = () => {
      cancelAnimationFrame(animation);
      animation = requestAnimationFrame(drawMap);
    };
    new ResizeObserver(redraw).observe(mapStage);
    const mapSelection = new MutationObserver(redraw);
    const theme = new MutationObserver(redraw);
    theme.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    for (const node of nodes) {
      mapSelection.observe(node, { attributes: true, attributeFilter: ['aria-current'] });
      for (const event of ['pointerenter', 'pointerleave', 'focus', 'blur']) node.addEventListener(event, redraw);
    }
    document.fonts?.ready.then(redraw);
    redraw();
  }
}

const grid = document.querySelector('#paper-results');
if (grid) {
  const offline = document.body.hasAttribute('data-standalone');
  const pageSize = 8;
  const search = document.querySelector('#paper-search');
  const sort = document.querySelector('#paper-sort');
  const resultCount = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-results');
  const morePapers = document.querySelector('[data-more-papers]');
  const extraFilters = document.querySelector('.filter-more');
  const methodFilters = [...document.querySelectorAll('.method-filter')];
  const activeFacets = document.querySelector('[data-active-facets]');
  const clearFacetButtons = [...activeFacets.querySelectorAll('[data-clear-facet]')];
  const filters = [...document.querySelectorAll('.topic-filter')];
  const mapNodes = [...document.querySelectorAll('.map-node[data-topic]')];
  const branches = [...document.querySelectorAll('[data-map-branch]')];
  const relatedTopics = [...document.querySelectorAll('[data-topic-related]')];
  const topicById = new Map(filters.map(link => [link.dataset.topic, link.children[1].textContent]));
  const methodById = new Map(methodFilters.map(link => [link.dataset.method, link.firstElementChild.textContent]));
  const authorById = new Map([...grid.querySelectorAll('[data-author]')].map(link => [link.dataset.author, link.textContent]));
  const cards = [...grid.querySelectorAll('[data-paper]')].map(node => ({
    node, topics: node.dataset.topics.split(' '), search: node.dataset.search.toLowerCase(),
    authors: JSON.parse(node.dataset.authors), methods: node.dataset.methods.split(' '),
    year: Number(node.dataset.year), title: node.dataset.title
  }));
  const sorters = {
    editorial: () => 0,
    recent: (a, b) => b.year - a.year,
    oldest: (a, b) => a.year - b.year,
    title: (a, b) => a.title.localeCompare(b.title)
  };
  const selected = { topic: '', author: '', method: '' };
  let expandedTopic = '';
  let renderedSort;
  let orderedCards = cards;
  let paperLimit = pageSize;
  let results = [];
  document.querySelector('[data-search-controls]').hidden = false;

  function render() {
    const tokens = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const sortBy = sort.value;
    if (renderedSort !== sortBy) {
      orderedCards = [...cards].sort(sorters[sortBy]);
      grid.append(...orderedCards.map(card => card.node));
      renderedSort = sortBy;
    }
    results = [];
    for (const card of orderedCards) {
      const match = (!selected.topic || card.topics.includes(selected.topic)) &&
        (!selected.author || card.authors.includes(selected.author)) &&
        (!selected.method || card.methods.includes(selected.method)) &&
        tokens.every(term => card.search.includes(term));
      if (match) results.push(card);
      card.node.hidden = !match || results.length > paperLimit;
    }
    const total = results.length;
    const remaining = total - paperLimit;
    const title = [selected.topic && topicById.get(selected.topic), authorById.get(selected.author), methodById.get(selected.method)].filter(Boolean);
    resultCount.textContent = [`${total} ${total === 1 ? 'reference' : 'references'}`, ...title].join(' · ');
    empty.hidden = total > 0;
    morePapers.hidden = remaining <= 0;
    if (remaining > 0) morePapers.textContent = `Show ${Math.min(pageSize, remaining)} more papers`;
    for (const entry of relatedTopics) entry.hidden = entry.dataset.topicRelated !== selected.topic || Boolean(selected.author || selected.method);
    for (const link of [...filters, ...mapNodes]) {
      if (link.dataset.topic === selected.topic) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const link of mapNodes.filter(link => link.hasAttribute('data-map-expand'))) {
      link.setAttribute('aria-expanded', String(link.dataset.topic === expandedTopic));
    }
    for (const branch of branches) branch.hidden = branch.dataset.mapBranch !== expandedTopic;
    for (const link of methodFilters) {
      if (link.dataset.method === selected.method) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    activeFacets.hidden = !selected.author && !selected.method;
    for (const button of clearFacetButtons) {
      const facet = button.dataset.clearFacet;
      const label = (facet === 'author' ? authorById : methodById).get(selected[facet]);
      button.hidden = !label;
      if (label) {
        button.textContent = `${label} ×`;
        button.setAttribute('aria-label', `Clear ${facet} filter: ${label}`);
      }
    }
    if (extraFilters?.querySelector('[aria-current]')) extraFilters.open = true;
    if (selected.method) methodFilters[0]?.closest('details').setAttribute('open', '');
  }

  const facetIndexes = { topic: topicById, author: authorById, method: methodById };
  function updateURL(method, anchor = location.hash.split('?')[0]) {
    const url = new URL(location.href);
    const params = offline ? new URLSearchParams() : url.searchParams;
    const state = { ...selected, q: search.value.trim(), sort: sort.value === 'editorial' ? '' : sort.value };
    for (const [key, value] of Object.entries(state)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    url.hash = offline && params.size ? `${anchor || '#library'}?${params}` : anchor;
    history[method](null, '', url);
  }

  const navigation = [...document.querySelectorAll('.topnav a')];
  const sections = navigation.map(link => [link.hash, document.getElementById(link.hash.slice(1))]);
  const beyond = document.getElementById('beyond-the-lab');
  if (beyond) sections.push(['#portfolio', beyond]);
  const siteHeader = document.querySelector('.site-header');

  function highlightNavigation(current) {
    for (const link of navigation) {
      if (link.hash === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function syncNavigation() {
    if (!grid.isConnected) return;
    const anchor = location.hash.split('?')[0];
    const current = ['#industry', '#research', '#education'].includes(anchor) ? '#experience'
      : ['#selected-work', '#beyond-the-lab'].includes(anchor) ? '#portfolio'
      : anchor.startsWith('#tools-') ? '#tools'
      : sections.some(([hash]) => hash === anchor) ? anchor : '#map';
    highlightNavigation(current);
  }

  let scrollFrame;
  window.addEventListener('scroll', () => {
    if (scrollFrame != null || !grid.isConnected) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = undefined;
      if (!grid.isConnected) return;
      const threshold = siteHeader.getBoundingClientRect().bottom + 50;
      const visible = sections.findLast(([, section]) => section && section.getBoundingClientRect().top <= threshold);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      highlightNavigation(atBottom ? sections.at(-1)[0] : visible?.[0] ?? '#map');
    });
  }, { passive: true });

  function restore() {
    if (!grid.isConnected) return;
    const params = new URLSearchParams(offline ? location.hash.split('?')[1] : location.search);
    const selection = params.get('sort');
    for (const [facet, index] of Object.entries(facetIndexes)) {
      const value = params.get(facet);
      const next = index.has(value) ? value : '';
      if (next !== selected[facet]) paperLimit = pageSize;
      selected[facet] = next;
    }
    const nextSearch = params.get('q') ?? '';
    const nextSort = Object.hasOwn(sorters, selection) ? selection : 'editorial';
    if (search.value !== nextSearch || sort.value !== nextSort) paperLimit = pageSize;
    expandedTopic = branches.find(branch => branch.dataset.mapBranch === selected.topic)?.dataset.mapBranch ?? '';
    search.value = nextSearch;
    sort.value = nextSort;
    render();
    syncNavigation();
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-topic], a[data-author], a[data-method]');
    if (!grid.isConnected || !link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const { topic, author, method } = link.dataset;
    if (author) {
      Object.assign(selected, { topic: '', method: '', author });
      search.value = '';
      expandedTopic = '';
    } else if (method) {
      selected.method = method;
    } else {
      selected.topic = topic;
    }
    paperLimit = pageSize;
    const expand = link.hasAttribute('data-map-expand');
    if (expand) expandedTopic = expandedTopic === topic ? '' : topic;
    updateURL('pushState', expand ? '#map' : '#library');
    render();
    syncNavigation();
    if (expand) return;
    document.querySelector('#library').scrollIntoView();
    const focus = author || method
      ? clearFacetButtons.find(button => button.dataset.clearFacet === (author ? 'author' : 'method'))
      : filters.find(filter => filter.dataset.topic === topic);
    if (focus && focus !== link) focus.focus({ preventScroll: true });
  });

  search.addEventListener('input', () => {
    paperLimit = pageSize;
    updateURL('replaceState');
    render();
  });
  sort.addEventListener('change', () => {
    paperLimit = pageSize;
    updateURL('replaceState');
    render();
  });
  document.querySelector('[data-reset]').addEventListener('click', () => {
    paperLimit = pageSize;
    Object.assign(selected, { topic: '', author: '', method: '' });
    expandedTopic = '';
    search.value = '';
    sort.value = 'editorial';
    updateURL('pushState', '#library');
    render();
    search.focus();
  });
  for (const button of clearFacetButtons) button.addEventListener('click', () => {
    selected[button.dataset.clearFacet] = '';
    paperLimit = pageSize;
    updateURL('pushState', '#library');
    render();
    search.focus();
  });
  morePapers.addEventListener('click', () => {
    const firstNew = results[paperLimit];
    paperLimit += pageSize;
    render();
    firstNew?.node.querySelector('h3 a').focus();
  });
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', offline ? restore : syncNavigation);
  restore();
}

function openTargetSection(hash) {
  if (!hash) return;
  const [fragment, query] = hash.slice(1).split('?', 2);
  const id = fragment.startsWith('/') ? new URLSearchParams(query).get('section') : fragment;
  const target = id ? document.getElementById(id) : null;
  const section = target?.closest('details');
  if (section) section.open = true;
}

openTargetSection(location.hash);
window.addEventListener('hashchange', () => openTargetSection(location.hash));

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  const field = document.createElement('textarea');
  const previous = document.activeElement;
  field.value = text;
  field.className = 'sr-only';
  document.body.append(field);
  field.select();
  try { return document.execCommand('copy'); }
  catch { return false; }
  finally {
    field.remove();
    previous?.focus();
  }
}

const copyTimers = new WeakMap();

document.addEventListener('click', async event => {
  const jump = event.target.closest('a[data-jump]');
  if (jump) openTargetSection(jump.hash);

  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-copy-code') || button.dataset.copyId) {
    const content = button.dataset.copyId
      ? document.getElementById(button.dataset.copyId)
      : button.closest('.code-block')?.querySelector('pre code');
    if (!content) return;
    const original = button.dataset.copyLabel ??= button.textContent;
    clearTimeout(copyTimers.get(button));
    button.disabled = true;
    try { button.textContent = await copyText(content.textContent) ? 'Copied' : 'Copy failed'; }
    finally {
      button.disabled = false;
      copyTimers.set(button, setTimeout(() => { button.textContent = original; }, 1800));
    }
  }
  if (button.dataset.video) {
    const target = button.closest('.video-resource').querySelector('.video-frame');
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.video)}`;
    frame.title = button.dataset.videoTitle;
    frame.allow = 'encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    target.replaceChildren(frame);
    target.hidden = false;
    button.disabled = true;
  }
});
