# Intra Squad Sunday League — v1.5

Mobile-first multi-competition league website with Firebase live data and Cloudinary gallery uploads.


## v1.2 highlights
- Home now opens the competition that Admin has marked **Current** on every fresh website/app open or reload.
- Browsing a past or future competition is temporary and no longer becomes the default on the visitor’s next visit.
- Only **Set as Current** in Admin changes the competition everyone sees first.
- Existing v1.1.3 POTM recommendation, responsive non-scroll standings, competition management, rosters, fixtures, gallery, backups, and Season 1 preservation are unchanged.

## v1.1.3 highlights
- Cleaner mobile Home page; the redundant **CURRENT VIEW** badge is removed.
- Home standings keeps the full table but is compact enough for phone screens.
- Admin can create future competitions directly from the website.
- Admin can initialize, set status, open, cancel, or safely delete a competition that never happened.
- Season 1 League is protected from competition deletion.
- Competitions containing played-match data/events cannot be permanently deleted; mark them Completed or Cancelled instead.
- Team Management supports add, edit, remove, transfer, and captain changes for the selected competition roster.
- Fixture Management supports add, edit/reschedule, and delete.
- Competition start/end dates automatically follow the earliest and latest fixture dates.
- League + Final competitions support automatic 1st Place vs 2nd Place finalists.
- Gallery remains competition-specific and can optionally be tied to a fixture.

Existing Season 1 Firebase data remains in `league/current` and is not migrated or overwritten by this release.

- Full-time POTM recommendation based on recorded goals, assists and card/own-goal penalties. Admin always makes the final selection.

## Version 1.5 broadcast setup
See [YOUTUBE_SETUP.md](YOUTUBE_SETUP.md) for safe staging and match-day steps.
