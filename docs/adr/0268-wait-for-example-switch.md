# ADR-0268 • Check the selected example before inspecting its claims

## Context

After editing and undoing in ISL 2025 G1, opening G7 closes the example
dialog. [The store](../../apps/web/src/store.ts) can still be saving G1
for recovery. Only after that operation succeeds does the [open
callback](../../apps/web/src/page.ts) replace the drawing and select
Write-up.

In [the Firefox single-file run](https://github.com/youseng/geomira/actions/runs/50588729348/job/156097717041)
the test opened Objects on G1. Its two discovery buttons were visible.
The claims contained the G1 result until G7 opened in Write-up. The
test then timed out on the missing Claims region. Delaying notification
of a completed IndexedDB write by one second reproduced the same failure
in a separate Chromium run.

## Decision

In the [Shortlist browser test](../../apps/web/e2e/shortlist.spec.ts)
require the File button to report ISL 2025 G7 before selecting Objects.
The name belongs to the open document. It is independent of the selected
preview and does not depend on any claim text.

## Consequences

The test fails if the document never changes. It still checks both
discovery controls and the absence of the old statement, heading, rows
and result under [ADR-0136](0136-empty-claims-and-offline.md). The
application, recovery logic, timeouts and retry settings are unchanged.

## Alternatives

Waiting for the dialog to close also admits G1. Removing the checks for
an empty Claims region would miss stale results. A fixed delay cannot
establish which document is open.
