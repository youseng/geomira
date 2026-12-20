# ADR-0272 • Make discovery an opt-in beta

## Context

[ADR-0111](0111-public-discovery.md) made two searches available to solvers.
On the [held-out diagrams](../benchmarks/discovery-results.md), the finder surfaced
49 of 74 eligible goals. It can overlook a useful step or offer a routine fact.
The maintainer requested a beta switch, initially off, in the existing settings.

## Decision

1. Put **Discovery (beta)** under **View → Settings** in every build. Use the
   existing local workspace preferences. Only a stored boolean true opts in.
   Fresh installations and older preferences start with the switch off.
   If storage is unavailable, the switch still works in the current page.
2. This controls **What is special?** and **Special positions** together. While
   off, omit both actions from the palette, tool search and panels. Direct
   commands `find`, `discover` and `hunt` point to Settings. Assignments using
   those names still go to the usual parser. Enabling starts no search.
3. Switching off cancels running searches and discards their results, timers,
   highlights and position preview. Ignore late replies. Retain the drawing,
   history, claims added to it and their current verdicts. Keep internal branch
   diagnosis independent. A subsequent opt-in starts with an empty search panel.
4. This is a user preference. The worker permissions and the build boundary in
   [ADR-0111](0111-public-discovery.md) remain in force. No public setting can
   enable local or global claim testing, counterexample documents or branch
   diagnosis. Documents, links and URL parameters cannot change this switch.

## Consequences

A solver must enable the beta before following a discovery exercise on a new
device. A saved figure still opens with the same claims and verdicts for a
reader who leaves the beta off. The search algorithms, seeds and time budgets
are unchanged.

The [workspace tests](../../apps/web/test/public-discovery-beta.test.tsx),
[run tests](../../apps/web/test/discovery-beta.test.ts) and
[browser tests](../../apps/web/e2e/discovery-beta.spec.ts) check the default,
persistence, cancellation and release boundary. Existing tests of enabled
behavior now opt in before their original assertions. This includes
`public-claims-off.test.tsx`, `discovery-commands.test.tsx` and the browser
fixtures in `discovery-browser.ts`, `fallback-discovery.spec.ts`,
`file-url.spec.ts`, `flows-discovery.spec.ts`, `object-claims.spec.ts`,
`public-release.spec.ts` and `shortlist.spec.ts`. The public idle checks also
run before opt-in. The measurements on the workerless figure still cover the
same 150 objects and begin after setup.

## Alternatives

A label alone would leave the searches enabled for everyone. Hiding just the
buttons would let tool search or the command bar run a disabled feature. A
document flag would let another author change the reader’s workspace.
