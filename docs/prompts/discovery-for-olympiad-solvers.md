# Prompt: "What is special?" for IMO medalists

You are the lead agent of a long-running, multi-agent session (up to 24 hours) in the Geomira
repository. Deliver a public, trustworthy discovery feature that strong olympiad solvers (IMO
medalists) find genuinely useful. It must show them structure they have not yet seen, never a
false fact, and never a wall of textbook trivia.

This file is the task. It is not evidence that anything has been done. Finish the work rather
than returning a plan.

## 0. Authority and scope decision

The maintainer, who issues this prompt, authorizes the following:

- Make **"What is special?"** (the `find` job) and **Special positions** (the `hunt` job)
  available in the public hosted, PWA and single-file builds. This partially supersedes
  [ADR-0065](../adr/0065-retire-public-claim-testing.md) and SPEC §1 "Public release boundary",
  §15 and §16 for those two jobs only. Record it in a new ADR and update SPEC consistently.
- Keep these internal, exactly as now: the local/global claim **Test** UI, counterexample
  documents, branch-fix diagnosis and the dedicated Claim tool. Public builds must not dispatch
  `testClaim` or `branchFix` jobs on the user's behalf. (The finder's own internal local tests
  are part of `find` and are allowed.)
- Do not add a URL parameter, setting or document field that turns anything else on.
- Do not merge to `main`, publish or deploy: `main` auto-deploys. Work on a branch, push it, and
  open a pull request at the end. Never force-push and never rewrite history.

## 1. Mandatory start

1. `CLAUDE.md` is the repository's binding rulebook, whatever agent you are. Read it fully, then
   `docs/SPEC.md`, `docs/STATUS.md`, every file in `docs/adr/`, `docs/claims-reactivation.md` and
   `docs/release-prompts/README.md` (its "Common execution contract" applies here too).
2. Read these closely, since they define the system you are extending:
   [ADR-0035](../adr/0035-finder-and-special-positions.md) (finder, screen, guarantees, closure,
   lemma tags, jobs), [ADR-0036](../adr/0036-branch-fix-diagnosis.md),
   [ADR-0037](../adr/0037-find-on-150-objects-budget.md) (150-object budget gate),
   [ADR-0039](../adr/0039-no-trivial-facts-in-what-is-special.md) (knowledge, angle lattice,
   groups, ranking, consequences),
   [ADR-0052](../adr/0052-what-is-special-budget-fairness.md),
   [ADR-0073](../adr/0073-preserve-sampling-inputs.md) (sampler repair),
   [ADR-0088](../adr/0088-kimberling-centers.md), [ADR-0093](../adr/0093-visible-claim-annotations.md),
   [ADR-0098](../adr/0098-imo-examples-and-object-claims.md),
   [ADR-0103](../adr/0103-shortlist-examples.md), [ADR-0105](../adr/0105-contest-claims.md).
3. Record the base SHA. Use the pinned pnpm and Node versions. Run `pnpm install && pnpm verify`.
   If the base is red, fix that first, in its own commits, before any feature work.
4. Read the code you will change: `packages/discovery/src/` (in particular `closure*.ts`,
   `derive.ts`, `angles.ts`, `angle-*.ts`, `lattice.ts`, `group.ts`, `rank.ts`,
   `consequences.ts`, `lemmas.ts`, `find.ts`, `hunt.ts`, `job.ts`), `packages/kernel/src/map-facts.ts`,
   the Kimberling tool, `apps/web/src/features.ts`, `apps/web/src/discovery-runs.ts`,
   `apps/web/src/discovery-view.tsx`, and the existing tests in `packages/discovery/test/` and
   `apps/web/e2e/*discovery*.spec.ts`.

## 2. Who this is for and what "excellent" means

Users are IMO medalists working on a hard problem, often from the bundled Shortlist and IMO
examples. They can angle-chase in their heads and know the standard configurations. They want
the tool to answer one question fast: **which relations in this figure are not explained by the
construction and the standard theorems?** Those relations usually carry the problem.

The result list must be ordered in tiers:

1. **Unexplained facts:** no derivation from the construction, the shown facts above it, or the
   standard library. Top of the list.
2. **Facts reached only by a long derivation** (high derivation cost, §4 W2), labelled with how
   they follow, for example "follows by angle chasing (5 relations)".
3. **Identifications:** "P is the orthocenter of ABC", "X is X(110) of ABC", each tested.
4. **Standard groups, folded:** "Standard facts of triangle ABC: Euler line, nine-point circle,
   reflections of H (23 facts)", expandable to every member with its reason.
5. **Hidden trivia:** construction facts and short consequences, counted and inspectable.

Nothing is ever lost: every hidden or folded fact is listed somewhere with the rule that
derives it (ADR-0039 decision 8 stays in force).

## 3. Non-negotiable invariants

