# ADR-0293 National olympiads and selection tests

## Context

The maintainer asked for classical Euclidean plane geometry from the USA TST, TSTST and
USAMO, China TST and CMO, Vietnam TST and Iran TST from 2015 onward. As for the regional
papers, the maintainer authorised using the published papers and online contest archives.
Papers can contain several sessions with repeated problem numbers and local translations.

## Decision

Use the published number on single papers and a stable, sequential position across sessions
when the numbering restarts. Keep the round and printed position in the notes in those cases.
Use the team year for selection tests. Include the 2020 US online substitute under its own
name in the USAMO collection. Preserve all clauses of the available statement, with its
source. Where a tournament publishes in another language, cite the English contest record or
identify a translation. Add a source entry in the [index](../examples-source.md).

Bundle local, editable constructions and coordinate checks as in ADR-0290. A national
example cites its reference directly in a source comment after the caption, which also
keeps attribution on downloads. Resolve the link only from the bundled catalogue. An
imported diagram cannot change where a problem's paper link goes. Keep checks for previous
collections, count this group separately, and extend number selection beyond single digits.

## Consequences and alternatives

A country name by itself does not uniquely identify a paper. The year, test and position
do. A single sequential search number avoids ambiguous links. An extra round selector
would leave most papers with an unused field. Dynamically fetching a remote source would
prevent offline use and disclose what the coach is working on. Any gaps in the available
record, translations and placement limitations belong in the source index and status.
