# ADR-0238 • Keep configuration labels legible in both themes

## Context

During the nine-point circle check, a screenshot showed white lettering on the pale blue configuration label. The original foreground token is intended for solid fills. On a soft fill the contrast was 1.18 in the light theme and 1.31 in the dark theme.

## Decision

Use [the accent text color](../../apps/web/src/panels/discovery-results.css) over the same soft fill. The label retains the word **Configuration** in the heading and on each member.

## Consequences

The contrast ratios are now 5.24 and 6.04 respectively. The [keyboard browser test](../../apps/web/e2e/discovery-browser.ts) reads the actual foreground and background colors of the group label and the expanded member in both themes. It requires a ratio of at least 4.5 in each case. The earlier dark badge failed this check at 1.31.

## Alternatives

A solid accent background would give the label as much visual weight as an action. Retaining the soft fill keeps it distinct from buttons.
