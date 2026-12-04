function mountResearchGraph() {
  const app = document.querySelector('[data-research-graph]');
  if (!app) return;
  const { topics, papers, authors } = JSON.parse(document.getElementById('atlas-network-data').textContent);
  const canvas = app.querySelector('[data-graph-canvas]');
  const ctx = canvas.getContext('2d');
  const inspector = app.querySelector('[data-graph-context]');
  const caption = app.querySelector('[data-graph-caption]');
  const controls = [...app.querySelectorAll('[data-graph-view]')];
  const reset = app.querySelector('[data-graph-reset]');
  const input = app.querySelector('[data-graph-search]');
  const matches = app.querySelector('[data-graph-matches]');
  const offline = document.body.hasAttribute('data-standalone');
  const typeLabel = { topic: 'Topic', paper: 'Paper', author: 'Researcher' };
  const viewTypes = { topics: ['topic'], papers: ['topic', 'paper'], authors: ['paper', 'author'], all: ['topic', 'paper', 'author'] };
  const instructions = {
    topics: 'Solid lines show the topic hierarchy. Dotted lines show topics that share papers.',
    papers: 'Each paper connects to the topics it is tagged with.',
    authors: 'Lines show authorship. Larger circles represent more papers in this atlas.',
    all: 'Trace a path from a topic to a paper to its researchers.'
  };
  const nodeKey = (type, id) => `${type}:${id}`;
  const sets = { topic: topics, paper: papers, author: authors };
  const nodes = [...Object.entries(sets)].flatMap(([type, records]) => records.map(record => ({
    ...record, type, key: nodeKey(type, record.id)
  })));
  const nodesByKey = new Map(nodes.map(node => [node.key, node]));
  const allEdges = [];
  const topicPapers = new Map(topics.map(topic => [topic.id, []]));
  const sharedTopics = new Map(topics.map(topic => [topic.id, new Map()]));
  const children = new Map(topics.map(topic => [topic.id, []]));
  const connect = (type, left, rightType, right, kind, weight = 1) => {
    allEdges.push({ from: nodeKey(type, left), to: nodeKey(rightType, right), kind, weight });
  };
  for (const topic of topics) {
    if (!topic.parent) continue;
    connect('topic', topic.parent, 'topic', topic.id, 'branch');
    children.get(topic.parent).push(topic.id);
  }
  for (const paper of papers) {
    for (const topic of paper.membership) topicPapers.get(topic).push(paper.id);
    for (const topic of paper.topics) connect('topic', topic, 'paper', paper.id, 'tag');
    for (const author of paper.authors) connect('author', author, 'paper', paper.id, 'credit');
    for (const topic of paper.topics) {
      const neighbors = sharedTopics.get(topic);
      for (const peer of paper.topics) {
        if (topic !== peer) neighbors.set(peer, (neighbors.get(peer) ?? 0) + 1);
      }
    }
  }
  for (const [topic, related] of sharedTopics) {
    for (const [peer, weight] of related) {
      if (topic < peer && nodesByKey.get(nodeKey('topic', topic)).parent !== peer &&
          nodesByKey.get(nodeKey('topic', peer)).parent !== topic) connect('topic', topic, 'topic', peer, 'shared', weight);
    }
  }

  let view = 'topics';
  let selected = '';
  let nearby = new Set();
  let hovered = '';
  let drawing;
  let frame;
  let press;
  let labelBoxes = [];
  let size = { width: 1, height: 1 };
  let camera = { x: 0, y: 0, scale: 1, fit: 1 };
  const cached = new Map();
  const radius = node => node.type === 'author'
    ? Math.min(29, 5 + 4 * Math.sqrt(node.papers.length))
    : node.type === 'topic' ? Math.min(26, 10 + 2.5 * Math.sqrt(node.count)) : 8;

  function layout(nextView) {
    if (cached.has(nextView)) return cached.get(nextView);
    const items = nodes.filter(node => viewTypes[nextView].includes(node.type)).map((node, index) => {
      const distance = 31 * Math.sqrt(index + 1);
      const angle = index * 2.399963;
      return { node, index, r: radius(node), x: distance * Math.cos(angle), y: distance * Math.sin(angle) };
    });
    const byKey = new Map(items.map(item => [item.node.key, item]));
    const edges = allEdges.filter(edge => byKey.has(edge.from) && byKey.has(edge.to) &&
      (edge.kind !== 'shared' || nextView === 'topics'))
      .map(edge => ({ ...edge, a: byKey.get(edge.from), b: byKey.get(edge.to) }));
    settle(items, edges);
    const model = { items, edges, byKey };
    cached.set(nextView, model);
    return model;
  }

  function settle(items, edges) {
    // Use stable initial positions so a reload preserves the layout.
    const iterations = items.length < 80 ? 135 : 88;
    const skipRepulsion = items.length > 400 ? Math.ceil(items.length / 200) : 1;
    for (let step = 0; step < iterations; step++) {
      for (const item of items) {
        item.dx = -item.x * 0.026;
        item.dy = -item.y * 0.026;
      }
      for (let i = 0; i < items.length; i++) {
        const a = items[i];
        for (let j = i + 1 + step % skipRepulsion; j < items.length; j += skipRepulsion) {
          const b = items[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const square = Math.max(10, dx * dx + dy * dy);
          const factor = skipRepulsion * (7500 + a.r * b.r * 14) / (square * Math.sqrt(square));
          a.dx += dx * factor;
          a.dy += dy * factor;
          b.dx -= dx * factor;
          b.dy -= dy * factor;
        }
      }
      for (const edge of edges) {
        const { a, b } = edge;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const rest = edge.kind === 'branch' ? 136 : edge.kind === 'shared' ? 195 : 114;
        const attraction = (edge.kind === 'shared' ? 0.013 : 0.06) * (distance - rest) / distance;
        a.dx += dx * attraction;
        a.dy += dy * attraction;
        b.dx -= dx * attraction;
        b.dy -= dy * attraction;
      }
      const limit = 0.55 + 19 * (1 - step / iterations);
      for (const item of items) {
        const magnitude = Math.hypot(item.dx, item.dy);
        const damping = Math.min(0.62, limit / Math.max(1, magnitude));
        item.x += damping * item.dx;
        item.y += damping * item.dy;
      }
    }
  }

  function fit() {
    const { items } = drawing;
    if (!items.length) return;
    const left = Math.min(...items.map(item => item.x - item.r));
    const right = Math.max(...items.map(item => item.x + item.r));
    const top = Math.min(...items.map(item => item.y - item.r));
    const bottom = Math.max(...items.map(item => item.y + item.r));
    const margin = size.width < 520 ? 48 : 115;
    const scale = Math.min(1.5, (size.width - margin) / (right - left), (size.height - 84) / (bottom - top));
    camera = { x: (left + right) / 2, y: (top + bottom) / 2, scale: Math.max(0.05, scale), fit: Math.max(0.05, scale) };
    schedule();
  }

  function resize() {
    if (!ctx || !canvas.isConnected) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (width < 1 || height < 1) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    size = { width, height };
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    fit();
  }

  const project = item => ({
    x: size.width / 2 + (item.x - camera.x) * camera.scale,
    y: size.height / 2 + (item.y - camera.y) * camera.scale,
    r: Math.max(3, item.r * camera.scale)
  });
  let palette = {};
  function updateColors() {
    const styles = getComputedStyle(document.documentElement);
    const colors = new Set(['ink', 'surface', 'accent', 'line-map', 'border-strong', 'jade', 'teal', 'ocean', 'indigo', 'iris', 'ochre',
      ...topics.map(topic => topic.color)]);
    palette = Object.fromEntries([...colors].map(color => [color, styles.getPropertyValue(`--${color}`).trim()]));
    schedule();
  }

  function colorFor(node) {
    if (node.type === 'topic') return palette[node.color] || palette.teal;
    if (node.type === 'paper') return palette.ocean;
    return palette.iris;
  }

  function schedule() {
    if (ctx && frame == null) frame = requestAnimationFrame(() => {
      frame = undefined;
      draw();
    });
  }

  function draw() {
    ctx.clearRect(0, 0, size.width, size.height);
    const positions = new Map(drawing.items.map(item => [item.node.key, project(item)]));
    const active = item => !selected || nearby.has(item.node.key);
    const emphasis = edge => selected && (edge.from === selected || edge.to === selected);
    const dark = document.documentElement.dataset.theme === 'dark';
    const edgeStyle = dark
      ? { normal: 0.57, shared: 0.34, faded: 0.13, focused: 0.72, width: 0 }
      : { normal: 0.88, shared: 0.78, faded: 0.28, focused: 0.98, width: 0.42 };
    for (const edge of drawing.edges) {
      const a = positions.get(edge.from);
      const b = positions.get(edge.to);
      const bright = emphasis(edge);
      ctx.globalAlpha = selected ? (bright ? edgeStyle.focused : edgeStyle.faded)
        : edge.kind === 'shared' ? edgeStyle.shared : edgeStyle.normal;
      ctx.strokeStyle = bright ? palette.accent : palette['line-map'];
      ctx.lineWidth = edgeStyle.width + (bright ? 1.6
        : edge.kind === 'branch' ? 1.45 : Math.min(1.28, 0.75 + edge.weight * 0.13));
      ctx.setLineDash(edge.kind === 'shared' ? [3, 4] : []);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    for (const item of drawing.items) {
      const { x, y, r } = positions.get(item.node.key);
      const emphasized = item.node.key === selected || item.node.key === hovered;
      const normalOpacity = item.node.type === 'author'
        ? Math.min(1, (dark ? 0.57 : 0.67) + 0.14 * item.node.papers.length) : 0.92;
      ctx.globalAlpha = active(item) || emphasized ? normalOpacity : dark ? 0.27 : 0.39;
      ctx.fillStyle = colorFor(item.node);
      ctx.strokeStyle = palette.surface;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      if (emphasized) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, r + 3, 0, 2 * Math.PI);
        ctx.stroke();
      }
    }
    labelBoxes = [];
    const priority = item => item.node.key === selected || item.node.key === hovered ? 99
      : nearby.has(item.node.key) ? 50 : item.node.type === 'topic' ? 25
      : item.node.type === 'author' ? item.node.papers.length * 2 : 3;
    for (const item of [...drawing.items].sort((a, b) => priority(b) - priority(a))) {
      const { node } = item;
      const focused = node.key === selected || node.key === hovered;
      const context = nearby.has(node.key);
      if (!focused && selected && !context) continue;
      if (!focused && !context && node.type === 'author' && node.papers.length < 2 && camera.scale < 0.95) continue;
      if (!focused && !context && node.type === 'paper' && view !== 'papers' && camera.scale < 0.95) continue;
      const { x, y, r } = positions.get(node.key);
      const fontSize = focused ? 14 : 12;
      ctx.font = `${focused ? 700 : 620} ${fontSize}px system-ui, sans-serif`;
      const max = size.width < 520 ? 23 : 34;
      const label = node.label.length > max ? `${node.label.slice(0, max - 1).trimEnd()}…` : node.label;
      const width = ctx.measureText(label).width;
      const labelX = Math.max(width / 2 + 5, Math.min(size.width - width / 2 - 5, x));
      const labelY = y + r + 14 < size.height - 8 ? y + r + 14 : y - r - 7;
      const box = { key: node.key, l: labelX - width / 2 - 4, r: labelX + width / 2 + 4, t: labelY - fontSize - 2, b: labelY + 4 };
      if (x < 0 || x > size.width || labelY < 10 || labelY > size.height) continue;
      if (!focused && labelBoxes.some(other => box.l < other.r && box.r > other.l && box.t < other.b && box.b > other.t)) continue;
      labelBoxes.push(box);
      ctx.globalAlpha = 1;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      ctx.textAlign = 'center';
      ctx.strokeStyle = palette.surface;
      ctx.fillStyle = palette.ink;
      ctx.strokeText(label, labelX, labelY);
      ctx.fillText(label, labelX, labelY);
    }
    ctx.globalAlpha = 1;
  }

  function element(tag, text, className) {
    const result = document.createElement(tag);
    if (text) result.textContent = text;
    if (className) result.className = className;
    return result;
  }

  function nodeButton(node, suffix = '') {
    const button = element('button', node.label, `network-node network-node-${node.type}`);
    button.type = 'button';
    button.dataset.graphNode = node.key;
    if (suffix) button.append(element('span', suffix));
    return button;
  }

  function list(title, records) {
    if (!records.length) return;
    const heading = element('h3', title);
    const list = element('ul');
    for (const { node, suffix } of records) {
      const row = element('li');
      row.append(nodeButton(node, suffix));
      list.append(row);
    }
    inspector.append(heading, list);
  }

  function paperList(title, ids) {
    list(title, ids.map(id => {
      const node = nodesByKey.get(nodeKey('paper', id));
      return { node, suffix: String(node.year) };
    }));
  }

  function libraryHref(facet, value) {
    const params = new URLSearchParams({ [facet]: value });
    return offline ? `#library?${params}` : `../?${params}#library`;
  }

  function action(text, href) {
    const link = element('a', text, 'subtle-button network-action');
    link.href = href;
    return link;
  }

  function counts(records, getValues) {
    const tallies = new Map();
    for (const record of records) for (const id of getValues(record)) tallies.set(id, (tallies.get(id) ?? 0) + 1);
    return [...tallies].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  const nodeCount = (count, label) => `${count} ${label}${count === 1 ? '' : 's'}`;
  const topicList = records => records.map(([id, count]) => ({
    node: nodesByKey.get(nodeKey('topic', id)), suffix: nodeCount(count, 'paper')
  }));
  function renderInspector() {
    inspector.replaceChildren();
    const node = nodesByKey.get(selected);
    if (!node) {
      inspector.append(element('h2', 'Explore the network'), element('p',
        `${nodeCount(topics.length, 'topic')}, ${nodeCount(papers.length, 'paper')}, and ${nodeCount(authors.length, 'researcher')} in the atlas.`));
      list('Start with a theme', topics.filter(topic => !topic.parent).map(({ id, count }) => ({
        node: nodesByKey.get(nodeKey('topic', id)), suffix: nodeCount(count, 'paper')
      })));
      return;
    }
    inspector.append(element('p', typeLabel[node.type], 'mono network-kind'), element('h2', node.label));
    if (node.type === 'topic') {
      const ids = topicPapers.get(node.id);
      const subtopics = children.get(node.id).map(id => [id, nodesByKey.get(nodeKey('topic', id)).count]);
      const ties = [...sharedTopics.get(node.id)].sort((a, b) => b[1] - a[1]).slice(0, 5);
      inspector.append(element('p', `${nodeCount(ids.length, 'paper')} · ${nodeCount(new Set(ids.flatMap(id => nodesByKey.get(nodeKey('paper', id)).authors)).size, 'researcher')}.`),
        action('View topic papers', libraryHref('topic', node.id)));
      list('Subtopics', topicList(subtopics));
      list('Connected through shared papers', topicList(ties));
      paperList('Papers', ids);
    } else if (node.type === 'author') {
      const authored = node.papers.map(id => nodesByKey.get(nodeKey('paper', id)));
      const themes = counts(authored, paper => paper.topics);
      inspector.append(element('p', `${nodeCount(authored.length, 'paper')} across ${nodeCount(themes.length, 'tagged topic')}. Circle size reflects representation in this atlas.`),
        action('View all papers by this author', libraryHref('author', node.id)));
      paperList('Papers in the atlas', node.papers);
      list('Links across topics', topicList(themes));
    } else {
      inspector.append(element('p', `${node.year} · ${nodeCount(node.authors.length, 'author')}`),
        action('Read the paper note', offline ? `#/papers/${node.id}/` : `../papers/${node.id}/`));
      list('Topics', node.topics.map(id => ({ node: nodesByKey.get(nodeKey('topic', id)) })));
      list('Researchers', node.authors.map(id => ({ node: nodesByKey.get(nodeKey('author', id)) })));
      if (node.methods.length) {
        inspector.append(element('h3', 'Methods'));
        const tags = element('div', '', 'method-tags');
        for (const method of node.methods) {
          const link = element('a', method.label, 'tag tone-teal');
          link.href = libraryHref('method', method.id);
          tags.append(link);
        }
        inspector.append(tags);
      }
    }
  }

  function updateSelection() {
    nearby = new Set([selected]);
    for (const edge of drawing.edges) {
      if (edge.from === selected) nearby.add(edge.to);
      if (edge.to === selected) nearby.add(edge.from);
    }
    reset.hidden = !selected;
    renderInspector();
    schedule();
  }

  function changeView(next) {
    view = next;
    drawing = layout(view);
    for (const button of controls) button.setAttribute('aria-pressed', String(button.dataset.graphView === view));
    caption.textContent = instructions[view];
    hovered = '';
    fit();
    updateSelection();
  }

  function select(key) {
    const node = nodesByKey.get(key);
    if (!node) return;
    selected = key;
    if (!drawing.byKey.has(key)) changeView({ topic: 'topics', paper: 'papers', author: 'authors' }[node.type]);
    else updateSelection();
  }

  function renderMatches() {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    matches.replaceChildren();
    matches.hidden = !terms.length;
    if (!terms.length) return;
    const results = nodes.filter(node => terms.every(term =>
      `${node.label} ${node.title ?? ''} ${typeLabel[node.type]}`.toLowerCase().includes(term))).slice(0, 10);
    if (!results.length) matches.append(element('p', 'No matching nodes.'));
    for (const node of results) matches.append(nodeButton(node, typeLabel[node.type]));
  }

  app.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { graphView, graphNode, graphZoom } = button.dataset;
    if (graphView) {
      if (!viewTypes[graphView].includes(nodesByKey.get(selected)?.type)) selected = '';
      changeView(graphView);
    } else if (graphNode) {
      const fromSearch = matches.contains(button);
      select(graphNode);
      if (fromSearch) {
        input.value = '';
        renderMatches();
      }
      const heading = inspector.querySelector('h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: !fromSearch });
    } else if (button === reset) {
      selected = '';
      updateSelection();
    } else if (graphZoom === 'fit') {
      fit();
    } else if (graphZoom) {
      zoom(graphZoom === 'in' ? 1.3 : 1 / 1.3);
    }
  });
  input.addEventListener('input', renderMatches);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      matches.querySelector('button')?.click();
    }
    if (event.key === 'Escape') {
      input.value = '';
      renderMatches();
    }
  });

  function zoom(factor, x = size.width / 2, y = size.height / 2) {
    const next = Math.max(camera.fit * 0.72, Math.min(camera.fit * 7, camera.scale * factor));
    const weight = 1 / camera.scale - 1 / next;
    camera.x += (x - size.width / 2) * weight;
    camera.y += (y - size.height / 2) * weight;
    camera.scale = next;
    schedule();
  }

  function locate(x, y) {
    const label = labelBoxes.find(box => box.l <= x && box.r >= x && box.t <= y && box.b >= y);
    let nearest = label?.key ?? '';
    let distance = Number.POSITIVE_INFINITY;
    for (const item of drawing.items) {
      const point = project(item);
      const gap = Math.hypot(x - point.x, y - point.y);
      if (gap < Math.max(8, point.r + 3) && gap < distance) {
        distance = gap;
        nearest = item.node.key;
      }
    }
    return nearest;
  }
  function pointer(event) {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    const start = pointer(event);
    press = { id: event.pointerId, x: start.x, y: start.y, start, moved: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', event => {
    const point = pointer(event);
    if (press?.id === event.pointerId) {
      if (Math.hypot(point.x - press.start.x, point.y - press.start.y) > 5) press.moved = true;
      if (press.moved) {
        camera.x -= (point.x - press.x) / camera.scale;
        camera.y -= (point.y - press.y) / camera.scale;
        Object.assign(press, point);
        canvas.dataset.dragging = '';
      }
    } else {
      hovered = locate(point.x, point.y);
      canvas.style.cursor = hovered ? 'pointer' : '';
    }
    schedule();
  });
  canvas.addEventListener('pointerup', event => {
    if (press?.id !== event.pointerId) return;
    if (!press.moved) {
      const point = pointer(event);
      select(locate(point.x, point.y));
    }
    press = undefined;
    delete canvas.dataset.dragging;
  });
  canvas.addEventListener('pointercancel', () => {
    press = undefined;
    delete canvas.dataset.dragging;
  });
  canvas.addEventListener('pointerleave', () => { hovered = ''; schedule(); });
  canvas.addEventListener('wheel', event => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    const point = pointer(event);
    zoom(Math.exp(-0.004 * event.deltaY), point.x, point.y);
  }, { passive: false });
  const observer = new ResizeObserver(resize);
  const theme = new MutationObserver(updateColors);
  changeView('topics');
  observer.observe(canvas);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  updateColors();
  resize();

  return () => {
    observer.disconnect();
    theme.disconnect();
    if (frame != null) cancelAnimationFrame(frame);
  };
}

const disposeResearchGraph = mountResearchGraph();
