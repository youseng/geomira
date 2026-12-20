# ADR-0136. Empty current results and offline navigation

## Context

The [two actions](0111-public-discovery.md) keep the Claims region in
Objects available after opening a figure with no claims. The existing
Shortlist test used absence of that entire region to check that old
judgments disappear. The internal build failed that expectation on seven
browser and delivery combinations.

Four offline WebKit tests on the same revision stopped at page reload with
an internal WebKit navigation error after Playwright switched the browser
context to emulated offline mode. The origin server was already closed.

## Decision

Check both actions, the absence of every previous verdict, the old
statement, the current-figure heading and any claim row on changing
examples. Keep the absent-region assertion in builds without discovery.

Stop the origin server, destroying all open sockets. Navigate to an
unvisited path within the installed service worker scope. Only the worker
can return the index on that path. Require both a working canvas and an
active controller after that navigation. Keep Playwright's additional
network emulation on Chromium and Firefox. In WebKit the stopped server
itself provides the outage. Exercise the same actions, job checks,
keyboard operations and persistence boundaries in all three engines.

## Consequences

The Shortlist check distinguishes the empty workspace controls from any
stale content. The offline test cannot reuse a prior navigation response
from the HTTP cache. It requires the navigation fallback as well as the
precached scripts, styles and workers. The existing standalone Chromium
PWA reload and update checks remain in place.

## Alternatives

Starting a new document in place of changing examples would miss stale
state. Leaving the PWA server running or omitting offline WebKit would
lose coverage of the outage.
