# ADR-0306 Contest Problems and the Discovery switch

## Context

The book opens collections of international, regional and national
problems as well as the full example catalogue. The former shortlist
label hid that scope. Discovery enables two searches. It was difficult to
find among the display settings in View.

## Decision

Label the existing book button **Contest Problems**. Retain this name in
the accessibility tree at phone widths where the button shows only a
book. Preserve the default shortlist, the full catalogue, opening a
preview before replacing the drawing, and focus restoration on close.
The claim build's compact header must shrink the title column to keep
all the buttons and the tool search reachable.

Put **Discovery (beta)** first in **More actions** (⋯) on desktop and
phones. Keep its help text, accessible description, preference key,
session fallback, off default and cancellation behavior. Keep Theme
and Wrap script lines in View. The disabled-command hint and manual
point to the switch. This supersedes only the control names and locations
in ADR-0104, ADR-0272 and the corresponding passages of SPEC.

## Alternatives

- Duplicating the switch in two menus would add another focus stop and
  two places to look for one preference.
- Moving the archive into the overflow menu would cost an extra click
  every time a coach opens a new question.

## Consequences

Bookmarks, the file format and the saved preferences stay unchanged.
The manual also illustrates the existing library deletion flow and
explains how to retain the geometry of an expanded command.

Frozen tests keep the same behavior checks. In `apps/web/e2e` the files
`controls`, `discovery-interface`, `flows-keyboard`, `imo-examples`,
`present-lessons-cross`, `present-lessons-mobile`, `present-review-draft`,
`regional-shortlist`, `shortlist` and `workspace` (all `.spec.ts`), plus
`helpers.ts`, follow the new button name. `test/examples-keys.test.ts`
checks it and excludes the obsolete name. `discovery-setting.ts` and
`discovery-beta.spec.ts` follow the three-dot menu. The latter also
checks absence from View, an accessible explanation, toggle by Space
and focus return to the correct disclosure on Escape. Workspace
screenshots must show the new header, with existing masks and
comparison thresholds unchanged.

With the internal claim field enabled, the longer button could squeeze
“Nine-point circle” at 1,241 pixels. The search input can now yield
space throughout the single-row range. Between 1,241 and 1,279 pixels
the View and Export text labels remain and the two decorative arrows
are hidden. `apps/web/e2e/flows-design.spec.ts` adds the 1,279-pixel
boundary to the full title, row height, claim width and visibility
checks. It retains every previous width and threshold.
