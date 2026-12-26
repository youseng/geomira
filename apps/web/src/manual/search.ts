/** The documentation index contains only public text and local article addresses. */
export interface Result {
  title: string;
  group: string;
  href: string;
  words: string;
}

function valid(r: unknown): r is Result {
  return (
    typeof r === 'object' &&
    r !== null &&
    'title' in r &&
    typeof r.title === 'string' &&
    'group' in r &&
    typeof r.group === 'string' &&
    'words' in r &&
    typeof r.words === 'string' &&
    'href' in r &&
    typeof r.href === 'string' &&
    /^[a-z-]+\.html(?:#[a-z0-9_-]+)?$/u.test(r.href)
  );
}

async function readIndex() {
  const response = await fetch('search.json');
  if (!response.ok) throw new Error('Index unavailable');
  const rows: unknown = await response.json();
  if (!Array.isArray(rows) || !rows.every(valid)) throw new Error('Unreadable index');
  return rows;
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replaceAll(/\p{M}/gu, '')
    .replace(/\bx\s*\(?\s*(\d+)\s*\)?/gu, 'x$1 ')
    .replaceAll(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

// The public index is immutable. Normalize it once per page, not once per keystroke.
const normalized = new WeakMap<Result, { label: string; words: string }>();
function searchable(row: Result) {
  const current = normalized.get(row);
  if (current) return current;
  const label = normalize(row.title);
  const item = { label, words: label + ' ' + normalize(row.group + ' ' + row.words) };
  normalized.set(row, item);
  return item;
}

export function results(rows: readonly Result[], query: string): Result[] {
  const q = normalize(query);
  if (!q)
    return ['geogebra', 'basics', 'inversion', 'kimberling', 'pdf', 'palette', 'functions'].flatMap(
      (slug) => rows.filter((r) => r.href === slug + '.html'),
    );
  const terms = q.split(' ');
  const matches: { row: Result; score: number }[] = [];
  for (const row of rows) {
    const { label, words } = searchable(row);
    if (!terms.every((t) => words.includes(t))) continue;
    let score = 7;
    if (row.title.toLowerCase() === query.trim().toLowerCase()) score = 0;
    else if (
      row.href.startsWith('archive.html#problem-') &&
      row.href.slice('archive.html#problem-'.length).replaceAll('-', '') === q.replaceAll(' ', '')
    )
      score = 0;
    else if (label === q) score = 1;
    else if (label.startsWith(q + ' ')) score = 2;
    else if (label.includes(q)) score = 3;
    else if (terms.every((t) => label.includes(t))) score = 4;
    else if (words.includes(q)) score = 5;
    else if (!row.href.includes('#')) score = 6;
    matches.push({ row, score });
  }
  return matches.sort((a, b) => a.score - b.score).map((m) => m.row);
}

function suggestion(row: Result) {
  const link = document.createElement('a');
  link.href = row.href;
  const title = document.createElement('strong');
  title.textContent = row.title;
  const group = document.createElement('span');
  group.textContent = row.group;
  link.append(title, group);
  return link;
}

function navigation(input: HTMLInputElement, list: HTMLElement, status: HTMLElement) {
  let links: HTMLAnchorElement[] = [];
  let cursor = 0;
  function mark(index: number) {
    links[cursor]?.removeAttribute('data-current');
    cursor = index;
    const active = links[cursor];
    active?.setAttribute('data-current', '');
    const announce = list.parentElement?.querySelector('[data-suggestion]');
    if (announce)
      announce.textContent = active?.getAttribute('aria-label') ?? active?.innerText ?? '';
    active?.scrollIntoView({ block: 'nearest' });
  }
  input.onkeydown = (event) => {
    if (event.isComposing) return;
    const key = event.key;
    if (key === 'Enter') {
      event.preventDefault();
      links[cursor]?.click();
    }
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      mark(Math.max(0, Math.min(links.length - 1, cursor + (key === 'ArrowDown' ? 1 : -1))));
    }
  };
  return (rows: Result[]) => {
    const matches = results(rows, input.value);
    links = matches.slice(0, 50).map(suggestion);
    list.replaceChildren(...links);
    mark(0);
    status.textContent = !input.value.trim()
      ? 'Suggested pages'
      : matches.length === 0
        ? 'No matches. Try a shorter term or a tool name.'
        : (matches.length > 50 ? 'Showing 50 of ' : '') +
          String(matches.length) +
          (matches.length === 1 ? ' match' : ' matches') +
          ' · ↑ and ↓ to choose, Enter to open';
  };
}

export function search() {
  const modal = document.querySelector<HTMLDialogElement>('#finder');
  const button = document.querySelector<HTMLButtonElement>('.lookup');
  const input = modal?.querySelector('input');
  const status = modal?.querySelector('p');
  const list = modal?.querySelector<HTMLElement>('.matches');
  if (!modal || !button || !input || !status || !list) return;

  let rows: Result[] | undefined;
  const choice = navigation(input, list, status);
  const update = () => {
    if (rows) choice(rows);
  };
  const show = async () => {
    modal.showModal();
    input.focus();
    input.select();
    if (!rows) {
      status.textContent = 'Loading the index…';
      try {
        rows = await readIndex();
      } catch {
        status.textContent = 'Search is unavailable. Close search to browse Contents.';
        return;
      }
    }
    update();
  };
  button.hidden = false;
  button.onclick = () => {
    void show();
  };
  input.oninput = update;
  list.onclick = (e) => {
    if (e.target instanceof Element && e.target.closest('a')) modal.close();
  };
  document.addEventListener('keydown', (event) => {
    if (
      event.key === '/' &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.defaultPrevented &&
      !document.querySelector('dialog[open]')
    ) {
      event.preventDefault();
      void show();
    }
  });
}
