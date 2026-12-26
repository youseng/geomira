import { SINGLE_FILE, SITE_URL } from './build-info';

/** Opening the guide keeps the editor, including any unapplied text, in this tab. */
export function GuideLink({ inMenu }: { inMenu?: boolean }) {
  return (
    <a
      className={inMenu ? 'menu-link' : undefined}
      href={SINGLE_FILE ? `${SITE_URL}guide.html` : 'guide.html'}
      target="_blank"
      rel="noreferrer"
    >
      Olympiad guide
    </a>
  );
}
