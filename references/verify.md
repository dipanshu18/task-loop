# Verify

**Run your own copy.** Use the project's run, login and seed skill if it has one. Check ports and
who owns them; never stop a server you did not start. Confirm the page is served from your
worktree. Two stacks on `localhost` share cookies, so use `http://<slug>.localhost:<port>`.

**Data.** Seed the local database so the change is visible: normal, edge, and one record that
must not change. If there is a migration or the seeding is invasive, use a throwaway copy. Made-up
people only, and never send a real message, call, email or CRM write.

**Browser.** BrowserOS neo first, then Playwright or Chrome. Put a whole flow in one script that
returns text. Cover each affected role, 390px and desktop, console and failed requests.

**Mobile.** iOS and Android whenever mobile or shared code changed. Prove the app runs your bundle
against your backend; an old build silently shows old code. Rebuild if native code changed. Use a
real phone for camera, Bluetooth, push and calls. Check keyboard, safe areas and clipping.

**On the user's phone.** Check that the app is really installed and its signing is valid, start the
backend and bundler on the LAN address, install, open it, and give the login and exact steps. Never
blind-tap, and stay out of personal apps. Keep it running until they say done.

**Before and after**

- Before comes from untouched code. Already edited? Use a temporary worktree at the base commit.
- After uses the same user, record, viewport and state. If the pair looks the same, fix the data
  and retake both. A new screen's "before" is `_new_`.
- Anything that moves gets a 10 to 40 second recording, as H.264 `.mp4`:
  `ffmpeg -i in.webm -c:v libx264 -pix_fmt yuv420p -movflags +faststart out.mp4`
- Mobile needs both platforms. No visible change: real output or a small table of values.
- Keep media outside the repo.

**Clean up** throwaway databases, simulators, changed settings and files the dev server rewrote.
If a surface was not tested, or something was stubbed, say so.