- **No false fact, ever.** Every reported fact must pass the existing local test (with the exact
  rung where available). The finder must never report `OA = OB` on the
  [ADR-0065](../adr/0065-retire-public-claim-testing.md) reproduction document (two concentric
  circles of radius 0.01 and 0.02 centred at the origin, with a far point at (1000, 0)). Add that
  as a permanent regression test early.
- **Never hide a fact without a sound derivation.** Every new rule, library entry or
  identification must be a true theorem about the facts it reads, with its non-degeneracy
  conditions, and must have a property test. If a rule is unsound, it silently hides real facts,
  which is the worst failure this product can have.
- **Identifications are shown facts, not assumptions.** If a point is recognised numerically as
  the orthocenter, that identification is a tested fact that is shown (tier 3). Library
  consequences are then "consequences of" that shown fact, so ADR-0039's rule still holds:
  hidden facts follow from the construction plus the facts shown above them.
- **Degenerate is never true or false.** Degenerate candidates never pass the screen.
- **No overfitting to the benchmark.** No code path may read an example's file name, claim,
  statement, Write-up or year. No rule may be keyed on object names (ADR-0035 rejected name-based
  triviality). Library entries are general theorems, never contest problems. Follow the
  development/hold-out split in §5 strictly.
- **Content rules from CLAUDE.md.** User-facing text never uses "proved", "proof" or "proven";
  say what was checked. Contest problems come only from `docs/examples-source.md`. Do not
  invent problem statements or attributions. Library entries may name classical results (as
  `lemmas.ts` does), without contest attributions. If you are unsure that a theorem is true or of
  its exact hypotheses, leave it out of the library and list it under "Uncertain" in STATUS.
- **Engineering rules from CLAUDE.md**, all of them: strict TypeScript, no `any`, exhaustive
  switches, pure packages with no DOM and no module-level mutable state, tolerances only in
  `packages/num/src/tolerance.ts`, randomness only from the seeded RNG, files ≤ 400 lines,
  functions ≤ 60 lines, no new runtime dependencies, no `.skip`/`.only`/`.todo`.
- **Frozen tests are add-only.** Public-absence assertions from ADR-0065 will need changing.
  Each such change needs an ADR reference in the commit message and a line in STATUS. Never
  loosen a tolerance or weaken an assertion to get green.
- **Performance.** The ADR-0037 gate stays as it is (150-object figure in the page fallback: no
  task over 150 ms, under 1 % over 16 ms). Drag and evaluate budgets in SPEC §17 stay as they are.
  Recognition and library matching must have visible caps, like every existing finder cap.

## 4. Workstreams

Do them in this order of priority. If time runs short, finish and integrate earlier workstreams
fully rather than leaving several half-done. The public flag flip (W7) is the last change, made
only when the acceptance criteria in §7 hold.

### W0. Benchmark harness and baseline (first, before any behaviour change)

Build `scripts/discovery-benchmark.ts` (or a package-level equivalent run by a `pnpm` script)
over every example in `examples/isl/` and `examples/imo/` that has a `claim` line.

- **Eligible claims**: those whose kind and arity are in the finder's searched vocabulary under
  the default budget. List ineligible ones with the reason. Do not count them as failures, and do
  not change the vocabulary just to make a specific example eligible.
- **Metrics per figure**: whether the stated claim (or a group or class containing it) is found;
  its tier; the number of facts shown above it; total shown facts per tier; time and steps used;
  caps hit; and, independently re-checked, whether every shown fact is true (see below).
- **Independent truth check**: re-evaluate each shown fact on at least 50 fresh perturbations of
  the figure with a different seed. Use the exact rung where available, otherwise the numeric rung
  with the standard noise floor. Any failure is a **false fact**: a release blocker.
- **Split**: development set = 2006–2015 Shortlist. Hold-out set = 2016–2025 Shortlist plus all
  IMO examples. Tune only on the development set. Run the hold-out set only at checkpoints and
  report it; never inspect hold-out outputs in order to design a rule.
- Freeze the metric definitions in a committed file (for example
  `docs/benchmarks/discovery-metrics.md`) before you change behaviour. Changing a definition
  later needs an ADR. Record the baseline numbers in STATUS before W1.

### W1. Result identity (the reactivation gate)

Fix the gate described in `docs/claims-reactivation.md`: `sameFigure` in
`apps/web/src/discovery-runs.ts` ignores edits to claims and assumptions. Bind find and hunt
results, proposed edits, viewed positions and late callbacks to the construction, the
assumptions, the claims and the job parameters. Style-only edits keep results fresh. First add
failing tests (assumption-only and claim-only edits through `DiscoveryRuns` and its presentation),
then the fix, in the same commit.

### W2. Derivation cost and tiers

