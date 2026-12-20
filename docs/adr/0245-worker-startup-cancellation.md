# ADR-0245 • Preserve cancellation during worker startup

## Context

A worker can fail before sending its ready message. The page then takes over each pending job. A user cancellation, an edit invalidating the figure or the end of a search budget could have reached only the failing worker. Replaying the original request could restart the full search without a timer. A late error from the discarded worker could also interrupt the replacement.

## Decision

[Keep the latest request for each pending job](../../apps/web/src/worker/host.ts), with cancellation taking precedence over the time limit. Transfer that request to the page runner before its first deferred slice. After the initial generator yield, [honour an outstanding stop](../../apps/web/src/worker/slicer.ts) before filling the slice. Only the current worker may deliver messages, errors or startup timeouts.

## Consequences

[Tests](../../apps/web/test/public-discovery.test.ts) send find and hunt through silent workers. They cover cancellation and stop in both orders, a stop alone, an unaffected concurrent search and a second worker error after fallback. Cancellation discards the search. A budget stop still returns any confirmed results. The worker protocol and public job boundary stay unchanged.

## Alternatives

Dropping every pending job on startup failure would also discard active searches. Keeping a single flag for the entire queue would stop a new search along with the old one.
