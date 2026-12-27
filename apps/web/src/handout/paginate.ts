/** Paginate the actual typeset DOM at the chosen physical paper size. Printed sheets reuse
 * these exact fragments. A formula and its accessibility annotation always stay together. */
function sheet(pages: HTMLElement, numbered: boolean) {
  const slot = document.createElement('div'),
    page = document.createElement('article');
  const body = document.createElement('div');
  slot.className = 'pdf-slot';
  page.className = 'pdf-sheet';
  body.className = 'pdf-content';
  page.append(body);
  if (numbered) {
    const number = document.createElement('footer');
    number.textContent = String(pages.childElementCount + 1);
    page.append(number);
  }
  slot.append(page);
  pages.append(slot);
  return body;
}

interface Boundary {
  node: Node;
  offset: number;
}
function breakpoints(block: HTMLElement, characters: boolean): Boundary[] {
  const points: Boundary[] = [];
  function visit(node: Node) {
    if (node instanceof Text) {
      if (characters) {
        const segments = new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(
          node.data,
        );
        for (const part of segments)
          points.push({ node, offset: part.index + part.segment.length });
      } else {
        for (const match of node.data.matchAll(/\S+\s*|\s+/gu))
          points.push({ node, offset: match.index + match[0].length });
      }
    } else if (
      node instanceof Element &&
      (node.matches('.katex, math, svg, br, tr') || !node.firstChild)
    ) {
      if (node.parentNode)
        points.push({
          node: node.parentNode,
          offset: Array.prototype.indexOf.call(node.parentNode.childNodes, node) + 1,
        });
    } else node.childNodes.forEach(visit);
  }
  block.childNodes.forEach(visit);
  return points;
}

function part(block: HTMLElement, point: Boundary, before: boolean) {
  // At the end of an inline or list item, cut after the whole element so the
  // following page does not start with an empty list marker or styled span.
  let { node, offset } = point;
  while (
    node !== block &&
    node.parentNode &&
    offset === (node instanceof Text ? node.length : node.childNodes.length)
  ) {
    offset = Array.from(node.parentNode.childNodes).findIndex((child) => child === node) + 1;
    node = node.parentNode;
  }
  const range = document.createRange();
  range.selectNodeContents(block);
  if (before) range.setEnd(node, offset);
  else range.setStart(node, offset);
  const outer = block.cloneNode(false);
  if (!(outer instanceof HTMLElement)) throw new Error('Invalid article block');
  outer.append(range.cloneContents());
  return outer;
}

function fits(body: HTMLElement) {
  return body.scrollHeight <= body.clientHeight && body.scrollWidth <= body.clientWidth + 1;
}

/** Largest prefix that fits, measured by the browser with the same margins and fonts. */
function split(block: HTMLElement, body: HTMLElement, characters = false): HTMLElement | null {
  const points = breakpoints(block, characters);
  let lo = 0,
    hi = points.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2),
      point = points[mid - 1];
    if (!point) break;
    const trial = part(block, point, true);
    body.append(trial);
    if (fits(body)) lo = mid;
    else hi = mid - 1;
    trial.remove();
  }
  const end = points[lo - 1];
  if (!end)
    return !characters && !body.childElementCount && block.textContent
      ? split(block, body, true)
      : null;
  body.append(part(block, end, true));
  return part(block, end, false);
}

// A font finishing its load can repaginate between aiming at a resize
// handle and pressing it. Keep an unchanged figure and its controls alive.
function copyBlock(piece: Element, figures: ReadonlyMap<string, HTMLElement>) {
  const block = piece.cloneNode(true);
  if (!(block instanceof HTMLElement) || block.tagName !== 'FIGURE') return block;
  block.tabIndex = 0;
  const previous = figures.get(block.dataset['section'] ?? '');
  return previous?.isEqualNode(block) ? previous : block;
}

export function paginate(source: HTMLElement, pages: HTMLElement, numbered: boolean): string {
  const figures = new Map<string, HTMLElement>();
  for (const figure of pages.querySelectorAll<HTMLElement>('.pdf-content > figure')) {
    const section = figure.dataset['section'];
    if (section) figures.set(section, figure);
  }
  pages.replaceChildren();
  let body: HTMLElement | undefined;
  let hasSection = false;
  for (const original of source.children) {
    if (original.hasAttribute('data-page-break')) {
      // Keep the title with the first section. Defer a new sheet until actual content
      // arrives, so empty writing, repeated breaks and a trailing break cost no paper.
      if (hasSection) body = undefined;
      continue;
    }
    const pieces = original.hasAttribute('data-writing') ? original.children : [original];
    for (const piece of pieces) {
      let block = copyBlock(piece, figures);
      if (!(block instanceof HTMLElement)) continue;
      body ??= sheet(pages, numbered);
      if (original.hasAttribute('data-section')) hasSection = true;
      block.dataset['section'] = original.getAttribute('data-section') ?? '';
      for (const list of [block, ...block.querySelectorAll('ol')]) {
        if (list instanceof HTMLOListElement) {
          Array.from(list.children).forEach((li, i) => {
            li.setAttribute('value', String(list.start + i));
          });
        }
      }
      while (block instanceof HTMLElement) {
        const occupied = body.childElementCount > 0;
        body.append(block);
        if (fits(body)) break;
        block.remove();
        const remainder: HTMLElement | null = original.hasAttribute('data-writing')
          ? split(block, body)
          : null;
        if (remainder) block = remainder;
        else if (!occupied) {
          body.append(block);
          return 'A block exceeds the printable area. Reduce its size or the page margins, or split the text.';
        }
        body = sheet(pages, numbered);
      }
    }
  }
  return '';
}