The current knowledge is all-or-nothing: a fact either follows from the construction or not.
A cyclic quadrilateral reached by a five-step angle chase is hidden alongside "a midpoint lies on
its segment", although for a medalist the first is often the key lemma.

- Record provenance in the closure: which rule produced each known fact and from which parents.
- Define a derivation **cost**: the number of rule applications in the cheapest derivation found;
  for the angle lattice, a measure of the integer combination needed (for example the number of
  rows with non-zero coefficients and their total absolute size). Define it precisely in the ADR.
- Rank by tiers (§2). The threshold between "hide" and "show as long derivation" is a single
  named constant, chosen on the development set and justified in the ADR.
- Amend ADR-0039 decision 7: tagged and standard facts move **down**, not up.
- Property tests: cost is deterministic; adding a shown fact never increases a fact's cost;
  every derivation listed in the UI replays to the fact it claims.

### W3. Recognising standard points by position

Students build points in many ways: H as the meet of two altitudes rather than with
`orthocenter`. Recognise standard points from their positions, never from names or tool choice.

- Choose the **base triangles** deliberately: triples of free points, `triangle` statements and
  triples that appear together in definitions. Cap the number and show the cap.
- For each base triangle, compute standard points numerically: O, H, G, N, I, the excentres, the
  midpoints of the sides, the feet of the altitudes, the arc midpoints, the symmedian point, and
  X(1)–X(200) through the existing `kimberling` tool. Match against the figure's points with the
  screen (spatial hashing with tolerances from `tolerance.ts` only), then confirm each match with
  the local test.
- An identification of an unnamed or user-built point with a Kimberling centre beyond the common
  ones (for example "X is X(110) of ABC") is a valuable result for medalists: show it in tier 3.

### W4. A standard-theorem library as closure rules

Turn the five lemma tags into a library of standard configurations. Each entry is data: a
pattern over recognised objects (W3) and the closure, its hypotheses and non-degeneracy
conditions, and the facts that hold. When a pattern matches, its facts enter the closure and the
angle lattice, and everything that follows is attributed to that entry.

Each entry needs, in the same commit: the data, a property test over many random triangles that
checks every listed fact with the exact rung where available (the mod-p rung for polynomial
kinds, otherwise numeric), a degenerate-case test (for example a right triangle, where H is a
vertex), and a test that the entry hides only true facts.

Candidates, in rough order of value. Include an entry only if you can state it precisely and its
property test passes; otherwise put it under "Uncertain":

- Orthocenter–circumcenter: O, G, H, N collinear with OG : GH = 1 : 2 and N the midpoint of OH;
  AH = 2·OM_a; the reflections of H in each side and in each side's midpoint lie on the
  circumcircle (the latter is the antipode of the vertex); O and H are isogonal conjugates.
- Nine-point circle: centre N, radius R/2, through the midpoints of the sides, the feet of the
  altitudes and the midpoints of AH, BH, CH.
- Orthic triangle: the altitudes are bisector lines of its angles (as directed-angle rows,
  covering internal and external cases).
- Incenter and excentres: the incenter–excenter lemma (the second intersection M of AI with the
  circumcircle satisfies MB = MC = MI = MI_a); ABC is the orthic triangle of the excentral
  triangle, whose orthocenter is I; equal tangent lengths from each vertex to the incircle and to
  each excircle.
- Symmedians: the tangents to the circumcircle at B and C meet on the A-symmedian.
- Simson line, Miquel point, radical axis and radical centre (already tags: make them rules).
- Spiral similarity: the centre of the spiral similarity sending AB to CD lies on the circles
  through the intersection of lines AC and BD (state and test the exact form before adding).

The maintainer decides the final contents. List every entry you add, with its statement and
test file, in STATUS under a heading the maintainer can review line by line.

### W5. Ratio chasing (only after W0–W4 and W6 are integrated and green)

Lengths are positive, so their logarithms are linear, and length ratios can use the same
integer-lattice method as angles. Represent constants exactly as prime-exponent vectors of
rationals, never as floating-point logarithms. Rows may come only from sound sources: equal
lengths, midpoints, homothety and similarity ratios, power of a point (unsigned products along two
lines through a point meeting one circle), the angle bisector theorem, and similar triangles
implied by two directed-angle equalities already in the angle lattice (with non-degeneracy). Same
testing standard as W4. If this cannot be finished to that standard, leave it out entirely and
record it under "Not done".

### W6. Public interface

- Put "What is special?" and "Special positions" where public users find them, next to the
  existing current-figure claim results in Objects → Claims (ADR-0098), with a palette and search
  entry. Follow the existing workspace, modal and keyboard rules (SPEC §15, ADR-0068, ADR-0074).
