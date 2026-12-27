import type { Manual, Page } from './pages';
import { escape } from './reference';

function directory(page: Page, book: Manual) {
  let group = '';
  const links = book.pages
    .map((p) => {
      const heading =
        p.group === group ? '' : '<strong class="kicker">' + escape(p.group) + '</strong>';
      group = p.group;
      const current = p === page ? ' aria-current="page"' : '';
      return `${heading}<a href="${p.slug}.html"${current}>${escape(p.title)}</a>`;
    })
    .join('');
  return `<nav aria-label="Documentation pages" id="directory">${links}
 <strong class="kicker">Worked examples</strong><a href="../guide.html">Olympiad walkthroughs</a>
 <a href="../about.html">About Geomira</a></nav>`;
}

function sections(page: Page) {
  if (!page.toc.length) return '';
  return `<nav aria-label="On this page" class="on-page"><strong class="kicker">On this page</strong>${page.toc
    .map((s) => `<a href="#${s.id}">${escape(s.title)}</a>`)
    .join('')}</nav>`;
}

function next(page: Page, book: Manual) {
  const i = book.pages.indexOf(page);
  const prev = book.pages[i - 1],
    next = book.pages[i + 1];
  return `<nav aria-label="Continue reading" class="paging">
 ${prev ? `<a href="${prev.slug}.html"><span>← Previous</span>${escape(prev.title)}</a>` : ''}
 ${next ? `<a rel="next" href="${next.slug}.html"><span>Next →</span>${escape(next.title)}</a>` : ''}
 </nav>`;
}

function front() {
  return `<div class="start">
 <a href="geogebra.html"><b>Coming from GeoGebra? →</b><span>Import an editable 2D figure from a .ggb file.</span></a>
 <a href="basics.html"><b>Start a construction →</b><span>Draw a triangle and test it by dragging.</span></a>
 </div>
 <section class="route"><div><span class="kicker">One figure · Two workflows</span>
 <h2>The Nagel line</h2>
 <p>Put four centers on the same line, check the ratios and turn the argument into a one-page handout.</p>
 <a href="kimberling.html">1. Construct X(8) and X(10) →</a><a href="pdf.html">2. Export the write-up to PDF →</a></div>
 <a href="kimberling.html" aria-label="Explore the Nagel line in Kimberling centers">
 <svg viewBox="0 0 360 214" aria-hidden="true">
 <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"><path d="M17 176L89 32 341 176Z"/>
 <path stroke="#245dd2" stroke-width="1.6" d="M8 78.39L348 198.02"/></g>
 <g fill="currentColor"><circle cx="17" cy="176" r="2.4"/><circle cx="89" cy="32" r="2.4"/><circle cx="341" cy="176" r="2.4"/>
 <text x="84" y="23">A</text><text x="5" y="198">B</text><text x="338" y="198">C</text>
 <circle cx="149" cy="128" r="2.9"/><text x="138" y="148">G</text></g>
 <g fill="#1456bf"><circle cx="114.38" cy="115.82" r="3"/><text x="115" y="105">I</text></g>
 <g fill="#007260"><circle cx="166.31" cy="134.09" r="3"/><text x="165" y="123">S</text></g>
 <g fill="#7734be"><circle cx="218.24" cy="152.37" r="3"/><text x="218" y="170">N</text></g>
 </svg></a></section>`;
}

function topbar() {
  return `<a href="#article" class="skip">Skip to article</a>
 <header><div class="bar">
 <a class="brand" href="index.html" aria-label="Geomira documentation"><svg aria-hidden="true" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18.5"/><path d="M17 4.19 5.5 30.37H38.5Z"/><g fill="currentColor"><circle cx="17" cy="4.19" r="2"/><circle cx="5.5" cy="30.37" r="2"/><circle cx="38.5" cy="30.37" r="2"/></g></svg>Geom<em>ira</em><span>Docs</span></a>
 <button class="lookup" type="button" aria-label="Search documentation" aria-haspopup="dialog" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg><span>Search documentation</span><kbd>/</kbd></button>
 <a class="workshops" href="../guide.html">Olympiad walkthroughs</a>
 <a class="open" href="../" target="_blank" rel="noreferrer">Open editor <span aria-hidden="true" class="new-tab"></span></a>
 </div>
 <div class="compact" hidden><button aria-controls="directory" aria-expanded="false" type="button">Contents</button><a href="../guide.html">Olympiad walkthroughs</a></div>
 </header>`;
}

const dialogs = `<dialog id="finder" aria-label="Search documentation">
 <form method="dialog"><input type="search" aria-label="Search documentation" placeholder="Try X(8), invert or PDF" autocomplete="off" spellcheck="false" autofocus><button type="submit">Close</button></form>
 <p role="status"></p><span data-suggestion aria-live="polite" aria-atomic="true"></span><div class="matches"></div></dialog>
 <dialog id="zoom" aria-label="Enlarged screenshot"><form method="dialog"><button>Close</button></form><div></div></dialog>`;

export function renderPage(page: Page, book: Manual) {
  const home = page.slug === 'index';
  return `${topbar()}<div class="frame${home ? ' home' : ''}">${directory(page, book)}
 <main id="article">
 <div class="kicker crumb">${home ? 'User manual' : '<a href="index.html">Documentation</a> / ' + escape(page.group)}</div>
 <h1>${escape(page.heading)}</h1>
 <p class="intro">${page.intro}</p>${home ? front() : ''}
 ${page.body}
 ${next(page, book)}
 <footer><a href="#article">Back to top ↑</a><a href="../about.html">About Geomira</a></footer>
 </main>${home ? '' : sections(page)}</div>${dialogs}`;
}
