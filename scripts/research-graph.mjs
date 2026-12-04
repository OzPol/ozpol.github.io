export function researchGraph({ stats, papers }) {
  const authors = new Map();
  for (const paper of papers) {
    for (const author of paper.authorData) {
      if (!authors.has(author.id)) authors.set(author.id, { ...author, papers: [] });
      authors.get(author.id).papers.push(paper.slug);
    }
  }
  const network = {
    topics: stats.map(({ id, label, parent, color, count }) => ({ id, label, parent, color, count })),
    papers: papers.map(paper => ({
      id: paper.slug, label: paper.cardTitle ?? paper.title, title: paper.title, year: paper.citation.year,
      topics: paper.topics, membership: paper.topicIds,
      authors: paper.authorData.map(author => author.id), methods: paper.methodData.map(({ id, label }) => ({ id, label }))
    })),
    authors: [...authors.values()].sort((a, b) => a.label.localeCompare(b.label))
  };
  const data = JSON.stringify(network).replaceAll('<', '\\u003c');
  return `<article class="entry network-page">
    <header class="entry-head">
      <a class="back-link" href="../#map">← Research map</a>
      <h1>Research graph</h1>
      <p class="entry-dek">Follow a topic into the literature, trace the papers it shares with another field, or see where a researcher’s work appears in the atlas.</p>
    </header>
    <div class="network-workspace" data-research-graph>
      <div class="network-chart">
        <div class="network-toolbar">
          <div class="network-views" role="group" aria-label="Graph view">
            <button type="button" data-graph-view="topics" aria-pressed="true">Topics</button>
            <button type="button" data-graph-view="papers" aria-pressed="false">Papers</button>
            <button type="button" data-graph-view="authors" aria-pressed="false">Researchers</button>
            <button type="button" data-graph-view="all" aria-pressed="false">All</button>
          </div>
          <button type="button" class="network-reset" data-graph-reset hidden>Clear selection</button>
        </div>
        <div class="network-surface">
          <canvas data-graph-canvas aria-label="Interactive research network. Use the node lookup to explore with a keyboard." role="img"></canvas>
          <div class="network-zoom" role="group" aria-label="Graph zoom">
            <button type="button" data-graph-zoom="out" aria-label="Zoom out">−</button>
            <button type="button" data-graph-zoom="fit">Fit</button>
            <button type="button" data-graph-zoom="in" aria-label="Zoom in">+</button>
          </div>
        </div>
        <div class="network-caption">
          <span data-graph-caption>Lines connect themes, subtopics, and topics that share papers.</span>
          <div class="network-legend">
            <span class="legend-topic">Topic</span><span class="legend-paper">Paper</span><span class="legend-author">Researcher</span>
          </div>
        </div>
      </div>
      <aside class="network-inspector" aria-label="Explore graph nodes">
        <label class="network-lookup"><span>Find a node</span><input type="search" placeholder="Topic, paper, or researcher" autocomplete="off" data-graph-search></label>
        <div class="network-matches" data-graph-matches hidden></div>
        <section class="network-context" data-graph-context aria-label="Graph selection"></section>
        <noscript><a href="../#library">Browse the paper library</a></noscript>
      </aside>
      <script id="atlas-network-data" type="application/json">${data}</script>
    </div>
  </article>`;
}
