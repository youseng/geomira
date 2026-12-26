# ADR-0312 · Team selection, CMO lessons and contest diagram review

## Context

The archive includes 52 China TST, 17 CMO, 23 Vietnam TST and 50 Iran TST
entries. Some use words such as “again” or “angle” where changing the
convention can change the construction. A coach needs room to explore
these choices while students still see the exact exercise.

## Decision

Add a separate guided file for each of those 142 problems under the
[existing lesson convention](0309-contest-lessons.md). Reuse the paper’s
identifier and Write-up. Use the CMO edition year in both places, even
when a paper took place in the previous November. Keep construction notes
and worked exceptions in the teaching material. Where a paper used a
numerical placement, identify the corresponding lesson so that a recorded
point and its condition are interpreted in the same way in both files.

Review the IMO and Shortlist prompts in presentation order, with the private
notes hidden. In both copies of the polygon exercise, ask which triangle has
greatest area before showing it. The two final intervals are reflections
in the centre of the difference polygon. Use the same valid range of angles
on both the paper and the teaching copy for IMO 2006 P1 / ISL 2006 G1 and
IMO 2022 P4 / ISL 2022 G1. The starting points, default angle and statement
stay unchanged. These ranges apply to the supplied vertices.

## Consequences

There are 516 guided contest problems and six introductory lessons.
Existing series, paper, lesson and presentation controls handle the new
files. Tests compare the index, source statement, round trip and initial
presentation of every lesson. A browser test follows a change of contest
and paper and checks that the coach’s explanation stays off the board.
Numerical checks apply to the saved position. The accompanying
[coach notes](../asia-lesson-notes.md) make exceptional cases reproducible.

The [Shortlist checks](../lesson-configurations.md) also document the
distinct-point hypothesis in 2022 G4 and conditions that make an auxiliary
construction undefined. This affects the explanation only. The numerical
goal and the tolerance used to evaluate it stay unchanged.

## Alternatives

Putting extra cases in the archive would disclose hints to a student
opening an exercise. Replacing the original wording with a stronger
hypothesis would remove the chance to ask which assumption matters.
