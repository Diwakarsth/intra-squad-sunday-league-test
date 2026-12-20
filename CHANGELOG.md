## 1.4 Final
Consolidates all fixes through 1.4.4; public version label is 1.4.

## 1.4.4
- Fit standings within card margins; wrap team names and retain all columns.
- Reflow fixture cards with centered scores and separate match metadata.

## 1.4.3
- Fix player row hover and active contrast and full statistics goal labels.

## v1.4.2
- Restored Football • Friendship • Community banner tagline.
- Homepage standings directly above latest results on desktop and mobile.

## 1.4.1
- Upcoming Fixtures label; latest results sorted by match date and kickoff descending.
- Competition catalog opens individual competition home dashboards; removed top shortcuts.
- Fixed five-tab mobile navigation.

# v1.2 — UI and Competition Management Update

- Swipeable upcoming fixture carousel on mobile, with chronological ordering and desktop arrows.
- Compact POTM under full-time scores and in fixture list/details.
- Display Match 1, Match 2, etc. per competition while preserving Firestore match IDs.
- Chronologically ordered fixtures (date and kickoff time); existing week assignments retained.
- Admin master registered-player dropdown loaded from existing competition documents; duplicate prevention.
- Team names in standings navigate to the Teams tab; Instagram icon only links to the league profile.
- PWA cache and version updated.

Note: This is a non-destructive frontend update. Existing Firestore data is not migrated. Secure signed Cloudinary uploads, full team/competition profile routing, and comprehensive security audit are not included in this release.

# v1.1.4 — Current Competition Home Default

- Fresh website/app opens and reloads now select the competition marked **Current** in `league/config`.
- Removed persistence of a visitor’s last-viewed competition, so browsing history no longer controls the next Home screen.
- Visitors can still switch competitions during the current browsing session.
- Admin **Set as Current** remains the only action that changes the default competition for everyone.
- Existing Firebase competition data and Season 1 data are not migrated or overwritten.
- POTM recommendation and v1.1.2 responsive non-scroll standings are preserved.
- PWA/app version and cache updated to 1.1.4.

# v1.1.3 — POTM Recommendation

- Added automatic Player of the Match recommendations after a fixture reaches Full Time.
- Recommendations use recorded match events: goals and assists add weight; yellow/red cards and own goals reduce it.
- Shows up to three candidates, with the strongest candidate first.
- Admin must confirm the POTM; the site never awards it automatically.
- Selecting a different candidate replaces the existing POTM for that fixture, preserving the one-POTM-per-match rule.
- v1.1.2 responsive non-scroll standings behavior is preserved.
- PWA/app version and cache updated to 1.1.3.

# v1.1.2 — Responsive Standings

- Standings tables now fit the available screen width on phone, tablet, laptop, and desktop.
- Removed horizontal scrolling from both Home standings and the full Standings page.
- Desktop/laptop keeps a full readable table with all columns visible at once.
- Phone layouts use compact typography, spacing, and hidden mini logos to preserve all table columns without page/table scrolling.
- No qualification dotted line or extra standings decoration is added.
- Existing competition management, roster management, fixture management, gallery, and Firebase data behavior from v1.1.1 are preserved.
- PWA/app version updated to 1.1.2 and cache updated to `issl-v1.1.2`.

# v1.1.1 — Mobile & Competition Management

## Home / mobile
- Removed the redundant `CURRENT VIEW` badge below the tournament/competition name.
- Simplified Home quick links to Fixtures, Teams, Stats and Gallery.
- Tightened Home spacing and cards for smaller phone screens.
- Full Home standings table remains visible with `# Team P W D L GD Pts`, using compact phone sizing instead of forcing page-wide overflow.
- Added additional width/overflow safeguards for mobile cards and grids.

## Competition management
- Added Create New Competition from Admin (no code release required for ordinary future competitions).
- Added Cancelled competition status.
- Added safe Delete Competition for competitions that did not happen.
- Season 1 League cannot be deleted.
- Current competition cannot be deleted or demoted until another competition is set Current.
- Competitions with played/live match data or recorded events cannot be permanently deleted; use Completed/Cancelled instead.
- Permanent deletion requires typing the competition name.
- Competition Firestore document and its Firestore gallery records are removed; Cloudinary originals are not deleted.

## Teams / rosters
- Team Management is competition-scoped.
- Added Edit Player to change player name, jersey number and position.
- Existing Add, Remove, Transfer and Change Captain actions remain available.

## Fixtures / dates
- Admin can create, edit/reschedule and delete fixtures from the website.
- Competition date range automatically recalculates from the earliest to latest scheduled fixture.
- League + Final competitions keep `1st Place vs 2nd Place` Final placeholders and automatic finalist resolution.

## Data safety
- Existing Season 1 data remains in `league/current` and is not migrated or overwritten.
- Firestore rules remain unchanged.
- PWA/app version updated to 1.1.1 and cache updated to `issl-v1.1.1`.


## v1.2 — Admin fixture ordering
- League Control and Match Events dropdowns show consistent Match #, Week #, date/time and teams, sorted by kickoff date/time.
- Weeks displayed based on distinct chronological match dates; underlying historical week fields and match IDs are preserved.
- Editing a fixture schedule no longer resets existing scores or match status.

## v1.3
- Player profiles clickable in completed match detail goals, cards, lineups, substitutions, POTM.
- POTM removed from collapsed fixture cards and latest-result summary; shown in expanded match details.
- Competition catalog navigates to selected competition overview with standings, fixtures and teams.
- Navy-and-white visual refresh.


## v1.3 approved visual update
- High contrast navy and white homepage, reordered dashboard, gallery preview, Instagram after gallery, competition shortcut row, league banner.
- Competition shortcut buttons open the competitions catalog for accurate selection.
- Dynamic league data remains loaded from Firebase.

## Version 1.5 — PRISM / YouTube
- Merged the Match Control scoreboard visibility fix, including mobile goal button layout and no-fixture state.
- Added per-competition, per-fixture broadcast metadata, manually managed scheduled/live/replay status and a public Live TV page.
- Added read-only scoreboard overlay with fixture-specific links and demo mode.
- Preserved original fixture, event and roster management and Firebase settings. No migration.
