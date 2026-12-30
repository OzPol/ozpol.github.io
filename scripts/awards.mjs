import MarkdownIt from 'markdown-it';

const publicColumns = ['Date', 'Award', 'Organization'];
const fullColumns = [...publicColumns, 'Amount (USD)', 'Notes'];

// Read the same tables GitHub renders. Each level-two heading starts a group.
// Only named public fields cross from an optional private record into the Atlas.
export function readAwards(source, { allowPrivate = false } = {}) {
  const tokens = new MarkdownIt().parse(source, {});
  const groups = [];
  const seen = new Set();
  let group, row, header;
  for (const [i, token] of tokens.entries()) {
    if (token.type === 'heading_open' && token.tag === 'h2') {
      group = { label: tokens[i + 1].content, awards: [] };
      groups.push(group);
    }
    if (token.type === 'tr_open') {
      row = [];
      header = tokens[i + 1].type === 'th_open';
    }
    if (token.type === 'inline' && row) row.push(token.content.trim());
    if (token.type !== 'tr_close') continue;

    const [date, title, detail] = row;
    if (header) {
      const columns = allowPrivate && row.length === fullColumns.length ? fullColumns : publicColumns;
      if (!group || row.length !== columns.length || row.some((name, j) => name !== columns[j])) {
        throw new Error('Expected an award table under a ## heading with columns ' + columns.join(', '));
      }
    } else {
      const key = JSON.stringify([date, title, detail]).toLowerCase();
      if (!title || !detail || seen.has(key)) throw new Error('Incomplete or duplicate award: ' + title);
      seen.add(key);
      group.awards.push({ date, title, detail });
    }
    row = null;
  }
  if (!groups.length || groups.some(g => !g.awards.length)) throw new Error('Missing awards table or rows');
  return groups;
}

export function publicAwardsMarkdown(groups) {
  const lines = ['# Honors & Awards'];
  for (const { label, awards } of groups) {
    lines.push('', '## ' + label, '', '| Date | Award | Organization |', '| --- | --- | --- |');
    for (const { date, title, detail } of awards) {
      const fields = [date, title, detail].map(value => value.replaceAll('|', '\\|'));
      lines.push('| ' + fields.join(' | ') + ' |');
    }
  }
  const result = lines.join('\n') + '\n';
  if (/\$\s*\d|\bUSD\b/i.test(result)) throw new Error('Check the public award fields for amounts');
  return result;
}
