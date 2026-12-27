/** Generate the public documentation from the same catalogue and files as the editor. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import MarkdownIt from 'markdown-it';
import { createRegistry } from '@geomira/kernel/registry';
import { parsePortable } from '@geomira/lang/portable';
import { encodeShareChecked } from '@geomira/editor/share';
import { chapters, type Manual, type Page, type Result, type Section } from './pages';
import { centers, functions, paletteTable, shortcuts } from './reference';
import { archive } from './archive';
import { centerExample } from './center-examples';
export { renderPage } from './layout';

function exampleLink(root: string) {
  const registry = createRegistry();
  const links = new Map<string, string>();
  return (id: string) => {
    const link = links.get(id);
    if (link) return link;
    const base = id.startsWith('benchmarks/') ? '../../docs' : '../../examples';
    const file = join(root, base, id + '.geo');
    const source = id.startsWith('centers/') ? centerExample(id) : readFileSync(file, 'utf8');
    const { doc, diagnostics } = parsePortable(source, registry);
    if (diagnostics.length)
      throw new Error(
        'Invalid documentation example ' + id + ': ' + (diagnostics[0]?.message ?? ''),
      );
    const share = encodeShareChecked(doc);
    if (!share.ok) throw new Error(share.reason);
    const url = '../' + share.fragment;
    links.set(id, url);
    return url;
  };
}

function screenshots(root: string, html: string) {
  return html.replace(
    /<p><img src="\.\.\/((?:guide|manual)\/[a-z0-9-]+\.png)" alt="([^"]+)" title="([^"]+)"><\/p>/gu,
    (_, file: string, alt: string, caption: string) => {
      const bytes = readFileSync(join(root, 'public', file));
      const width = bytes.readUInt32BE(16),
        height = bytes.readUInt32BE(20);
      // Reserve the scaled size before a lazy screenshot loads. Otherwise a
      // late image can move a linked contest problem out of view (ADR-0319).
      const scale = Math.min(1, 580 / height);
      return `<figure><a href="../${file}" data-zoom aria-label="Enlarge image. ${alt}"><img src="../${file}" width="${String(Math.round(width * scale))}" height="${String(Math.round(height * scale))}" alt="${alt}" loading="lazy" decoding="async"></a><figcaption>${caption}</figcaption></figure>`;
    },
  );
}

function editorLinks(html: string, link: (id: string) => string) {
  return html
    .replace(
      /href="example:((?:manual|guide|benchmarks|centers)\/[a-z0-9-]+)"/gu,
      (_, id: string) => 'href="' + link(id) + '"',
    )
    .replace(
      /href="(\.\.\/#(?:s=|examples\/|shortlist)[^"]*)"/gu,
      'href="$1" target="_blank" rel="noreferrer" class="example" title="Preview in Geomira in a new tab"',
    )
    .replace(
      /class="example" ([^>]+)>([^<]+)<\/a>/gu,
      'class="example" $1>$2<span aria-hidden="true" class="new-tab"></span></a>',
    );
}

function headings(html: string, slug: string, toc: Section[], search: Result[], group: string) {
  return html.replace(/<h2>(.*?)<\/h2>/gu, (_, label: string) => {
    const title = label
      .replace(/<[^>]+>/gu, '')
      .replaceAll('&amp;', '&')
      .replaceAll('&#39;', "'");
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gu, '-')
      .replace(/^-|-$/gu, '');
    if (!id || toc.some((section) => section.id === id))
      throw new Error('Non-unique heading in ' + slug + ' ' + title);
    toc.push({ id, title });
    search.push({ title, href: slug + '.html#' + id, group, words: '' });
    return `<h2 id="${id}"><a href="#${id}">${label}</a></h2>`;
  });
}

/** Adapt repository-relative references to the published pages. */
function language(source: string) {
  return source
    .slice(source.indexOf('## Grammar'))
    .replace('../examples/isl/isl-2025-g1.geo', '../#examples/isl-2025-g1')
    .replace('workspace.md#explore-a-drawing', 'discover.html');
}

function indexSections(body: string, slug: string, toc: Section[], search: Result[]) {
  // Make prose searchable as well as titles. Large generated tables have individual entries.
  if (!['keyboard', 'palette', 'functions'].includes(slug)) {
    for (const [index, section] of body
      .split(/<h2 id="/u)
      .slice(1)
      .entries()) {
      const row = search.find((r) => r.href === slug + '.html#' + (toc[index]?.id ?? ''));
      if (row)
        row.words =
          section
            .split('</h2>')[1]
            ?.split('<table class="centers">')[0]
            ?.split('<details class="contest-list">')[0]
            ?.replace(/<[^>]*>/gu, ' ')
            .replace(/\s+/gu, ' ')
            .trim() ?? '';
    }
  }
}

export function loadManual(root: string): Manual {
  const text = (id: string) => readFileSync(join(root, id + '.md'), 'utf8');
  const md = new MarkdownIt({ html: false, linkify: false });
  const link = exampleLink(root);
  const search: Result[] = [];
  const pages: Page[] = chapters.map((chapter) => {
    const { slug, title, group, words } = chapter;
    const source = text('src/manual/pages/' + slug).trim();
    const [first, description, ...article] = source.split(/\n\n+/u);
    if (!first?.startsWith('# ') || !description || !article.length)
      throw new Error('Incomplete page ' + slug);
    const heading = first.slice(2).trim();
    const intro = editorLinks(md.renderInline(description), link);
    const toc: Section[] = [];
    search.push({
      title: heading,
      group,
      words: title + ' ' + words + ' ' + description,
      href: slug + '.html',
    });
    let html = md.render(article.join('\n\n'));
    switch (slug) {
      case 'archive':
        html += archive(root, search);
        break;
      case 'palette':
        html += paletteTable(search);
        break;
      case 'keyboard':
        html += shortcuts();
        break;
      case 'functions':
        html += functions(text('../../docs/tools'), md, search);
        break;
      case 'kimberling':
        html += centers(search);
        break;
      case 'language':
        html += md.render(language(text('../../docs/language')));
        break;
      default:
        break;
    }
    html = editorLinks(screenshots(root, html), link);
    html = html
      .replaceAll('<table', '<div class="table-scroll"><table')
      .replaceAll('</table>', '</table></div>');
    const body = headings(html, slug, toc, search, title);
    indexSections(body, slug, toc, search);
    return { ...chapter, heading, intro, body, toc };
  });
  return { pages, search };
}
