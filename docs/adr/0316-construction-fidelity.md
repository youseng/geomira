# ADR-0316 • Preserve the hypotheses of each contest diagram

## Context

We checked the 710 problem files and 637 paired lessons. A drawing can open with
every claim true and still lose an admissible configuration. For example, the
intersection of the excenter lines in USAMO 2016 P3 can lie beyond F, the two
normals used in ISL 2023 G6 can coincide, and the sign of a center's distance
from a side matters in EGMO 2018 P5 and 2023 P6. An exact slider endpoint can
also produce an undefined numeric badge when an internal noise sample leaves
the range.

## Decision

1. Preserve the statements, paper links, search entries and paired lessons.
   Change the construction when the same givens can directly determine the
   objects, including the valid exceptional positions. Keep segment, ray, arc
   and branch choices in the commands wherever possible. State the remaining
   order and nondegeneracy conditions next to the diagram.
2. Offer other cases through a Construction control in the preview. Each
   alternative in `examples/variants` is a complete portable drawing. The
   filename pairs it with one paper. Its first two comments give the option
   label and instructions. Opening uses the ordinary example path, including
   autosave protection. The preview and Write-up use the selected instructions.
   A trusted paper link still comes from the catalogue. Saving can put a command
   ahead of the labels, so recognize the matching pair of comments anywhere.
3. Keep the 31 recorded numerical placements and their existing recovery
   commands. A constrained alternative, a free trial or another branch can be
   explored separately. In a trial, check the hypothesis before interpreting a
   target. Keep solution examples separate from the original givens of a
   construction problem. A finite illustration of a universal question is
   identified as an example.
4. In the noise-floor calculation only, use the inward magnitude of the same
   normal draw at an exact slider endpoint. For displacements below BAND, cap
   it at EPS/2 to stay within the kernel's endpoint tolerance after rounding.
   This avoids the ambiguous region between EPS and BAND. Preserve larger
   displacements and the signed draws at interior points. Both live checks and
   the discovery screen use this calculation. The base figure still goes
   through the original checks, as do all exact verdicts. No tolerance or
   random stream changes.
5. Test reopening and the original hypotheses separately. Exercise inputs
   that distinguished the old and new versions. Any changed frozen expectations
   are listed in STATUS. In particular the IGO 2020 E3 endpoint pairs follow
   the booklet's y and z labels. In ISL 2006 G6 two memberships at the
   intersection of the first line with the transversal express all four
   incidences when three lines coincide. ISL 2010 G1 checks the second root
   as well. Lesson parameter tests retain the old positions under the new
   parametrizations.

## Consequences

The same paper can have several views of its hypotheses without adding search
duplicates or changing portable syntax. Some controls can leave the intended
domain, for example by making a triangle obtuse or putting a required
intersection at infinity. The accompanying instructions identify those limits.
A true reading at a particular position does not establish the general result.
The extra drawings add to the size of both the hosted and the offline app.

## Alternatives

Replacing every numerical placement would lose the user's ability to repeat
the recorded commands and to recover a moved drawing. Hard-coding a desired
conclusion could make the check circular. Extending all segments to lines would
allow spurious roots. Changing the kernel's ambiguity band would affect unrelated
geometry. Keeping the ordinary diagrams alongside explicit choices lets a reader
inspect each hypothesis and the intended conclusion independently.
