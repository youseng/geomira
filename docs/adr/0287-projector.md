# ADR-0287 • Project a public frame from a private screen

## Context

A laptop may already be mirrored when a teacher selects Projector. Opening the other
window can fail. Moving it to a display and granting full screen are browser and
operating system actions. The teacher must be able to read ahead, even if the other
window closes or reloads during a lesson. The same interaction has to work offline.

## Decision

- Open a fresh blank window from the menu click and immediately clear its opener.
  If the window already has one complete `about:blank` entry, keep that page. In
  WebKit, navigating again after dropping the opener would give the page an opaque
  origin. If the hosted popup starts with zero entries, commit a blank page first.
  Otherwise Firefox can ignore a reload and leave the audience connected. For a
  local file use `replaceState(null, '')` in the inherited page instead. A second
  navigation can remove Chromium's access to a local file's popup. Chromium shows
  zero entries here until the first refresh. Check the initial history, blank body
  on refresh, disconnection and one final entry with no state or opener.
  Wait for the blank page to be ready before installing the board CSS from the
  app bundle, including the local label face. Mount the React portal only in this
  initialised blank document. A cancelled opening cannot authorise a later connection.
  The presenting page owns the only session.
  A double-click inside the new window requests or leaves full screen.
- Initially show only a placement instruction there and a confirmation dialog here.
  Check the identity and liveness of the window again on confirmation. Only this
  transition permits mounting the private screen and the audience board.
- Compute a display for the other window's measured area on the presenting side.
  Pass the audience component a frozen, explicitly constructed board frame with the
  projected display, its text boxes, question, scale, colours and teaching marks.
  Use the destination pixel ratio and redraw on changes. No document, notes, view
  names, navigation data or input handlers enter the audience component.
- Leave about 70% of the laptop for the interactive board. Keep status in words and
  a filled dot, an elapsed clock and Freeze available above the scrollable notes,
  next drawing and view list. Show the next drawing at two samples per CSS pixel
  (ADR-0284). Stack the private panel below the board on narrow screens.
- Freeze retains one immutable input on the presenting side. Include the position
  on arrival at the step, so resizing, resuming from blank or reconnecting after
  a drag preserves the same framing rule (ADR-0283). Unfreeze takes the current
  input immediately, bypassing transitions. Blanking takes precedence over both.
- Observe page exits, focus changes and a periodic window and document check. On
  loss remove the private material, including any read-ahead, and offer reconnection
  or a deliberate return to one screen. Reconnection requires fresh confirmation
  and preserves any freeze. Ignore stale notifications from a previous window.
  On leaving Present or the main page, remove the audience mount before closing
  the original window. A navigated replacement page is left alone.

## Consequences

The popup needs no app load, network, storage, URL carrying a lesson or second
geometry document. The teacher still needs to move the window onto an extended
display and verify that the laptop is private. If opening fails, the one-screen
board remains available. The browser cannot guarantee a notification from a
crashed process.

## Alternatives

Showing notes as soon as a window opens can expose them while screens are mirrored.
A second copy of the app would need its own state, startup and synchronization,
including on disk. Sending screenshots would lose the destination's text layout and
pixel ratio. Queuing updates during Freeze would publish skipped steps on resume.
