# ADR-0327 · Find a problem and follow a construction on a phone

## Context

Starting from IMO Shortlist, entering the year before the contest hid other
collections. A single result still occupied several rows on small screens.
The first visit guide covered most of the drawing. The median instructions
always said M, even when Midpoint actually created D.

## Decision

- Recognize the contest anywhere in a query and match a problem number
  against its index field. Accept a bare number with a contest and year.
  Keep the distinction between a lesson and its original question.
- Keep the full guide available through View. On a phone, start with the
  two construction actions and a close button. Shrink the list for a single
  match so the statement has room.
- Offer the triangle commands through Find a tool. Put the template in
  the command bar for editing and keep an existing draft intact.
- Extend the guidance in ADR-0089 and ADR-0091. Follow completed tool
  results by object ID for the lifetime of the notice. Show the actual
  names and offer a button to choose the next tool. Track three
  distinct constructions for steps such as the three feet of an orthic
  triangle. Infer the opposite vertex only from an unambiguous triangle.
  A changed or removed name is resolved against the current document.

## Consequences and alternatives

The user still chooses the inputs and controls when to switch tools.
Running the steps as a macro could make an unwanted construction. The
guide offers a sequence of operations and does not validate the theorem
or check that every pick belongs to the intended triangle. It adds no
document state or undo entries.

## Checks

`review-search.test.ts`, `recipe-progress.test.ts` and
`classroom-review.spec.ts` cover the archive, commands, mobile layout,
preselection, reuse, rename, Undo and completing a median.
