/** Toolbar icons share a stroke weight at both pointer and touch sizes. */
const paths = {
  mark: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z M4.5 16.5 12 4l8 12.5Z',
  book: 'M12 6C9 4 6 4 2.5 4.5v14C6 18 9 18 12 20c3-2 6-2 9.5-1.5v-14C18 4 15 4 12 6v14',
  undo: 'M8 5 3 10l5 5 M3 10h9a7 7 0 0 1 7 7',
  redo: 'm16 5 5 5-5 5 M21 10h-9a7 7 0 0 0-7 7',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.5 4.5 6 6',
  down: 'm7 10 5 5 5-5',
  present: 'M2.5 4h19M4 4v12h16V4M12 16v5m-4 0h8M10 7.5l4 2.5-4 2.5Z',
  laser:
    'M3 18.5 10.5 11l2.5 2.5L5.5 21Z M14 10l3-3 M17 3V1.8 M21 7h1.2 M20 4l1-1 M17 11v1.2 M13 7h-1.2',
  focus: 'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  reset: 'M4 4v6h6 M4.5 10a8 8 0 1 1 .5 5',
  left: 'm14 7-5 5 5 5',
  right: 'm10 7 5 5-5 5',
  up: 'm7 14 5-5 5 5',
  more: 'M4 12h.5m7.25 0h.5m7.25 0h.5',
  panels: 'M5 4.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z M14 5v14',
  view: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  export: 'M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4',
  share: 'M12 15V3m-4 4 4-4 4 4 M7 11H5v10h14V11h-2',
  download: 'M12 4v11m-4.5-4.5L12 15l4.5-4.5 M5 19.5h14',
  close: 'M6.5 6.5l11 11 M17.5 6.5l-11 11',
  edit: 'M4 20l1-4.5L16 4.5a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19 4 20Z M14 6.5l3.5 3.5',
  trash: 'M4.5 7h15 M9.5 7V4.5h5V7 M6.5 7l1 12.5h9l1-12.5 M10 10.5v6 M14 10.5v6',
  plus: 'M12 5v14 M5 12h14',
  saved: 'm4.5 12 5 5L20 6.5',
  warning: 'M12 5v8m0 4v.2',
  pending: 'M12 5v7l4 2 M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
};
export type HeaderIconName = keyof typeof paths;
export function HeaderIcon({ name }: { name: HeaderIconName }) {
  return (
    <svg
      className={`header-icon icon-${name}`}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'more' ? 3.5 : 1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
