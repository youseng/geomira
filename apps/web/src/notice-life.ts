/**
 * How long a notice stays (ADR-0091): a refusal or an information notice closes itself after
 * NOTICE_MS, a longer text a little later; an error, a notice with diagnostics or a sticky one
 * stays until it is closed. The countdown stops while the pointer is over the notice or focus is
 * inside it, and starts again from the full time when both have left.
 */
import type { Schedule } from './schedule';
import type { Notice } from './store';

export const NOTICE_MS = 3000;
/** The longest a notice that closes itself stays. */
export const NOTICE_MAX_MS = 8000;
/** A text up to this many characters gets NOTICE_MS; each further CHARS_PER_SECOND, a second. */
const SHORT_TEXT = 80;
const CHARS_PER_SECOND = 40;

/** The time a notice shows before it closes itself, or null if it stays until closed. */
export function noticeLife(notice: Notice): number | null {
  if (notice.tone === 'error' || notice.sticky === true) return null;
  if ((notice.diagnostics?.length ?? 0) > 0) return null;
  const extra = Math.ceil(Math.max(0, notice.text.length - SHORT_TEXT) / CHARS_PER_SECOND);
  return Math.min(NOTICE_MAX_MS, NOTICE_MS + extra * 1000);
}

/** Why a notice is held open: the pointer is over it, or focus is inside it. */
export type Hold = 'pointer' | 'focus';

/** Closes the shown notice when its time is up, unless something holds it open. */
export class NoticeTimer {
  private life: number | null = null;
  private readonly holds = new Set<Hold>();
  private cancel: (() => void) | null = null;

  constructor(
    private readonly schedule: Schedule,
    private readonly close: () => void,
  ) {}

  /** A notice appeared (or changed), to live `life` ms, or until closed if null. */
  show(life: number | null): void {
    this.holds.clear();
    this.life = life;
    this.arm();
  }

  hold(why: Hold): void {
    this.holds.add(why);
    this.disarm();
  }

  /** The hold ended: the notice gets its full time again. */
  release(why: Hold): void {
    this.holds.delete(why);
    this.arm();
  }

  /** The notice went away: nothing is pending. */
  stop(): void {
    this.life = null;
    this.holds.clear();
    this.disarm();
  }

  private arm(): void {
    this.disarm();
    if (this.life === null || this.holds.size > 0) return;
    this.cancel = this.schedule(() => {
      this.cancel = null;
      this.close();
    }, this.life);
  }

  private disarm(): void {
    this.cancel?.();
    this.cancel = null;
  }
}
