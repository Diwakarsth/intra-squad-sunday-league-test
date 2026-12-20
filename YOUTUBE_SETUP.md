# Version 1.5 — PRISM + YouTube
Built from the confirmed v1.4 Final package with the Match Control scoreboard fix merged.
## Safe deployment
1. Back up your current website and league data. Do not restore/import data during this upgrade.
2. Upload all files in this ZIP (not the enclosing folder or ZIP itself) to the test repository. The index.html must be at the publish root.
3. The original Firebase web configuration is retained. The known test Netlify hostname, test GitHub Pages path and localhost are read-only in the app until a separate Firebase project is configured in firebase-environment.js. This is a UI safeguard only. It still reads public production data by default. Do not use production admin credentials in staging.
4. For full write testing, create a separate Firebase project, enable email/password Auth, create the test admin user with the email used by the existing app, and set the complete **test** web configuration in firebase-environment.js. Apply the supplied Firestore rules to the TEST project only. Populate it using fictional fixtures. No changes to the production project are required. Do not upload gallery images in test: the original Cloudinary configuration remains shared.
5. Test the admin scoreboard on mobile and desktop. Test scheduled/live/replay labels, opening a video, copying each fixture's overlay URL, and a goal or timer change using test data. Confirm the PRISM camera preview and an unlisted YouTube test.
6. After success, deploy the same ZIP (with the original null override) to the official website. Keep the official Firebase configuration and already deployed Firestore rules intact; verify those rules first. No data migration is needed. Broadcast records use league/{competition document}/broadcasts/{fixture id} and the existing recursive league rule. New links are kept separate from match data and the existing backup/restore export does not include these new subcollection records. Keep a separate record of video links.
## Match day
1. In YouTube Studio or PRISM, schedule a video. Copy the public watch/share link, not the RTMP address or stream key.
2. In League Control Center, open the competition and select its fixture. Under YouTube Broadcast, paste the viewing link, choose Scheduled, and Save Broadcast.
3. Copy the fixture-specific PRISM scoreboard URL. Add as a Web source in PRISM's My Studio. Position it in camera preview before going live. Reuse the same source by replacing the URL for the next fixture. Hide the overlay to stream a clean video.
4. Select the scheduled broadcast in PRISM, go live, verify playback on YouTube and set the website's Broadcast status to Live. Starting a match and starting the YouTube broadcast are independent.
5. When the broadcast ends, set status to Replay. The linked video can play in Live TV and the fixture list if YouTube allows embedding. The Open on YouTube link is available if embedding fails. YouTube processing/visibility restrictions may affect replay availability. The website does not start or end a broadcast.
6. Broadcast labels are set manually by the league admin, not verified against the YouTube API. No stream keys, API secrets or YouTube logins are stored.
## Scoreboard links
scoreboard.html?demo=1 — sample data, no Firebase reads
scoreboard.html?setup=1 — select competition/fixture as a read-only utility
scoreboard.html — follows active match in current competition
Use the generated fixture-specific link when broadcasting multiple scheduled games.
