# ADR-0322 Read the construction being previewed

## Case

A solver made P a glider on BC, dropped perpendiculars to AB and AC and asked when the two perpendiculars would meet at a right angle. A special position search found a configuration with C at (5.9, 1.4). View moved C, but the claim mark stayed red. The sidebar continued to report the two original lengths. Opening the same position as a new figure turned the claim true.

## Decision

Evaluate the viewed document once for both the canvas and read-only object and measurement rows. Use the same document for current claims, hypotheses, placement checks and the colours of the marks. Label the readout as a draft. Associate a draft judgement with that particular immutable draft, since the document number, claim id and statement alone can match even when one position makes the claim true and the other makes it false. Within the ordinary drawing, preserve the last result during a drag as in ADR-0274.

Fit explicitly uses the scene being previewed. Source, autosave, test requests, selections, adoption actions and the search results still belong to the original drawing. Existing local and global test results remain labelled as work on that drawing. Closing the view discards its readout. The commands for adopting a special position or a branch fix are unchanged.

## Checks

The unit regression supplies the same claim on three matching documents, checks isolation in both directions and covers a switch from one preview to another. The browser regression replays the reported triangle with a fixed search seed and the real search worker. It compares the draft to the opened result, checks the moved vertex after Fit and verifies that Close restores both original lengths and the claim.
