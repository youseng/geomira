import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import type { EditorState } from '@geomira/editor/state';
import { type Size, type Viewport } from '@geomira/scene/viewport';
import { renderWriteUp } from '../writeup-layout';
import { DiagramFigure } from './DiagramFigure';
import { pageDimensions, type Section, type Writing } from './model';
import type { PageOptions } from './PageControls';
import { usePreviewInput } from './preview-input';
import { paginate } from './paginate';

const WritingBlock = memo(function WritingBlock({ section }: { section: Writing }) {
  const html = useMemo(() => renderWriteUp(section.source), [section.source]);
  return (
    <div data-writing="" data-section={section.id} dangerouslySetInnerHTML={{ __html: html }} />
  );
});
interface Props {
  state: EditorState;
  size: Size;
  sections: Section[];
  page: PageOptions;
  select: (id: number) => void;
  pan: (id: number, viewport: Viewport) => void;
  resize: (id: number, width: number) => void;
  report: (count: number, problem: string, warnings: string[]) => void;
}

/** Print the same composed sheets outside the native dialog's top layer. Browser printing
 * is synchronous with beforeprint, including when invoked via the browser's own menu. */
function usePrintSheets(pages: React.RefObject<HTMLDivElement | null>, title: string) {
  useEffect(() => {
    let copy: HTMLElement | undefined, previous: string | undefined;
    const finish = () => {
      copy?.remove();
      copy = undefined;
      if (previous !== undefined) document.title = previous;
      previous = undefined;
    };
    const prepare = () => {
      finish();
      if (!pages.current || pages.current.dataset['ready'] !== 'true') return;
      const clone = pages.current.cloneNode(true);
      if (!(clone instanceof HTMLElement)) return;
      copy = clone;
      copy.id = 'pdf-print';
      document.body.append(copy);
      previous = document.title;
      if (title.trim()) document.title = title;
    };
    window.addEventListener('beforeprint', prepare);
    window.addEventListener('afterprint', finish);
    return () => {
      window.removeEventListener('beforeprint', prepare);
      window.removeEventListener('afterprint', finish);
      finish();
    };
  }, [pages, title]);
}

export function HandoutPreview(p: Props) {
  const { page, sections, size, state, report } = p;
  const source = useRef<HTMLDivElement>(null),
    pages = useRef<HTMLDivElement>(null),
    stage = useRef<HTMLDivElement>(null);
  const { width, height } = pageDimensions(page.paper, page.landscape);
  const stageWidth = useStageWidth(stage);
  const fonts = useFontRevision();
  usePrintSheets(pages, (page.showTitle && page.title.trim()) || 'Geomira handout');
  useLayoutEffect(() => {
    if (!source.current || !pages.current) return;
    const root = source.current,
      out = pages.current;
    const focused = out.contains(document.activeElement)
      ? document.activeElement?.closest('figure')?.dataset['section']
      : undefined;
    let problem = paginate(root, out, page.numbered);
    problem = root.querySelector<HTMLElement>('[data-problem]')?.dataset['problem'] ?? problem;
    const empty = !out.querySelector('.pdf-content > *');
    if (empty) problem = 'Include a title, diagram or write-up to print.';
    if (!problem && document.fonts.status === 'loading') problem = 'Preparing typefaces…';
    out.dataset['ready'] = String(!problem);
    for (const fig of out.querySelectorAll('figure')) fig.tabIndex = 0;
    if (focused)
      out
        .querySelector<HTMLElement>(`figure[data-section="${focused}"]`)
        ?.focus({ preventScroll: true });
    const warnings = [...root.querySelectorAll<HTMLElement>('[data-warning]')].map(
      (e) => e.dataset['warning'] ?? '',
    );
    report(out.childElementCount, problem, warnings);
  }, [state, size, page, sections, fonts, report]);
  const vars = paperStyle(page, width, height, stageWidth);
  const interactions = usePreviewInput(p);
  return (
    <div className="pdf-stage" ref={stage} style={vars}>
      <style>{`@page {size:${String(width)}mm ${String(height)}mm; margin:0}`}</style>
      <div ref={source} hidden>
        <Article {...p} paper={{ width, height }} />
      </div>
      <div
        className="pdf-pages"
        style={vars}
        ref={pages}
        aria-label="Preview pages"
        {...interactions}
      />
    </div>
  );
}

function Article({ sections, page, state, size, paper }: Props & { paper: Size }) {
  let number = 0;
  return (
    <>
      {((page.showTitle && page.title) ||
        (page.showAuthor && page.author) ||
        (page.showDate && page.date)) && (
        <header className="pdf-title-block">
          {page.showTitle && page.title && <h1 data-field="pdf-title">{page.title}</h1>}
          {page.showAuthor && page.author && <div data-field="pdf-author">{page.author}</div>}
          {page.showDate && page.date && <div data-field="pdf-date">{page.date}</div>}
        </header>
      )}
      {sections
        .filter((s) => s.visible)
        .map((s) =>
          s.kind === 'break' ? (
            <span key={s.id} data-page-break="" />
          ) : s.kind === 'writing' ? (
            <WritingBlock key={s.id} section={s} />
          ) : (
            <DiagramFigure
              key={s.id}
              block={s}
              number={++number}
              size={size}
              state={state}
              maxWidth={Math.min(
                paper.width - page.margin * 2,
                ((paper.height - page.margin * 2) * 0.9 * size.width) / size.height,
              )}
            />
          ),
        )}
    </>
  );
}

function useStageWidth(stage: React.RefObject<HTMLDivElement | null>) {
  const [stageWidth, setStageWidth] = useState(400);

  useLayoutEffect(() => {
    if (!stage.current) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setStageWidth(entry.contentRect.width);
    });
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
    };
  }, []);
  return stageWidth;
}

function paperStyle(page: PageOptions, width: number, height: number, stageWidth: number) {
  const scale = Math.min(1, Math.max(80, stageWidth - 24) / ((width * 96) / 25.4));
  const vars: CSSProperties & Record<`--${string}`, string | number> = {
    '--paper-w': String(width) + 'mm',
    '--paper-h': String(height) + 'mm',
    '--page-pad': String(page.margin) + 'mm',
    '--page-scale': scale,
    '--article-font': String(page.font) + 'pt',
    '--article-leading': page.leading,
    '--article-family':
      page.face === 'Sans serif'
        ? 'Arial, sans-serif'
        : '"Handout Roman", "Latin Modern Roman", "CMU Serif", "Liberation Serif", "Times New Roman", serif',
  };
  return vars;
}

function useFontRevision() {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let mounted = true;
    const ready = () => {
      if (mounted) setRevision((n) => n + 1);
    };
    void document.fonts.ready.then(ready);
    document.fonts.addEventListener('loadingdone', ready);
    return () => {
      mounted = false;
      document.fonts.removeEventListener('loadingdone', ready);
    };
  }, []);
  return revision;
}
