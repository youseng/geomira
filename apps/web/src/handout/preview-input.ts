import { useRef, type HTMLAttributes, type MouseEvent } from 'react';
import { panViewport, type Size, type Viewport } from '@geomira/scene/viewport';
import type { Section } from './model';

interface EditProps {
  sections: Section[];
  size: Size;
  select: (id: number) => void;
  resize: (id: number, width: number) => void;
  pan: (id: number, v: Viewport) => void;
}
const target = (el: EventTarget | null) => (el instanceof Element ? el : null);
function selectWriting(p: EditProps, e: MouseEvent<HTMLDivElement>) {
  const el = target(e.target);
  const field = el?.closest<HTMLElement>('[data-field]')?.dataset['field'];
  if (field) {
    document.getElementById(field)?.focus();
    return;
  }
  const id = el?.closest<HTMLElement>('[data-section]')?.dataset['section'];
  if (!id) return;
  p.select(Number(id));
  const section = p.sections.find((s) => s.id === Number(id));
  if (section?.kind === 'writing') {
    const line = Number(el.closest<HTMLElement>('[data-source-line]')?.dataset['sourceLine'] ?? 0);
    requestAnimationFrame(() => {
      const field = document.getElementById('pdf-section-editor');
      if (field instanceof HTMLTextAreaElement) {
        const at = field.value.split('\n', line).reduce((sum, text) => sum + text.length + 1, 0);
        field.focus();
        field.setSelectionRange(at, at);
      }
    });
  }
}

const steps: Record<string, [number, number]> = {
  ArrowLeft: [-20, 0],
  ArrowRight: [20, 0],
  ArrowUp: [0, -20],
  ArrowDown: [0, 20],
};

interface Grab {
  id: number;
  pointer: number;
  x: number;
  y: number;
  scale: number;
  viewport: Viewport;
  resizing: boolean;
  width: number;
  pixels: number;
}

function diagram(sections: Section[], el: Element | null) {
  const fig = el?.closest('figure');
  const block = sections.find((s) => s.id === Number(fig?.dataset['section']));
  return fig && block?.kind === 'diagram' ? { fig, block } : null;
}

export function usePreviewInput(p: EditProps): HTMLAttributes<HTMLDivElement> {
  const { sections, size } = p;
  const drag = useRef<Grab | null>(null);
  return {
    onClick: (e) => {
      selectWriting(p, e);
    },
    onPointerDown: (e) => {
      const match = diagram(sections, target(e.target));
      if (!match || e.button !== 0 || !e.isPrimary) return;
      const { fig, block } = match;
      p.select(block.id);
      const pixels = fig.getBoundingClientRect().width;
      drag.current = {
        resizing: !!target(e.target)?.closest('.pdf-resize'),
        width: block.width,
        pixels,
        id: block.id,
        pointer: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        scale: size.width / pixels,
        viewport: block.viewport,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (d?.pointer !== e.pointerId) return;
      if (d.resizing)
        p.resize(
          d.id,
          Math.max(
            25,
            Math.min(100, Math.round(d.width * (1 + (2 * (e.clientX - d.x)) / d.pixels))),
          ),
        );
      else
        p.pan(
          d.id,
          panViewport(d.viewport, (e.clientX - d.x) * d.scale, (e.clientY - d.y) * d.scale),
        );
    },
    onLostPointerCapture: () => {
      drag.current = null;
    },
    onKeyDown: (e) => {
      const match = diagram(sections, target(e.target));
      if (!match) return;
      const step = steps[e.key];
      if (step) {
        e.preventDefault();
        p.pan(match.block.id, panViewport(match.block.viewport, ...step));
      }
    },
  };
}
