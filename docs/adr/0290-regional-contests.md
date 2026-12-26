# ADR-0290 Regional geometry papers

## Context

The maintainer requested the 2015–2026 IGO papers at every level and the plane geometry problems
on the main APMO, RMM, EGMO, Balkan MO and Junior Balkan MO papers. A teacher needs the statement
as published in Write-up and the actual givens in the figure. A thumbnail alone cannot do that.

## Decision

Extend the [source index](../examples-source.md) following [ADR-0103](0103-shortlist-examples.md).
The maintainer authorised obtaining statements online. Check the English competition papers and
archived contest records against one another, record the source and distinguish transcriptions
from original papers. Preserve hypotheses, cases, constructions and requests in the question.
Use Geomira mathematics and line breaks. Attribution stays with each contest. Exclude solutions,
hints and answers. A source may include solutions, so it opens only on request.

Use an ordinary portable document per position, including when two levels share a problem.
Where Free and Advanced use the same paper, make that paper discoverable by either name. Keep
the contest, year, level and number together when a drawing leaves the browser. Include the
documents in both builds and in search. Look up links in the bundled index, never in untrusted
document metadata. The original examples, recovery policy and entry point stay available.

In `shortlist.spec.ts` retain the 178 original documents, the six lessons and the initial
152-item shortlist. Check the 220 new regional positions independently, for 404 results when
all filters are clear. Give rows a collection attribute so the test also detects a missing or
misclassified original. Test every new position by identifier, full title and local link.
Opening a link from the board must wait until the coach has returned to the editor.

Construct dependent objects with the existing language. Check hypotheses on the saved and
reopened coordinates independently of the construction. If placement requires a numerical
solution, record the Move command and exercise it after perturbing the point. For a question
asking for a construction, supply the stated inputs to work on, without drawing the answer.

## Consequences and alternatives

The larger download keeps the questions and geometry available in a classroom without a
network. A remote database would change that property. Fetching on open would also expose
the chosen contest to an outside service. A lossy translation of the problem into a claim
would obscure qualifications that matter when experimenting with the diagram.
