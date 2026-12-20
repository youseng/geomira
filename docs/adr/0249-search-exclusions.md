# ADR-0249 • Keep the reasons for skipped searches together

## Context

On a four-point circle, the end of the results panel could spend more than a
screen explaining the kinds outside the search. Six triangle entries shared
the same explanation. A stop at the time budget appeared after these entries.

## Decision

Show the actual stops together in the existing list, before the excluded kinds.
Keep the name of every excluded kind visible. Open **Not searched** with a
tap or the keyboard to see each reason alongside all the kinds it covers.
A reason groups entries only on an exact match. The count is of kinds.

Use the same formatter as the job to identify the exclusion lines. Preserve
every other cap, including any text the panel does not recognize. The scope of
the run remains under [Search limits](0154-visible-search-limits.md).

Export `notSearchedLine` from `@geomira/discovery/text` so that the job and web
panel share the spelling of an exclusion. The [package surface test](../../packages/discovery/test/exports.test.ts)
adds this one name to the exact list. Keeping a second formatter inside the web
panel could leave duplicate lines after a wording change.

## Consequences

The search, its flat report and the benchmark stay the same. The reader can
inspect a shared reason once. See the [combined stop and exclusion test](../../apps/web/test/discovery-limits.test.tsx)
and the [keyboard and width checks](../../apps/web/e2e/discovery-evidence.ts).

## Alternatives

Moving the whole list under a disclosure would obscure an interruption. Listing
just a count of exclusions would require another step to see which relations
the search considered.
