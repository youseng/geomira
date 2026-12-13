import {
  a,
  b,
  c,
  center,
  distance,
  h,
  path,
  simson,
  simsonLine,
  square,
  towards,
  vertices,
  type Point,
} from './geometry';

const start = 10;

function required(selector: string): Element;
function required<T extends Element>(selector: string, kind: new () => T): T;
function required(selector: string, kind = Element) {
  const node = document.querySelector(selector);
  if (!(node instanceof kind)) throw new Error('Missing figure element ' + selector);
  return node;
}

function setPath(selector: string, data: string) {
  required(selector).setAttribute('d', data);
}

function label(group: string, name: string) {
  const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  point.setAttribute('r', '5');
  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.textContent = name;
  required(group).append(point, text);
  return (p: Point, position: Point, visible = true) => {
    point.setAttribute('cx', String(p[0]));
    point.setAttribute('cy', String(p[1]));
    text.setAttribute('x', String(position[0]));
    text.setAttribute('y', String(position[1]));
    text.style.display = visible ? '' : 'none';
  };
}

const svg = required('#drawing', SVGSVGElement);
const handle = required('#handle', SVGGElement);
const trace = required('#trace');
const toggle = required('#toggle');
const showH = required('#show-h');
const play = required('#play');
const hint = required('#hint');
const pointLabel = required('#handle text');
const fixedLabels = [
  towards(a, center, -26),
  towards(b, center, -26),
  towards(c, center, -26),
] as const;
const D = label('#feet', 'D');
const E = label('#feet', 'E');
const F = label('#feet', 'F');

function draw(angle: number) {
  const figure = simson(angle);
  const { p, d, e, f } = figure;
  setPath('#drops', path(d, p, e) + path(p, f));
  setPath('#extensions', path(b, d, c, e, a, f, b));
  setPath('#squares', square(p, d, b, c) + square(p, e, c, a) + square(p, f, a, b));
  setPath('#simson-line', simsonLine(figure));
  setPath('#ph', path(p, h));
  placeLabels(figure);
  handle.setAttribute('transform', 'translate(' + p.join(' ') + ')');
  const degrees = String(Math.round(angle) % 360);
  handle.setAttribute('aria-valuenow', degrees);
  handle.setAttribute('aria-valuetext', degrees + '°');
  hint.setAttribute('visibility', angle === start ? 'visible' : 'hidden');
}

/** Give the draggable point priority when the feet pass a vertex or coincide. */
function placeLabels({ p, d, e, f }: ReturnType<typeof simson>) {
  const occupied: Point[] = [...fixedLabels, ...vertices, d, e, f, h];
  function place(q: Point, x: number, y: number): Point {
    const offsets: Point[] = [
      [x, y],
      [x, -y],
      [-x, y],
      [0, -28],
      [0, 28],
      [-x, -y],
    ];
    const positions = offsets.map(([dx, dy]): Point => [q[0] + dx, q[1] + dy]);
    const position = positions.find((t) => occupied.every((v) => distance(t, v) > 23)) ?? [
      q[0] + x,
      q[1] + y,
    ];
    occupied.push(position);
    return position;
  }
  const [px, py] = place(p, p[0] < center[0] ? -26 : 26, 11);
  pointLabel.setAttribute('x', String(px - p[0]));
  pointLabel.setAttribute('y', String(py - p[1]));
  occupied.push(p);
  const clear = (q: Point) => [p, ...vertices].every((v) => distance(q, v) > 21);
  D(d, place(d, d[0] > c[0] ? 11 : d[0] < b[0] ? -11 : 0, 26), clear(d));
  E(e, place(e, -24, 6), clear(e));
  F(f, place(f, -24, 4), clear(f));
}

function showOrthocenter(show: boolean) {
  required('#orthocenter').setAttribute('visibility', show ? 'visible' : 'hidden');
  showH.setAttribute('aria-pressed', String(show));
  required('#question span:first-child', HTMLElement).hidden = show;
  required('#question span:last-child', HTMLElement).hidden = !show;
}

function setup() {
  setPath('#triangle', path(a, b, c) + 'Z');
  label('#vertices', 'A')(a, fixedLabels[0]);
  label('#vertices', 'B')(b, fixedLabels[1]);
  label('#vertices', 'C')(c, fixedLabels[2]);
  label('#orthocenter', 'H')(h, [h[0] - 21, h[1]]);
  showH.addEventListener('click', () => {
    showOrthocenter(showH.getAttribute('aria-pressed') !== 'true');
  });
  draw(start);
  toggle.addEventListener('click', () => {
    const show = toggle.getAttribute('aria-pressed') !== 'true';
    if (show && !trace.hasAttribute('d')) {
      setPath('#trace', Array.from({ length: 90 }, (_, i) => simsonLine(simson(4 * i))).join(''));
    }
    trace.setAttribute('visibility', show ? 'visible' : 'hidden');
    toggle.setAttribute('aria-pressed', String(show));
  });
}

function drag(stop: () => void, set: (angle: number) => void) {
  // Some browsers ignore touch-action on an SVG group. Reserve only P for dragging,
  // so a swipe anywhere else on the diagram can still scroll the page.
  handle.addEventListener(
    'touchstart',
    (event) => {
      event.preventDefault();
    },
    { passive: false },
  );
  handle.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    stop();
    handle.setPointerCapture(event.pointerId);
    handle.focus({ preventScroll: true });
  });
  handle.addEventListener('pointermove', (event) => {
    if (!handle.hasPointerCapture(event.pointerId)) return;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    set((Math.atan2(center[1] - p.y, p.x - center[0]) * 180) / Math.PI);
  });
}

function interact() {
  let angle = start;
  let frame: number | undefined;
  let last: number | undefined;

  function set(value: number) {
    angle = (value + 360) % 360;
    draw(angle);
  }
  function tick(time: number) {
    set(angle + Math.min(time - (last ?? time), 50) * 0.025);
    last = time;
    frame = requestAnimationFrame(tick);
  }
  function animate(run: boolean) {
    if (frame !== undefined) cancelAnimationFrame(frame);
    last = undefined;
    frame = run ? requestAnimationFrame(tick) : undefined;
    play.setAttribute('aria-label', run ? 'Pause' : 'Play');
    play.setAttribute('title', run ? 'Pause' : 'Play');
  }
  play.addEventListener('click', () => {
    animate(frame === undefined);
  });
  required('#reset').addEventListener('click', () => {
    animate(false);
    set(start);
    showOrthocenter(false);
    trace.setAttribute('visibility', 'hidden');
    toggle.setAttribute('aria-pressed', 'false');
  });
  drag(() => {
    animate(false);
  }, set);
  handle.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 10 : 1;
    const keys = new Map([
      ['ArrowLeft', angle - step],
      ['ArrowDown', angle - step],
      ['ArrowRight', angle + step],
      ['ArrowUp', angle + step],
      ['Home', 0],
      ['End', 359],
    ]);
    const next = keys.get(event.key);
    if (next === undefined) return;
    event.preventDefault();
    animate(false);
    set(next);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) animate(false);
  });
}

setup();
interact();
