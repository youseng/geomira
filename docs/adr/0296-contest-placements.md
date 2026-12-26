# ADR-0296 Check the premises of a numerical example

## Context

The maintainer saw “False” on dragging a point in a contest drawing. The coordinates given
by Move such that are one solution. The command places an input once. A subsequent drag can
break an equality on which the theorem depends. A flag set on every drag would also blame a
label change or a drag that preserves the equalities.

## Decision

Recognise the caption and complete set of placement comments of a bundled example, including
on a portable round trip. Look up the conditions and canonical claim texts in the local catalogue.
Never execute a comment. Do not require the original file name, the write-up, a particular open
route or the original object ids. Removing the identifying comments opts a copy out.

Before the 1959–2026 archive, the first comment of IMO 2018 P6 and IMO 2026 P2
was the numerical placement warning. Recognise those two exact opening comments
together with all the original Move commands. Prefer a current caption, since
ISL 2018 G6 and IMO 2018 P6 share a placement but express their goals differently.

List the recorded points beside the Statement preview and in Write-up, including
when a saved figure is reopened. The guidance uses the tool palette's current
group, name and shortcut. Display it separately so that the original question,
downloaded Markdown and printable handout stay unchanged.

Add `checkMove` to the editor’s Move module. It checks the existing evaluation with the same
measurement probes, hypothesis checks and acceptance band as the final check in Move. It does no
search and needs no permission to drag a point. The export test in
`packages/editor/test/exports.test.ts` adds this one name and retains all existing exports.

Show a persistent **Conditions no longer hold** message with the missed requirements. A changed
construction can instead produce **Cannot check the conditions** with the diagnostic. Pair
the result for a frame with its own worker request, including during fallback. Keep the worker
independent of the catalogue. Pause just the original goals, matching by statement. Use the
existing undefined standing for marks, figure exports and handouts. Independent claims still
receive their own results. Keep the underlying claim evaluator unchanged.

**Snap back** looks for a valid set of inputs in reverse edit order. For a copy without history
it can recover the original example’s exact inputs. Copy only free coordinates and literal
glider parameters in the dependency closure of the missed requirements. Match the carrier by
name and expression. Retain current ids, styles, layers, auxiliary work and writing. Publish
one ordinary undoable batch only if all the recorded conditions hold on the reconstructed
drawing. A locked layer or an unsatisfied condition can prevent the edit. The button never
chooses a position according to whether a claim is true.

## Consequences

This also helps examples without goals. A manual search from a new seed can arrive on another
branch or round a rational position, changing an exact equality. Restoring the actual inputs
avoids both difficulties. Use Move such that separately to explore a new solution.

The check covers recorded placements only. It does not read geometry out of prose or assert that
all other hypotheses, such as the order of four vertices, survive a drag. The [arc correction
for ISL 2008 G3](0295-shortlist-vertex-order.md) enforces its order in the construction itself.
