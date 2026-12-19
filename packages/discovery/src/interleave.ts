/** ADR-0237. Alternate two bounded jobs on the same thread. Each still yields
 * after its own chunk. Neither can run a further chunk after a stop or cancel. */
import type { DiscoveryCommand, DiscoveryProgress } from './types';

type Work<T> = Generator<DiscoveryProgress, T, DiscoveryCommand>;

function finish<T>(work: Work<T>, cmd: NonNullable<DiscoveryCommand>): T {
  const step = work.next(cmd);
  if (!step.done) throw new Error('Discovery continued after an interruption.');
  return step.value;
}

/** Long scans start first. A stop at their first yield must not start the
 * second job. When one finishes, delegate directly to the remaining job. */
export function* interleave<A, B>(
  left: Work<A>,
  right: Work<B>,
): Work<{ scan: A; other: B | undefined }> {
  let started = false;
  for (;;) {
    const a = left.next();
    if (a.done) return { scan: a.value, other: yield* right };
    const atScan = yield a.value;
    if (atScan)
      return {
        scan: finish(left, atScan),
        other: started ? finish(right, atScan) : undefined,
      };
    const b = right.next();
    if (b.done) return { scan: yield* left, other: b.value };
    started = true;
    const atMatch = yield b.value;
    if (atMatch) return { scan: finish(left, atMatch), other: finish(right, atMatch) };
  }
}
