# ADR-0269 • Keep the current drawing when recovery finds nothing

## Context

Opening a downloaded drawing or choosing **Write-up → Source** can happen
while the browser is reading local storage. The editor already has a new
empty document at this point.

Two internal Firefox checks timed out during [PR validation](https://github.com/youseng/geomira/actions/runs/50599534479/job/156131143009).
The file dialog remained open in one case. In the other, the Write-up
source was missing after selection. Holding the first storage read open
in Chromium reproduced both symptoms.

If no link or saved figure existed, startup used to open a second empty
document. This changed the document identity and the open count while
the file operation was saving. The replacement guard correctly requested
another confirmation. The open count also keys the Write-up editor,
so a new instance reset Source to Live.

## Decision

Keep the initial document when there is nothing to recover. Still finish
startup and start the ordinary save. Keep the existing priority of a
valid share link, then a saved document, and keep the checks that
protect edits made while recovery is pending.

## Consequences

On a fresh start the user can confirm an import once. Source stays open.
When a saved drawing arrives during confirmation, the replacement guard
still requires the user to review it before proceeding. The recovery
format and the [save policy](0067-transactional-local-recovery.md) stay
the same.

Three additions to the [startup browser tests](../../apps/web/e2e/startup-recovery-layout.spec.ts)
hold the first database connection until after confirmation or selection
of Source. They cover an empty session, a session with an actual saved
drawing and the editor mode. These cases run in both builds. All earlier
assertions and time limits remain in force.

## Alternatives

Waiting for a local save in the sharing and writing tests would leave
early interactions untested. Ignoring changes during confirmation could
discard a real recovered drawing. Delaying the interface would also
block users whose storage is slow or unavailable.
