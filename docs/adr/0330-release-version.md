# ADR-0330 · Show the release number alongside the build

## Context

A tag identified the first beta while the app and packages still reported
`0.0.0`. A full source revision identifies the build, but a teacher could
only compare it with a commit to find the corresponding release.

## Decision

Set one semantic version across the root, app, libraries and install manifest.
Test their agreement at verification time. Each library reads its own manifest
for its public `VERSION`. The web app reads its own release number for debug
reports and formats `1.0.0-beta.1` as “1.0.0 Beta 1” on screen. Use the same
label for the tab, More menu, Help and the offline download page.

Retain the full source revision in Help and debug reports. Include the release
in `release.json` and reject a different version during artifact verification.
Check the app and the checksum of the served offline copy after deployment.

The service worker reports the version as well as the build and cache names.
Existing tabs can continue reading the build. When two different releases
are available, show both names. For a rebuild of the same release or a worker
without a release number, keep the build comparison.

## Consequences

The installation identity, content-based cache invalidation, update confirmation,
recovery data and drawing formats are unchanged. The version of a downloaded
copy always comes from the file itself, even when the current site is newer.
Future releases need matching workspace versions before publication.