- Each fact shows: its statement in the claim language, what was checked (for example "exact
  over Q, 40/40" or "numerical, 40/40"), its tier and reason, hover highlighting on the canvas,
  and "Add as claim" (one undoable edit). Folded groups and hidden facts expand to their members
  and derivations.
- Progress, cancel and the visible caps line work as today. Results go stale visibly after any
  relevant edit (W1).
- Browser coverage: desktop and phone (390×664), keyboard only, hosted, PWA offline and the
  single-file build, in every supported engine. Public-build tests must also check that `testClaim`
  and `branchFix` are still never dispatched.

### W7. Turning it on

Only when §7 holds: switch the public builds to allow `find` and `hunt`, update SPEC, the ADR,
`docs/workspace.md`, generated docs (`pnpm docs:tools`, `pnpm docs:lang`) and CHANGELOG.

## 5. Evaluation targets

These are targets, not facts. Report the real numbers whether or not they are met.

- **False facts: 0** across all figures, both sets, with the independent truth check. A single
  false fact blocks release.
- **Hold-out found rate:** the stated claim is found (shown, or inside a shown group or class) for
  at least 90 % of eligible claims. A claim that is a consequence of a library entry counts as
  found only if it is listed inside that entry's folded group; report those separately.
- **Hold-out noise:** median number of facts shown above the stated claim ≤ 3; 90th percentile
  ≤ 10.
- **Stated claims never hidden** in the trivia tier.
- **Performance:** all existing budget gates pass unchanged; report the median and worst finder
  time per figure.

Also report the same metrics for the baseline (W0) so the improvement is visible.

## 6. Independent review (fresh agents with no access to your reasoning)

Before W7, run three separate reviewers. Give them the code and the outputs, not your
conclusions.

1. **Soundness attacker.** Tries to make the finder report a false fact or hide a true one:
   near-coincidences, very large and very small coordinates (the ADR-0065 pattern), near-tangency,
   mirrored figures, right and degenerate triangles, points built in unusual ways, figures that
   match a library pattern only approximately. Every confirmed issue becomes a failing test, then
   a fix.
2. **Medalist-style panel (simulated, and labelled as simulated in STATUS).** For 20 hold-out
   figures chosen by seed, the reviewer sees only the figure text and the finder output, and rates
   each of the top 10 shown facts as trivial, standard, useful or key. Report the distribution
   and every fact rated trivial or standard that was shown above tier 3, then fix the causes in
   general rules (never per problem).
3. **Rules reviewer.** Checks the diff against `CLAUDE.md` and SPEC: purity, tolerances, file and
   function sizes, frozen tests, ADR coverage, banned words in user-facing text, and dependency
   directions.

## 7. Acceptance

All of the following, with command output pasted into STATUS:

- `pnpm verify` green locally and in CI on the final commit; browser suites and export checks
  green in CI for both public and internal builds.
- Benchmark (§5) reported for baseline and final, both sets, with the per-figure table committed.
- Zero false facts; the ADR-0065 regression and every soundness-attacker case pass.
- The three reviews are done and every finding is fixed or listed under "Known bugs".
- ADRs (reserve numbers 0106 onward centrally; see §8), SPEC, generated docs, CHANGELOG and
  STATUS updated. STATUS uses the template headings in `CLAUDE.md` and is marked
  **NOT ACCEPTED, awaiting maintainer review**. The maintainer decides acceptance.
- A pull request to `main` describing the behaviour, the benchmark results, the library list for
  review and the remaining limits. Do not merge it.

## 8. Running many agents for many hours

- **Lead agent** owns: the integration branch, ADR number reservation (keep a table in STATUS),
  shared types (`packages/discovery/src/types.ts` and any new interface files, defined before
  workers start), SPEC, STATUS, CHANGELOG and the final verification.
- **Workers** each own one workstream on their own branch or worktree, with a stated list of files
  they may edit. No two agents edit the same file at the same time. A worker's branch must pass
  `pnpm verify` before integration, and the lead re-runs it after every merge: individual green
  runs do not show that the combined tree passes.
- Suggested parallelism: W0 and W1 first, in parallel. Then W2, W3 and W4 (W4 depends on W3's
  recognition interface, so fix that interface first). W6 can start on the UI shell in parallel
  with W2–W4. W5 last. Reviewers in §6 must be fresh agents that did not write the code.
- **Checkpoints**: at least every two hours, commit, push the integration branch, run the
  development benchmark, and append a short progress entry to STATUS (what is done, what is
  next, current numbers). If a context resets, resume from STATUS and the git log, never from
  memory.
- If a workstream is blocked, record why in STATUS and move to the next one; do not leave stubs,
  TODOs or disabled tests behind.
- Small commits with clear messages, each green where possible. Bug fixes: failing test first,
  same commit as the fix.

## 9. Final report

End with a short report: what changed for the user, the benchmark table (baseline vs final, both
sets), the library entries added, the review findings and their fixes, what is not done, known
bugs with reproductions, uncertain mathematics, every frozen-test change with its ADR, and the
pull request link.
