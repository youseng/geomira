# ADR-0254 • Give each worker slice a separate message

## Context

The page fallback and the worker use the same slice loop. The worker
scheduled its next slice with a nested zero-delay timer. The browser
[imposes a minimum delay](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)
of four milliseconds after repeated nesting. These gaps count against
the search time budget. On a busy machine the worker sometimes stopped
just before the check of the nine-point circle in the example with the
circle itself removed.

A stop can also interrupt counting after the first screen. In that case
the search knows how many candidates it has checked but has no estimate
of the total. It could say “checked 1,000 of more than 0”.

## Decision

Use the [page scheduler](../../apps/web/src/worker/slicer.ts) in both
environments. One message port receives one message per queued callback.
Run one callback per event in first-in, first-out order. Each continuation
is a separate task so that the worker can receive stop and cancel messages.
Keep the timer on the host that sets the time limit. Keep all slice,
progress and search budgets, seeds and checks unchanged.

When counting has no lower bound and is unfinished, [report the count
checked](../../packages/discovery/src/text.ts), say that the total is
unknown and give the reason for stopping.

## Consequences

A search can still stop before the last check. Its results depend on
machine load as well as the seed. The [worker test](../../apps/web/test/worker-task-clock.test.ts)
holds back timers, interleaves two searches and sends stop to one and
cancel to the other. The [limits test](../../packages/discovery/test/search-limits.test.ts)
covers the interrupted total with and without completed screening work.

## Alternatives

A chain of microtasks would deny the worker an opportunity to read
incoming messages between slices. Raising the time limit would also
increase the worst wait on slow devices.
