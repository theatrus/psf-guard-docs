# Screenshot capture record

Record each documentation screenshot here when you capture it, including
replacements. This record stays after the release screenshot plan is complete.
The plan describes what to shoot; this record describes what the saved image
actually shows and how to repeat it.

The first three captures below were made on October 17, 2026. Other existing
images predate this record. The October 16 scouting notes in
`SCREENSHOT-PLAN.md` describe planned shots, not completed captures.

## Recording a capture

- Add a section for the asset filename and a dated entry for each capture.
  Append reshoots under that asset; keep earlier entries.
- Commit the image and its entry together. Record the final file's SHA-256
  (`shasum -a 256 assets/<filename>`) so the entry identifies the exact image,
  even after the file is replaced.
- Record the actual state after the view finishes loading. Copy the URL, then
  list steps for anything it does not restore. Use stable IDs and filenames
  as well as display names; row numbers and names alone can change.
- Distinguish measured values, predictions, warnings and stored grades. Record
  visible counts and values as observations at capture time, not promises
  about the next capture. Note missing data, unfinished jobs or stale previews.
- Record only what you checked. Use `unknown` for missing details and explain
  any step that prevents an exact reshoot. Do not infer old capture settings
  from a planned shot or an image alone.
- Omit credentials, private paths and precise site coordinates. Sanitize URLs
  before saving them. Record which areas were redacted, without recording
  their private contents.

## Entry template

Copy this under **Captures**, once for each new asset. For a reshoot, add only
another dated entry under its existing asset heading. Mark unused fields
`not applicable`.

```markdown
### assets/<filename>

#### <YYYY-MM-DD HH:MM, timezone> — <initial capture or reshoot>

- **File:** SHA-256; final pixel dimensions; format.
- **Used by:** page paths and section headings; caption or figure purpose.
- **Build:** PSF Guard version and commit, if available; browser or desktop app;
  server hostname or disposable fixture name. Note if the frontend differs.
- **Capture environment:** OS; browser/app version; viewport in CSS pixels;
  device scale factor; browser zoom; theme; locale and displayed time zone.
- **Source:** database name and ID; rig; project/target name and ID. Include
  frame GUID and filename, session date/ID, flat-group ID, plan/panel ID, or
  stack/channel/exposure group as relevant. For a local fixture, record its
  script, repository commit, inputs and seed so it can be recreated.
- **URL:** sanitized full route and query string.
- **UI state:** tab/view; filters; sort and grouping; selected and current
  frames; score scope; expanded panels, menus and dialogs; scroll position;
  image zoom/pan; overlays; stretch; palette and processing settings.
- **Observed state:** visible counts, integration times, scores, grades,
  warnings, calibration findings, build/job state and selected measurements.
- **Preparation and reshoot steps:** ordered steps from opening the URL to
  the captured state, including waits for previews or overlays. Identify
  prerequisites and any step that writes data. Use a disposable catalog for
  staging changes; a capture record does not authorize changing live data.
- **Composition:** full window or cropped element; crop coordinates and their
  units; pointer/hover state; resizing, annotations and redactions. For a
  composite, list source captures and how they were arranged.
- **Verification:** what was checked in the rendered image; missing evidence,
  known differences, and anything to recheck before reshooting.
```

## Captures

### Shared environment — October 17, 2026

- **Source:** signed-in Chrome browser at `https://psf-guard.atpn.co`.
  Server Information reports **0.11.0**. The captured UI has the features
  described for 0.12; the deployed commit and frontend/backend match are
  unknown. Do not treat the version label as a verified 0.12 release build.
- **Environment:** macOS 27.0.1; installed Chrome 155.0.8059.82; dark app theme;
  English UI. Viewport at capture: **1744 × 1142 CSS px**. Effective device
  pixel ratio: **1.8**. CSS-to-CDP capture coordinate ratio: **0.9**, consistent
  with 90% browser zoom on a 2× display; zoom was not read from Chrome's menu.
- **Capture method:** Chrome `Page.captureScreenshot`, JPEG quality 95,
  `fromSurface: true`, `captureBeyondViewport: false`, clip scale 1. Clip
  rectangles below use CDP device-independent pixels (DIP), not final pixels.
  Multiply the listed CSS crop by 0.9 to obtain the CDP clip. Saved files
  contain roughly 1.8 image pixels per CSS pixel. No resizing, annotations,
  compositing or redactions were applied. The cursor is absent from the files.
- **State:** existing live data only. No grades, group boundaries, light
  assignments, saved plans or activation state were changed. Background jobs
  were already running; none were started or stopped for these captures.
  Temporary viewport overrides were reset before capture. Mosaic overlay
  preferences were restored after capture.
- **Documentation check:** all three images loaded at the guide's 824 CSS px
  column width with their aspect ratios intact. Captions carry the key values;
  the lightbox and full-resolution link were checked for the flat comparison.
- **Reshoot:** use the same view dimensions if possible, but remeasure the crop
  after loading. UI changes, new frames and refreshed derived results can move
  controls or change counts. Inspect each final image before replacing it.

### assets/release-012-calibration.jpg

#### 2026-10-17 17:59 PDT — initial capture

- **File:** 2476 × 1152 px, JPEG. SHA-256: `321d3be101c0138e03a985719c3fa2c307e02369f5edc4961fc9791a190023d8`.
- **Used by:** `docs/new-in-0.12.html#calibration`; grading a flat from its
  measured difference from the session, despite no clipped pixels.
- **Build/environment:** shared environment above. Frame time displays UTC−5.
- **Source:** starfront-redcat61, database `db-49b9f973`, project 2,
  Teddy Bear Nebula QMark; redcat61 / ZWO ASI2600MM Pro.
  Session `c86f7ba628d954df`, September 13, 2026.
  Frame `b28da39d-e31d-43f9-a226-944aa648e997`,
  `2026-09-14_07-05-02_OIII_-5.10_32.62s_0002.fits`.
- **URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=c86f7ba628d954df&calKind=flat&calGrade=poor&calFrame=b28da39d-e31d-43f9-a226-944aa648e997
- **UI state:** Frames → Sessions; project scope on; Type Flat; Grade Poor;
  other filters All/Any; Missing files and Duplicates off; Order As shot.
  Normal stretch, Compare with session off, Spots off, Full size off.
  Fit selected; viewer reads 85%. Frame details and measurement table visible.
- **Observed state:** Poor · uneven light; excluded from masters; illumination
  difference 13.9%, limit 5.0%. Frame/session: level 58.5%/50.5%; clipped
  0.000%/0.000%; noise 1.02%/1.13%; 0 spots and 9/10 large disks.
  Ten of ten session frames measured; frame in 13 masters.
- **Reshoot steps:** open the URL, wait for the session and preview to load,
  verify the filename and Poor reason, and click Fit. Keep the viewer controls
  and the entire details card in the crop. No data changes are needed.
- **Composition:** CSS crop `(344, 490, 1376, 640)` at the top of the page;
  CDP clip `(309.6, 441, 1238.4, 576)`. Viewer and detail card only; the session
  navigation is outside the crop. No hover tooltip. Actual ratio comparison
  is off; the table compares frame and session measurements.
- **Verification:** loaded preview was 1042 × 696; final JPEG checked for
  complete controls, filename, grade, measurements and limit. Subtle variation
  is visible in the flat; this is not proof of a particular dust or dew cause.

### assets/release-012-flat-groups.jpg

#### 2026-10-17 17:59 PDT — initial capture

- **File:** 2358 × 1356 px, JPEG. SHA-256: `048288c63bfaf61ad536379773b728f64ad601863ff46fd11018b11eb17cc351`.
- **Used by:** `docs/new-in-0.12.html#flats`; measured changes across a flat-group
  boundary. Bubble is only the route into the full rig library.
- **Build/environment:** shared environment above. Frame times display UTC−7.
- **Source:** c925-scheduler, database `db-d6eaaf55`; C925 / ZWO ASI2600MM Pro;
  full calibration library, not the Bubble project subset. Group
  `d067a2659094e08f`, **Group 2 of 4 · OIII · 100.9–104.4°**, August 10,
  1 night / 10 flats. Earlier session `1c0d0817c025cfba0ea865842557a062`
  (May 19); later session `c7749f98b0cd8d918e699165e342f5f2` (August 10).
  Selected frame `766f5294-a5c8-4974-8fe0-d77a440d91bb`,
  `2026-08-11_06-05-44_OIII_-10.00_36.28s_0000.fits`.
- **URL:** https://psf-guard.atpn.co/#/calibration?db=db-d6eaaf55&project=1&current=8620&calBrowse=groups&calGroup=d067a2659094e08f&calFrame=766f5294-a5c8-4974-8fe0-d77a440d91bb&calEarlier=1c0d0817c025cfba0ea865842557a062&calLater=c7749f98b0cd8d918e699165e342f5f2
- **UI state:** Frames → Groups; full library; filters All/Any; Missing files
  and Duplicates off. Group 2 selected, Compare across the older edge open;
  Normal stretch; Spots and Large dust on. Left list scrolled to the OIII
  100.9–104.4° family, with Groups 4 through 1 visible.
- **Observed state:** August 10 divided by May 19. New donut near (507,2054),
  1.8% against a 1% limit; overlay label 1.78%. Other annotations distinguish
  gone and moved dust and deeper vignetting. The newer group edge reports
  2.1% change at the bottom; the displayed older-edge ratio separately labels
  2.34% deeper vignetting at the bottom. Do not equate those comparisons.
- **Reshoot steps:** open the URL and wait for groups. If it falls back to the
  first B group, select the named OIII Group 2 explicitly. Click Compare across
  the older edge, wait for the ratio, and verify both dates. Turn Spots and
  Large dust on if needed. Scroll the group list to include Groups 4 through 1.
  No splits, joins, changed limits or light assignments are needed.
- **Composition:** CSS crop `(24, 78, 1310, 754)`; CDP clip
  `(21.6, 70.2, 1179, 678.6)`. `app-main` scrollTop about 169.44 CSS px;
  group list scrollTop about 3976.11. Crop includes list, comparison heading,
  date pair, stretch/overlay controls and complete ratio image; excludes the
  detailed annotation list beneath it. No hover tooltip.
- **Verification:** ratio preview loaded at 892 × 596. The orange new-donut
  marker encloses the dark donut near the left edge. Dates, 1.8% boundary,
  legend and final crop checked. The angle range and number of groups changed
  since scouting; use this captured state rather than the old range.

### assets/release-012-mosaic-editing.jpg

#### 2026-10-17 18:00 PDT — initial capture

- **File:** 2936 × 1524 px, JPEG. SHA-256: `ec2c75fc35c76f9c963da0759e5393e2e70abf4acbc6b8ebd928568f7229f687`.
- **Used by:** `docs/new-in-0.12.html#planning`; inspecting a captured panel
  while retaining its lock and measured overlap warnings.
- **Build/environment:** shared environment above. No site coordinates shown.
- **Source:** askar107phq, database `db-a01c581c`, project 21, Heart Mosaic;
  plan `051751d1-6b05-444e-9485-afbc6177dd5b`; panel `r1c2`, 336 frames.
- **URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **UI state:** Framing; All targets; Panel drag mode; Snap on; r1c2 selected.
  DSS (offline), north up / east left; width reads 5.18° (stage reads 5.17°).
  Equatorial grid on; Constellations and Deep-sky marks off for readability;
  Stacks off. Sky center 02h32m38.3s, +61°21′37″. Four panels locked.
  Right controls scrolled to Mosaic panels, with selected-panel details open.
  Minimum overlap 20%; added-panel overlap 20%; Whole mosaic selected.
- **Observed state:** panel field 1.79° × 1.20° at 0.6°. Panel counts:
  r1c1 343, r1c2 336, r2c1 329, r2c2 331. Overlap warnings: 18.9%, 18.1%,
  18.8%, 19.4%, all below 20%. Not activated yet, outside this crop.
- **Reshoot steps:** open the URL, wait for the DSS image and footprints, turn
  off Constellations and Deep-sky marks, then select r1c2 once (clicking again
  deselects it). Scroll the right controls to show its lock and field. Return
  the main page to its top so all four footprints fit. Do not unlock, drag,
  save or activate. Restore the two overlay preferences after capture.
- **Composition:** CSS crop `(56, 280, 1632, 847)`; CDP clip
  `(50.4, 252, 1468.8, 762.3)`. Main page at top; `framing-controls`
  scrollTop about 1482.78 CSS px. Crop includes the sky, layer controls,
  panel controls, lock state and all four overlap warnings. The pointer was
  outside the crop; no hover tooltip or annotations were added.
- **Verification:** all four captured boundaries and padlocks are visible;
  r1c2 remains locked. Center overlap labels partly overlap in the app; the
  complete values remain readable in the warning list. Do not claim the saved
  overlap minimum was achieved or that this plan has been activated.

### Second capture session — October 17, 2026

The seven entries below use the shared build, OS, browser and JPEG capture
method above. Viewport was **1744 × 1204 CSS px**, measured in this session;
effective device pixel ratio remained **1.8** and CDP coordinates use the same
0.9 factor. Theme stayed dark. No browser viewport override was used.
All captures used existing data and cached stacks. No grades, builds, saved
processing settings or jobs were changed. Temporary scoring changes were reset;
stack card size returned to its original Fit/1600 value.

Local browser review checked the grader, screening and stacking guides and the
homepage. Guide overviews render at 824 CSS px; the scoring crop at 420 px;
the color card at 640 px; the homepage preview at 1112 px. Aspect ratios stayed
intact. The issue list, score chips, scoring controls and color card also
opened in the lightbox with their captions and full-resolution links.

### assets/grid.jpg

#### 2026-10-17 18:09 PDT — reshoot

- **File:** 3138 × 1674 px, JPEG. SHA-256: `acce8b543106e2402ce43f5e77e56745cac2c27b9e0c6b0fc60e4fac28a2becc`.
- **Used by:** `docs/grader.html#grid`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source:** Iris Nebula, starfront-ultracat131, database `db-93617230`, project 1; target NGC 7023. Current frame 776, September 17 at 23:02:13.
- **URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **UI state:** Images, page top; Status, Filter, Flag and Calibration All; Dates Any; search empty; Size 300 px; Stats off. View: Group Date, Oldest first, Nights and hours, nights end at each rig's noon; night, all-sessions and calibration chips on; Separate exposure groups on. Zero selected; current frame has a cyan outline.
- **Observed state:** 822/822 images scored, 27 groups. First group September 17, L, 300 s: five Accepted frames, all with Sky Brightening warnings. Next group G, 120 s: 12 frames, 11 Accepted and one Rejected. Four visible G cards warn that their dark master has too few frames. Background jobs: 60%, one running, six waiting.
- **Reshoot steps:** open the URL; wait for Quality: 822 scored and the previews. Check View against the settings above, then close it. Keep the L row and first G row visible. The plan originally requested Group Filter; this capture uses Date to keep the verified score examples together.
- **Composition:** CSS crop `(0, 0, 1744, 930)`; CDP `(0, 0, 1569.6, 837)`. Header, toolbar and first two card rows. No tooltip.
- **Verification:** all visible previews loaded; score chips, grades and calibration icons readable. Scores and warnings do not replace the stored grades. Frame time zone was not exposed in this view; preserve the displayed timestamps when locating frames.

### assets/grid-score-chips.jpg

#### 2026-10-17 18:09 PDT — reshoot; replaces grid-score-chips.png

- **File:** 1800 × 530 px, JPEG. SHA-256: `76f14e9d166008c1a850a6f6163a87e400699436fb3c825a1409a8acb1361191`.
- **Used by:** `docs/grader.html#review-preferences`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source and URL:** same Iris catalog, frame 776 and route as `grid.jpg` above.
- **UI state and reshoot steps:** same grid state as `grid.jpg`; crop the first three L cards from September 17, 300 s. No selection or grading.
- **Observed state:** at 23:02:13, main/night/all-sessions scores 94/99/94, HFR 1.41, 22,149 stars; 23:07:21 gives 93/97/93, HFR 1.41, 21,898 stars; 23:12:30 gives 95/98/95, HFR 1.42, 22,270 stars. All three show Sky Brightening and a stored Accepted grade.
- **Composition:** CSS `(40, 243, 1000, 295)`; CDP `(36, 218.7, 900, 265.5)`. Three complete cards, no header or group title.
- **Verification:** checked final JPEG for all three chips, timestamps, HFR, stars, reasons and grades. Earlier PNG predates this record; its capture state is unknown.

### assets/sequence-issue-frames.jpg

#### 2026-10-17 18:11 PDT — initial capture

- **File:** 3138 × 1016 px, JPEG. SHA-256: `5b7f187439984c5e1bbfbfe3468e2057505cefbdbb3f6ccd34f216cfb8dc0699`.
- **Used by:** `docs/screening.html#issues`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source:** Golf of Mexico, ultra cat, database `db-e075b4ec`, project/target 12. Current frame 9568, June 28 at 02:09 AM.
- **URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=9568&filterName=G&scoreScope=target-filter%3AG
- **UI state:** Filter G; G · All sessions (612); Size 150 px; Cutoff Score 50; Select By hand, zero selected. Seven cloud events expanded; first event highlighted. Scoring defaults: Satellite trails off; Pointing, Temporal anomalies, HFR rise and Star loss 100%; Max HFR and Min stars off. Main scroll 0; Scoring closed.
- **Observed state:** score bands 122 at 90–100, 409 at 70–89, 81 at 50–69, none lower. Seven likely-cloud frame scores 65, 67, 73, 71, 70, 71, 70. Red and green grade dots appear under the chart. Background jobs at 99%, one running and six waiting.
- **Reshoot steps:** open the URL and wait for analysis. If changing Filter resets the scope, choose G · All sessions again. Expand 7 cloud events, click Jun 28, 02:09 AM, score 65, then let cursor scrolling finish. Scroll back to the top; keep zero selected. Do not grade. The list's times have no explicit zone label in this view.
- **Composition:** CSS `(0, 0, 1744, 565)`; CDP `(0, 0, 1569.6, 508.5)`. Header, toolbar, selected tab, list and full chart. No tooltip; highlighted chart bar marks the current frame.
- **Verification:** final JPEG shows the complete header and chart. Clicking the event changed the current frame without selecting it. Scores use all-session comparison; they differ from the same frame's single-session score.

### assets/sequence-cutoff-hfr.jpg

#### 2026-10-17 18:10 PDT — initial capture

- **File:** 3138 × 1650 px, JPEG. SHA-256: `a6318ffebcf5e254d30b469e81dbce3e017f32cf446357d9d4c2c253c8052871`.
- **Used by:** `docs/screening.html#cutoff`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source:** Golf of Mexico, ultra cat, database `db-e075b4ec`, project/target 12; HA · Jul 9, 2026, 10:08 PM (57), current frame 10952.
- **URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10952&filterName=HA&cutoffBy=hfr
- **UI state:** Filter HA; session above; Size 150 px; Cutoff HFR 1.84 (initial value, not moved); Select By hand, zero selected. Scoring defaults as in the issue-list entry. Main scroll 0; scoring closed; solved-pointing plot visible.
- **Observed state:** first three frames score 25 with Soft Stars; HFR 6.62, 6.28, 5.99. Later visible HFR values are around 1.4–1.6, below the line. Score bands: 11 at 90–100, 21 at 70–89, 22 at 50–69, none at 30–49, three below 30. The visible grade dots and first row's grades are Rejected. Background jobs 87%, one running, six waiting.
- **Reshoot steps:** open the URL; select the exact HA session if needed. Choose HFR, verify the 1.84 cutoff and wait for previews. Leave Select at By hand. No grading needed. Times have no explicit zone label in this view.
- **Composition:** CSS `(0, 0, 1744, 917)`; CDP `(0, 0, 1569.6, 825.3)`. Header through first card row, including pointing plot. No hover tooltip.
- **Verification:** final JPEG contains complete first-row cards and the three tall bars. The plan requested mixed grade colors and a rejected-bar tooltip; the actual catalog shows red dots here. No grades were staged. Caption explains that the cutoff does not change grades.

### assets/scoring-popover.jpg

#### 2026-10-17 18:11 PDT — initial capture

- **File:** 564 × 698 px, JPEG. SHA-256: `fc2fd9fd12fd6f02a7bd73421e12de5100bb12681d8e8020e05dbf091b10c3c5`.
- **Used by:** `docs/screening.html#limits`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source:** same Golf of Mexico HA session and current frame 10952 as the HFR-cutoff entry.
- **URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10952&filterName=HA&cutoffBy=hfr&penaltySatellite=0&penaltyPointing=1&penaltyTemporal=1&penaltyHfrRise=1.5&penaltyStarLoss=0.5&maxHfr=off&minStars=off
- **UI state:** Scoring open; HFR rise 150%, Star loss 50%; Satellite trails off, Pointing and Temporal anomalies 100%; Max HFR and Min stars off. Select By hand. Star loss slider focused. Main scroll 0. The HFR cutoff recalculates to 1.70 outside this crop.
- **Reshoot steps:** open the HA session; open Scoring. From 100%, increase HFR rise five 10% steps and decrease Star loss five 10% steps. Wait for Changed for this view. Capture before touching Save as default. After capture, click Reset to default; verify both penalties return to 100% and Save as default becomes disabled. This reset was checked.
- **Observed state:** Scoring (changed), two highlighted penalties, Changed for this view, Reset to default and Save as default. Satellite trails was already off in this user's defaults; do not describe this as built-in defaults.
- **Composition:** CSS `(640, 74, 314, 388)`; CDP `(576, 66.6, 282.6, 349.2)`. Scoring control and complete popover, plus By hand control. No tooltip.
- **Verification:** final JPEG shows all controls, values and the view-only status. Saved defaults and catalog grades were not changed.

### assets/stack-foraxx-card.jpg

#### 2026-10-17 18:11 PDT — reshoot

- **File:** 1108 × 1306 px, JPEG. SHA-256: `344bac447ce065f240df3bd9ec7b947b613393479b45435cf718e1dba137d781`.
- **Used by:** `docs/stacking.html#color`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source:** California Nebula, ultra cat, database `db-e075b4ec`, project/target 4. Foraxx SHO, 300 s exposure group. Color key `da718ffafabc7efe24623a1b2beefe4084c3d3eea029367dc30f677245d7fd35`, source revision `18df75db6d20fd1c-1e32e6` from its visible download link.
- **URL:** https://psf-guard.atpn.co/#/stacks?db=db-e075b4ec&project=4&target=4&current=561&cardsize=600
- **UI state:** Card size 600 px; separate exposure groups on; Accepted only off; Method Recommended; Calibration Auto; Order Capture sequence. Foraxx SHO already selected; Keep blank edges; completed. Pipeline phases and Processing stack collapsed. Page top. No settings changed except card size, restored to Fit/1600 after capture.
- **Observed state:** preview ready, 29/29 steps. Hα 181 frames / 15 h 5 m; OIII 577 / 48 h 5 m; SII 160 / 13 h 20 m; total 918 / 76 h 30 m. Processing summary: BG subtract, DC off, RC-Astro 6, Hα 1, OIII 1, SII 1, RGB 0. Auto MTF is selected for the three channels; deeper RC-Astro settings were not inspected.
- **Reshoot steps:** open Stacks and wait for cached metadata and previews; the initial loading state can briefly say Not built. Set card size 600, verify Foraxx SHO and the input counts, and crop the complete card. Do not build or change processing to recreate the image. The existing cache is a prerequisite.
- **Composition:** CSS `(872, 365, 616, 726)`; CDP `(784.8, 328.5, 554.4, 653.4)`. Complete card with a narrow margin. Source preview bitmap 2400 × 1601.
- **Verification:** palette, edges, loaded preview, completed status, processing summary, inputs and Masters button visible. Replaces an older Teddy Bear card whose capture state was not recorded. Blank registration edges remain, as selected.

### assets/stack-foraxx-california.jpg

#### 2026-10-17 18:12 PDT — initial capture; replaces stack-foraxx-teddy.jpg

- **File:** 2886 × 1806 px, JPEG. SHA-256: `1680caa3eb4ec1c5e234b36934db6fe1e259b49608300449bc152c48e6129ec1`.
- **Used by:** `index.html#stacking`.
- **Build/environment:** shared environment and second-session viewport above.
- **Source, build and processing:** same California Foraxx SHO cache and channel inputs as `stack-foraxx-card.jpg` above; source revision `18df75db6d20fd1c-1e32e6`.
- **URL:** https://psf-guard.atpn.co/#/stacks?db=db-e075b4ec&project=4&target=4&current=561&cardsize=600
- **UI state:** Inspect Foraxx SHO 300 s full size open; fit view at 13%; no manual pan. Keep blank edges. Full-resolution image reported 9576 × 6388, three channel stacks, 918 inputs, 76 h 30 m.
- **Reshoot steps:** prepare the card as above, click Inspect, and wait until the loading message disappears and dimensions show 9576 × 6388. Use Fit if needed. Crop the full dialog including its title, counts and zoom controls. Close inspector and restore card size afterwards. No build, download or processing change is needed.
- **Composition:** CSS `(70, 100, 1604, 1004)`; CDP `(63, 90, 1443.6, 903.6)`. Dialog only. Native capture, no image-only export or added labels.
- **Verification:** checked loaded nebula, title, counts, image dimensions and fit controls in final JPEG. Cached processing includes RC-Astro operations; this is not an untouched linear stack. Old Teddy Bear image predates the capture record.

## Full guide capture pass — October 17–18, 2026

Live captures use the shared server environment above; entries marked local fixture
use the isolated server described below. The live server reported 0.11.0; its deployed
commit and frontend/backend match remain unknown. Times below
are UTC. Job percentages and counts can change between inspection and capture.
The images show the final values; state notes record the inspected state.

Desktop captures use the normal viewport. The two phone captures use a temporary
375 × 812 CSS-pixel viewport with DPR 0.9; the override was reset afterward. PNG
files use lossless capture; JPEG files use quality 95. All crops are direct browser
captures. Some include the browser automation pointer highlight. No pixels were
retouched. Site coordinates were cleared in unsaved forms, then discarded.

Each entry includes the route, actual state, viewport, crop and file identity.
Open the route, use the named view or Settings section, restore the listed controls,
and wait for images and overlays to load before measuring the crop again. Settings
dialogs are not encoded in the URL: open Menu → Settings, then the section named
in the state. Unsaved examples must be discarded afterward. Do not start jobs or
change live catalog data to recreate a transient state.

All saved images were checked in contact sheets against the inspected UI. Tall
settings and narrow side panels use the guide's full-resolution lightbox for detail.
Specific differences from the planned shot are retained in the state notes and
the published captions. The machine-readable companion is
[captures-2026-10-17.json](captures-2026-10-17.json).

### assets/header-menu.png

#### 2026-10-18T01:20:55.499Z — capture

- **File:** 762 × 458 px; SHA-256 `eef74b6757c59908fba4f91e947f1a4cecb186dae9c07340a9184c51484cd593`.
- **Used by:** `docs/authentication.html`, `docs/configuration.html`, `docs/grader.html`.
- **Purpose:** Open the menu for Settings, keyboard shortcuts and server information.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Iris grid. Menu open. Signed in as atrus. Jobs 30%, 1 running, 22 queued, 5 waiting; 5 rigs, 0 online.
- **Composition:** CSS crop (1320, 0, 424, 255); CDP clip (1188.00, 0.00, 381.60, 229.50), scale 1.

### assets/settings-database-options.png

#### 2026-10-18T01:21:04.081Z — capture

- **File:** 1800 × 946 px; SHA-256 `19b3af3bdbe177013a7d1615952ac67eaf980c99a89534d34daf5a97893f3c66`.
- **Used by:** `docs/importing.html`.
- **Purpose:** Each database has its own image folders, calibration library and analysis options.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Databases, starfront-redcat61 card, 1753 calibration frames, 1424 cached masters. Automatic analysis, metadata fill and pairing on; calibrated-copy measurements disabled. No changes.
- **Composition:** CSS crop (232, 211, 1000, 526); CDP clip (208.80, 189.90, 900.00, 473.40), scale 1.

### assets/settings-catalogs.png

#### 2026-10-18T01:21:11.883Z — capture

- **File:** 1878 × 778 px; SHA-256 `d1f9b01ea27999b4d31dcf9e7ed43de1441d9a6b20a79261177d8a7505302ec4`.
- **Used by:** `docs/astrometry.html`.
- **Purpose:** Installed catalog packages support overlays, hinted solves and blind solves.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Catalogs; six packages installed. Blind solving recommended selected. Overlays, Hinted solve and Blind solve available. No catalog installation or validation run.
- **Composition:** CSS crop (210, 160, 1044, 433); CDP clip (189.00, 144.00, 939.60, 389.70), scale 1.

### assets/data-transfer.png

#### 2026-10-18T01:21:21.119Z — capture

- **File:** 1878 × 788 px; SHA-256 `d9c3df1ee953c69c32f2940b0c6d4c8400305e7d4fcc319f2a103df16551b0cd`.
- **Used by:** `docs/workflows.html`.
- **Purpose:** Choose the source, destination and action, then preview the changes before applying them.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Sync > Data Transfer. Merge catalogs, source starfront-redcat61, destination starfront-ultracat131, thumbnails checked. Preview not run.
- **Composition:** CSS crop (210, 160, 1044, 438); CDP clip (189.00, 144.00, 939.60, 394.20), scale 1.

### assets/settings-remote-psf-guard.png

#### 2026-10-18T01:21:21.171Z — capture

- **File:** 1878 × 720 px; SHA-256 `87475f2833614e6cdf2b6dd95e6b56e08c9c089b836dd6df0c2f7555402ef19a`.
- **Used by:** `docs/workflows.html`.
- **Purpose:** Add a peer before testing a connection or previewing a remote transfer.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Sync > Remote PSF Guard. No peers configured; Pull from peer; local starfront-redcat61. Actual empty state, so Test connection and Preview disabled.
- **Composition:** CSS crop (210, 597, 1044, 400); CDP clip (189.00, 537.30, 939.60, 360.00), scale 1.

### assets/settings-pixinsight.png

#### 2026-10-18T01:21:30.960Z — capture

- **File:** 1878 × 790 px; SHA-256 `b5999b7e4988e89ed7afc9d81d1c56360546c681d2cf8502fc4f5869ea7d0b89`.
- **Used by:** `docs/wbpp.html`.
- **Purpose:** Check the PixInsight executable and WBPP run folder before starting a run.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Setups > PixInsight. WBPP 3.1.0; /opt/PixInsight/bin/PixInsight.sh through xvfb-run. WBPP runs /var/lib/psf-guard/wbpp-runs, 525.2 GiB free.
- **Composition:** CSS crop (210, 546, 1044, 439); CDP clip (189.00, 491.40, 939.60, 395.10), scale 1.

### assets/settings-calibration.png

#### 2026-10-18T01:22:08.524Z — capture

- **File:** 1800 × 1508 px; SHA-256 `5690914d1427c18e3a43be52eb84a82b1a7d17061d1bf57c6d5bfcc7670edb4d`.
- **Used by:** `docs/calibration-masters.html`.
- **Purpose:** Global matching limits control which calibration frames can serve a light.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Calibration > Matching. Global defaults: rotation 2 degrees, focal length 1 mm, dark temperature 3 C, flat session 24 h; darks On, external masters Whenever one matches, automatic timezone, nights at rig noon. Crop Matching only to keep every field readable; Dark masters below not included.
- **Composition:** CSS crop (232, 145, 1000, 838); CDP clip (208.80, 130.50, 900.00, 754.20), scale 1.

### assets/settings-calibration-flat-groups.png

#### 2026-10-18T01:22:18.057Z — capture

- **File:** 1800 × 1620 px; SHA-256 `768d0423de319787a7df1d514b38d8644304f6f107c1237ad9f25bf0ea166850`.
- **Used by:** `docs/calibration-masters.html`.
- **Purpose:** Flat-group limits separate nights when dust or illumination changes.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Calibration > Flat groups and start of Light checks. By measurement; Dust split 1%, Light pattern split 2%; flat age 60/30 days, minimum master 5 frames, missing camera and flat Poor. Opened through Settings, not Edit limits.
- **Composition:** CSS crop (232, 143, 1000, 900); CDP clip (208.80, 128.70, 900.00, 810.00), scale 1.

### assets/settings-calibration-stacks-exports.png

#### 2026-10-18T01:22:46.000Z — capture

- **File:** 1800 × 284 px; SHA-256 `8edfc2007b58580aab22f44c24f52f9331b86cf03dd1cc0b5c370f937f05635f`.
- **Used by:** `docs/exporting.html`.
- **Purpose:** Leave out lights that cannot be calibrated. This example is an unsaved setting.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Calibration > Stacks and exports. Exclusion checked as an Unsaved example. Original value off; discarded after capture, no Save.
- **Composition:** CSS crop (232, 575, 1000, 158); CDP clip (208.80, 517.50, 900.00, 142.20), scale 1.

### assets/settings-unsaved-close.png

#### 2026-10-18T01:22:56.347Z — capture

- **File:** 3002 × 242 px; SHA-256 `9372b0b75f35e9102a39f4dcace324dcf38b42a1c524f90ddd24c351de007b9c`.
- **Used by:** `docs/configuration.html`.
- **Purpose:** Settings asks before discarding unsaved changes.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Calibration; change Stacks and exports checkbox without saving; Done opens unsaved-changes footer. Close without saving used next.
- **Composition:** CSS crop (38, 997, 1668, 135); CDP clip (34.20, 897.30, 1501.20, 121.50), scale 1.

### assets/settings-stacking.png

#### 2026-10-18T01:23:08.311Z — capture

- **File:** 1878 × 1332 px; SHA-256 `6e71fd7466a84ea7ff44b80528e2d23de48a12a9c63b20bc55f48bbb4d529019`.
- **Used by:** `docs/stacking.html`.
- **Purpose:** The Recommended preset combines reintegration, local background normalization and noise weighting.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Stacking. Recommended preset with Reintegrate, Local background, By noise and Chosen by Seiza. Crop upper method choices; registration and resampling continue below. No changes.
- **Composition:** CSS crop (210, 160, 1044, 740); CDP clip (189.00, 144.00, 939.60, 666.00), scale 1.

### assets/settings-stack-previews.png

#### 2026-10-18T01:23:21.179Z — capture

- **File:** 1878 × 1354 px; SHA-256 `2132a6c78eb729aea8ad92821d30788010ab8585fbef030e6a5ddd2480593cfa`.
- **Used by:** `docs/stacking.html`.
- **Purpose:** Choose when to refresh stack previews and whether to reapply their processing.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Stacking > Stack previews. Refresh on, wait 5 minutes after new frames and 15 after grades; missing channels on, old channels on, re-apply processing on. No changes.
- **Composition:** CSS crop (210, 267, 1044, 753); CDP clip (189.00, 240.30, 939.60, 677.70), scale 1.

### assets/settings-storage-disk-use.png

#### 2026-10-18T01:23:31.273Z — capture

- **File:** 1878 × 978 px; SHA-256 `dbe365aed8c17fb07dbab89350b9df2eacecd1659c5f111fd060a3a76867153c`.
- **Used by:** `docs/storage.html`.
- **Purpose:** Review each volume's use and set the cache limit before cleanup.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Storage > Disk use. Cache 49.4% of 1 TiB; stack and master volumes below 1%; limit 70%. Actual measurements at capture; no cleanup run.
- **Composition:** CSS crop (210, 160, 1044, 544); CDP clip (189.00, 144.00, 939.60, 489.60), scale 1.

### assets/settings-storage-folders.png

#### 2026-10-18T01:23:36.773Z — capture

- **File:** 1800 × 710 px; SHA-256 `c3ede53398c2f98c4e9b41b18e6e0ae81b59b2f82742105136b1acf3716a0268`.
- **Used by:** `docs/storage.html`.
- **Purpose:** The cache, stacks and calibration masters can use separate folders.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Storage > Folders. Cache ./cache set by config; stacks and calibration masters use separate folders under /mnt/barium/astrobin/_PsfGuard. No edits.
- **Composition:** CSS crop (232, 606, 1000, 395); CDP clip (208.80, 545.40, 900.00, 355.50), scale 1.

### assets/settings-backups.png

#### 2026-10-18T01:23:47.982Z — capture

- **File:** 1878 × 1416 px; SHA-256 `3b3b9137010d8dea35228270ddabdd29f56ec01d5cf14f652e229dd215cb8654`.
- **Used by:** `docs/backups.html`.
- **Purpose:** Back up settings and catalogs now, or enable a schedule. Secrets are excluded here.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Backups. Settings and catalogs selected; Include secrets off; browser download default. Schedule off, day 1 PM shown disabled. Crop manual card and upper schedule. Existing archive below not included. No backup started.
- **Composition:** CSS crop (210, 160, 1044, 787); CDP clip (189.00, 144.00, 939.60, 708.30), scale 1.

### assets/settings-performance.png

#### 2026-10-18T01:24:00.013Z — capture

- **File:** 1878 × 564 px; SHA-256 `58316cb929f3398216423fea8f05ecae3c3b564ee0298afa9bc36242740aad9c`.
- **Used by:** `docs/storage.html`.
- **Purpose:** Allocate more processor time to interactive work than to background jobs.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Performance. Existing 20-core server setting Interactive 75% (15), Background 25% (5); Use the default shown. No changes needed.
- **Composition:** CSS crop (210, 160, 1044, 314); CDP clip (189.00, 144.00, 939.60, 282.60), scale 1.

### assets/settings-review-scoring.png

#### 2026-10-18T01:24:25.597Z — capture

- **File:** 1878 × 1602 px; SHA-256 `cf17a16f39baf6cc5d3aab48acc37dbb663814e9cc821885ec4afd50c7af451a`.
- **Used by:** `docs/screening.html`.
- **Purpose:** Adjust Sequence scoring defaults and optional HFR and star-count limits.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Review > Sequence scoring. Penalties 100%, Max HFR and Min stars off. Satellite penalty temporarily entered as 100 without Save defaults; original 0 restored after capture. Save/reset buttons just below crop.
- **Composition:** CSS crop (210, 122, 1044, 891); CDP clip (189.00, 109.80, 939.60, 801.90), scale 1.

### assets/settings-users.png

#### 2026-10-18T01:24:39.750Z — capture

- **File:** 1666 × 740 px; SHA-256 `0d5d5e06b6704ae3ed4058592e41c05c4a352f92c480f7ea212ea0f8eaae0b97`.
- **Used by:** `docs/authentication.html`.
- **Purpose:** Editors can change the catalog; read-only users can review images and cached results.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Users > Browser users. atrus current Editor, claude Editor, viewer Read only. Token list omitted from crop. No account changes.
- **Composition:** CSS crop (210, 160, 926, 412); CDP clip (189.00, 144.00, 833.40, 370.80), scale 1.

### assets/settings-api-tokens.png

#### 2026-10-18T01:24:50.214Z — capture

- **File:** 1584 × 660 px; SHA-256 `3c21a1124b45715b24b40ec4d461a8a8ac01c056080a3746de7a62a14f3d6025`.
- **Used by:** `docs/authentication.html`, `docs/mcp.html`.
- **Purpose:** Give a token a label and choose its access before creating it.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Users > New token form; label claude on laptop, user and expiry blank, Read only unchecked. Crop excludes existing token list. Create token not pressed; Cancel next.
- **Composition:** CSS crop (232, 631, 881, 367); CDP clip (208.80, 567.90, 792.90, 330.30), scale 1.

### assets/settings-connect-agent.png

#### 2026-10-18T01:25:01.464Z — capture

- **File:** 1584 × 400 px; SHA-256 `e7cde723621ef61bb4545d4948da7d728999b008c3cf10f7ab590781bcacc79a`.
- **Used by:** `docs/mcp.html`.
- **Purpose:** Choose whether an agent may grade images and start jobs before creating its token.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Users > Connect an agent, before token creation. Let it grade and start jobs unchecked. This shows access choice, not generated snippets; no credential created.
- **Composition:** CSS crop (232, 600, 881, 223); CDP clip (208.80, 540.00, 792.90, 200.70), scale 1.

### assets/settings-rigs.png

#### 2026-10-18T01:25:10.235Z — capture

- **File:** 1878 × 1568 px; SHA-256 `56cdd7ff791733fcd65dfcb1e392beaade749ec3b023957878be0476b6d2f743`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** Review each rig's field of view, pixel scale and calibration settings.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs. Five rigs and measured fields/pixel scales with Calibration links, Library and Setup. All use global calibration values.
- **Composition:** CSS crop (210, 160, 1044, 872); CDP clip (189.00, 144.00, 939.60, 784.80), scale 1.

### assets/rig-setup-optics.png

#### 2026-10-18T01:25:46.844Z — capture

- **File:** 1800 × 1136 px; SHA-256 `6c67ec1f4ab66db96bbc61be1443034586c39e7cc051530f6df9eedd2a90285a`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** The rig's sensor and optics determine its field of view and pixel scale.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > Setup askar107phq > Optics. 6248x4176, 3.76 um, 749 mm, aperture 108.55072463768116 mm from frame header; hand-turned angle 0, field 1.80x1.20 degrees at 1.04 arcsec/pixel f/6.9. No edits.
- **Composition:** CSS crop (232, 263, 1000, 632); CDP clip (208.80, 236.70, 900.00, 568.80), scale 1.

### assets/rig-limits.png

#### 2026-10-18T01:25:58.081Z — capture

- **File:** 1396 × 1098 px; SHA-256 `f5d700327d32bdc54fe6e9d19a6c6ba2f681f3abb97ad03c9551152b3e588bec`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** Planning limits and Target Scheduler limits have separate controls.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > askar107phq > Limits and delivery. Planning altitude 20–90, meridian waits 0; all Target Scheduler limits inherited.
- **Composition:** CSS crop (439, 337, 776, 611); CDP clip (395.10, 303.30, 698.40, 549.90), scale 1.

### assets/rig-ts-projects.png

#### 2026-10-18T01:26:04.320Z — capture

- **File:** 1396 × 684 px; SHA-256 `f9bc1529c69b8bd96e560be1a44ad96515ea96f24ec67ea312dee6b08edca02d`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** Check existing projects and choose where to send plans. No remote peer is configured here.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > askar107phq > Limits and delivery. All 26 projects already have these limits, unset values preserve per-project settings. Send plans to This server only; no peers registered. No Apply.
- **Composition:** CSS crop (439, 554, 776, 381); CDP clip (395.10, 498.60, 698.40, 342.90), scale 1.

### assets/rig-setup-site.png

#### 2026-10-18T01:26:24.114Z — capture

- **File:** 1768 × 1176 px; SHA-256 `6cf56238998d7f3fc034f80995f12a97db861f671f95da6b09dc4e1448d83d71`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** Set the rig's planning site and horizon. Coordinates are blank in this example.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > askar107phq > Site. Planning site folsom-patio-se, flat horizon. Latitude and longitude cleared in unsaved form for privacy. No Save; Reload rig profile discards temporary blanks.
- **Composition:** CSS crop (232, 328, 983, 654); CDP clip (208.80, 295.20, 884.70, 588.60), scale 1.

### assets/settings-sites.png

#### 2026-10-18T01:26:42.120Z — capture

- **File:** 1800 × 912 px; SHA-256 `98defe1ee3c072e96f447171d53f2efe2e5fdd26cb0afa352f5a8f446023a4d0`.
- **Used by:** `docs/rigs.html`.
- **Purpose:** A site can use a pasted horizon. This example has no coordinates and was not saved.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > Sites > Edit sfro. Coordinates blank for privacy; example horizon text 0 12 / 90 20 / 180 15 / 270 18 entered but neither Use pasted horizon nor Save site pressed. Close editor discards.
- **Composition:** CSS crop (232, 505, 1000, 507); CDP clip (208.80, 454.50, 900.00, 456.30), scale 1.

### assets/rig-collaboration.png

#### 2026-10-18T01:26:53.793Z — capture

- **File:** 1800 × 1028 px; SHA-256 `0bc5a272af0e2a66ea4fef287d50e247c2e2f86f3e242b8a773c0cc89a03734e`.
- **Used by:** `docs/collaboration.html`.
- **Purpose:** The connected rig can check for tonight's collaboration work.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > starfront-redcat61 > Collaboration > Tonight. Connected collab.starfront.space. No work requested; Night override folded; Check in and Pull not pressed.
- **Composition:** CSS crop (232, 223, 1000, 572); CDP clip (208.80, 200.70, 900.00, 514.80), scale 1.

### assets/collaboration-automation.png

#### 2026-10-18T01:27:09.129Z — capture

- **File:** 1396 × 926 px; SHA-256 `f6a18f32f800c1e3b8584489d98f76690b5da4b96bd9c862887e01d7aa0b57aa`.
- **Used by:** `docs/collaboration.html`.
- **Purpose:** Choose which collaboration steps may run automatically. All are off here.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > starfront-redcat61 > Collaboration > Automation. Rig resolved, M31 NINA TEST COLLAB listed, all automation off, Last success Not yet / Next refresh Off. No Save or Refresh.
- **Composition:** CSS crop (439, 420, 776, 515); CDP clip (395.10, 378.00, 698.40, 463.50), scale 1.

### assets/collaboration-contribution-files.png

#### 2026-10-18T01:27:36.849Z — capture

- **File:** 1396 × 430 px; SHA-256 `c04212c2b729dd90d09483d6fdb9c3ba65107e2862d50565016da19380cea7e1`.
- **Used by:** `docs/collaboration.html`.
- **Purpose:** Choose which contribution files to send. Upload is disabled when no accepted files are pending.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Rigs > starfront-redcat61 > Collaboration > Reports. Existing M31 NINA TEST COLLAB visit 2026-10-07, panel 0, night 2026-10-07 has 0 accepted images. Contribution files controls shown; no pending transfer and Upload disabled. Actual empty state.
- **Composition:** CSS crop (439, 573, 776, 239); CDP clip (395.10, 515.70, 698.40, 215.10), scale 1.

### assets/settings-exposure-templates.png

#### 2026-10-18T01:27:48.711Z — capture

- **File:** 1878 × 1580 px; SHA-256 `eeb82b4ede1bc9ac1780423ec60603e5bf97d1b34e3d2fab2f8bd1c96dca219c`.
- **Used by:** `docs/activation.html`.
- **Purpose:** Shared exposure templates include optional Moon-avoidance rules.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Exposure templates. 11 shared templates; B_120 Moon controls expanded, avoidance off; 60 degree separation, 7 day half-width, 0 relaxation, -15/5 altitude. No values edited.
- **Composition:** CSS crop (210, 160, 1044, 878); CDP clip (189.00, 144.00, 939.60, 790.20), scale 1.

### assets/settings-autoimport-scan-rules.png

#### 2026-10-18T01:28:18.494Z — capture

- **File:** 1724 × 1620 px; SHA-256 `5d5aeaa5e576d3873bc32f96d488c25c7a65b7ac6ea84ebab5ca3b8b72275026`.
- **Used by:** `docs/importing.html`.
- **Purpose:** Set scan exclusions, target matching and review rules before enabling automatic import.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Databases > Edit starfront-redcat61. Unsaved example: exclude **/Hocus Focus/** and **/PierCam/**; include blank; target name and position matching checked; minimum 10 seconds; automatic on-open plus hourly, lights and calibration, Ask first. Cancel next; no scheduler enabled.
- **Composition:** CSS crop (253, 145, 958, 900); CDP clip (227.70, 130.50, 862.20, 810.00), scale 1.

### assets/import-from-images.png

#### 2026-10-18T01:28:32.970Z — capture

- **File:** 1878 × 900 px; SHA-256 `619275cff127abdab5b47ebd1b059c686c0c228927f6402dd76c65eae3702108`.
- **Used by:** `docs/importing.html`.
- **Purpose:** Name the catalog, add image folders and choose whether to queue quality analysis.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Databases > New Database from Images. Name 2026 Archive; redcat61 _Source folder added only to form. Background quality unchecked. Create & Import not pressed; Cancel next.
- **Composition:** CSS crop (210, 557, 1044, 500); CDP clip (189.00, 501.30, 939.60, 450.00), scale 1.

### assets/settings-calibration-rig.png

#### 2026-10-18T01:29:22.931Z — capture

- **File:** 1800 × 1302 px; SHA-256 `f94e235e043efb1c82c1e6c64e212c925db8cf9a4047178069e14eba858947e5`.
- **Used by:** `docs/calibration-masters.html`.
- **Purpose:** Start from a preset, then override only the calibration limits this rig needs.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Settings > Calibration > Rigs > redcat61/ASI2600MM > Start from Sky flats. Unsaved preset: 72-hour flat session is own value, surrounding matching fields inherit defaults. Crop preset and upper matching rows; Light checks and Save rig below. Done then Close without saving discards preset.
- **Composition:** CSS crop (232, 217, 1000, 724); CDP clip (208.80, 195.30, 900.00, 651.60), scale 1.

### assets/header-jobs.png

#### 2026-10-18T01:29:39.116Z — capture

- **File:** 770 × 946 px; SHA-256 `61da32b9895c698b0f5b44e1666cedc00eed33030421e6bef97884ebaf542986`.
- **Used by:** `docs/grader.html`, `docs/stacking.html`, `docs/storage.html`.
- **Purpose:** The jobs list shows the running automatic stack build and the jobs queued behind it.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Iris Images, jobs popover. Existing Automatic Heart and Soul panel1 R10s stacking around 43%, queued SII and panel2 B/G/HA; 1 running,19queued,5waiting. No Started by you jobs available. No jobs started/stopped/reordered.
- **Composition:** CSS crop (1135, 12, 428, 526); CDP clip (1021.50, 10.80, 385.20, 473.40), scale 1.

### assets/header-jobs-automatic.png

#### 2026-10-18T01:29:48.432Z — capture

- **File:** 720 × 736 px; SHA-256 `e3d735fe0a0cc3f2e24f0b4ac5cd258ecaa5adb22b275a5190b4ef64fdd3b35e`.
- **Used by:** `docs/storage.html`.
- **Purpose:** Waiting jobs identify the stack build that must finish first.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Existing Automatic jobs, popover scrolled to bottom. ultra cat Refreshing stacks and Sh2 119 HA/OIII plus IC447 R Re-applying processing wait for automatic Heart and Soul Panel1 R10s build. No flat measurement active; caption must describe actual waiting processing.
- **Composition:** CSS crop (1148, 114, 400, 409); CDP clip (1033.20, 102.60, 360.00, 368.10), scale 1.

### assets/header-jobs-chip.png

#### 2026-10-18T01:29:48.797Z — capture

- **File:** 342 × 90 px; SHA-256 `5dba3871f4466c909d370d8136eb56fe0bd44e7eb9df46b760d3c909c281beee`.
- **Used by:** `docs/storage.html`.
- **Purpose:** The jobs chip shows progress and the counts of running, queued and waiting jobs.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Closed jobs chip during existing automatic stack build; about 45%,1 running,19 queued,5 waiting. No hover tooltip.
- **Composition:** CSS crop (1372, 13, 190, 50); CDP clip (1234.80, 11.70, 171.00, 45.00), scale 1.

### assets/header-picker.png

#### 2026-10-18T01:30:04.705Z — capture

- **File:** 1350 × 1116 px; SHA-256 `391d9022945ce3eb05848cdc09eb5e30a28ee6473d10bd59f11d0cbad90d0b44`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Search for a project, then choose all its images or a single target.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-93617230&project=1&current=776
- **State and reshoot:** Images > project picker; search Heart. Heart of the Soul and Heart Mosaic expand automatically with All images and target rows. Current scope remains Iris.
- **Composition:** CSS crop (165, 0, 750, 620); CDP clip (148.50, 0.00, 675.00, 558.00), scale 1.

### assets/sequence-session.jpg

#### 2026-10-18T01:30:24.522Z — capture

- **File:** 3138 × 1652 px; SHA-256 `707112f1981979c6056d9dd1e70c777d1a58c4656130849c9708cf06be6938ad`.
- **Used by:** `index.html`, `docs/astrometry-quality.html`, `docs/grader.html`, `docs/screening.html`.
- **Purpose:** Compare one capture session. These stored grades are Rejected; the scores still show the differences between frames.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10952&filterName=HA
- **State and reshoot:** Golf of Mexico ultra cat db-e075b4ec project12 target12, HA Jul9 2026 10:08 PM session57. Score cutoff50, By hand,0selected,150px,night/all/calibration chips. Three Soft Stars25 then Possible Obstruction62/60. All stored grades Rejected.
- **Composition:** CSS crop (0, 0, 1744, 918); CDP clip (0.00, 0.00, 1569.60, 826.20), scale 1.

### assets/sequence-soft-stars.png

#### 2026-10-18T01:30:24.591Z — capture

- **File:** 1652 × 454 px; SHA-256 `b565860f37fedf2212618d0c68192a62ac9053ea17d504b9489baae07ad3d4ae`.
- **Used by:** `docs/screening.html`.
- **Purpose:** The first three frames have fewer stars and much higher HFR than the next two.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10952&filterName=HA
- **State and reshoot:** Same HA Jul9 session, first five cards: HFR6.62/6.28/5.99 Soft Stars25, then HFR1.49/1.47 Possible Obstruction62/60. All already Rejected.
- **Composition:** CSS crop (45, 665, 918, 253); CDP clip (40.50, 598.50, 826.20, 227.70), scale 1.

### assets/image-detail.jpg

#### 2026-10-18T01:30:52.887Z — capture

- **File:** 3138 × 2054 px; SHA-256 `218ab50d9b1b7d83c94a9846fdcf60aa741652cd35fe13a8c9d817223c807530`.
- **Used by:** `docs/grader.html`, `docs/screening.html`.
- **Purpose:** Open a frame to inspect its pixels, quality findings and solved sky context.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/detail/10955?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&returnTo=sequence
- **State and reshoot:** Golf of Mexico HA frame10955, Jul9 23:11:10, 300s, HFR1.49,5340stars. Rejected. Detail score82% (Sequence card62), reason star count dropped63% stable background; no Show affected regions available. Image Information folded, Quality/Sky open, Calibration no findings folded; Hinted solve55 objects. Fit65%.
- **Composition:** CSS crop (0, 0, 1744, 1142); CDP clip (0.00, 0.00, 1569.60, 1027.80), scale 1.

### assets/annotated-hfr-labels.png

#### 2026-10-18T01:31:28.992Z — capture

- **File:** 3138 × 2054 px; SHA-256 `f262f33b6e5a21e7b7f93c429940599794a0455ba20e1fcc8637649414c3ea2a`.
- **Used by:** `docs/grader.html`.
- **Purpose:** The star overlay labels measured HFR values. These measurements can differ from imported capture metadata.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/detail/10955?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&returnTo=sequence
- **State and reshoot:** Golf HA frame10955. S Stars on; annotation847 stars AvgHFR2.68 AvgFWHM5.29 versus imported HFR1.49/5340 stars. Fit65%. Image Information open, others folded. This frame is stored Rejected with possible obstruction, not a clean accepted example. Wait until loading overlay clears.
- **Composition:** CSS crop (0, 0, 1744, 1142); CDP clip (0.00, 0.00, 1569.60, 1027.80), scale 1.

### assets/grid-view-panel.png

#### 2026-10-18T01:31:49.618Z — capture

- **File:** 520 × 652 px; SHA-256 `a5166d31c789617448eb9d6aea21a0989c196589bed4c54e67fec1d5a3a6a7f1`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Choose grouping, order, night marks and score chips in View.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest
- **State and reshoot:** Golf of Mexico Images > View. Group Filter, Newest first, Nights and hours, each rig noon, all score/calibration chips, separate exposure groups. View uses highlighted state; this build does not append newest first text.
- **Composition:** CSS crop (1128, 72, 289, 363); CDP clip (1015.20, 64.80, 260.10, 326.70), scale 1.

### assets/grid-time-marks.jpg

#### 2026-10-18T01:34:32.103Z — capture

- **File:** 2322 × 1016 px; SHA-256 `391abb9da34a9d4cfba6d47c7858db7825bc9099a0cc1eea3abd5960f57ddefa`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Night breaks and hour marks place frames in capture order.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&size=150
- **State and reshoot:** Golf of Mexico; Filter grouping, Oldest first, 150 px, Nights and hours. Crop shows July 9 night break and 23:00/00:00 hour marks around frame 10955; stored grades unchanged.
- **Composition:** CSS crop (410, 420, 1290, 565); CDP clip (369.00, 378.00, 1161.00, 508.50), scale 1.

### assets/grid-newest-first.jpg

#### 2026-10-18T01:35:02.649Z — capture

- **File:** 2502 × 990 px; SHA-256 `e64f6a46725bdfb135935d3a7cf0d1ebeba60cb8f0acf3408602ff7398f204bd`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Newest first puts the latest captures at the start of each group.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&size=150&order=newest
- **State and reshoot:** Golf of Mexico, Filter grouping, B 60 s first group, 150 px, Newest first selected in open View. First frames descend 20:38 to 20:24; 603 B frames, 300 accepted and 303 rejected.
- **Composition:** CSS crop (25, 73, 1390, 550); CDP clip (22.50, 65.70, 1251.00, 495.00), scale 1.

### assets/grid-filter-list.png

#### 2026-10-18T01:35:07.551Z — capture

- **File:** 404 × 554 px; SHA-256 `56821631934153dcc0fef3b739a0cefd6cda72e74c4673f7b155d83dc83f27d0`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Choose one or more filters, or keep All selected.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&size=150&order=newest
- **State and reshoot:** Golf of Mexico Images; Filter dropdown open, All selected; B, G, HA, L, OIII, R and SII choices.
- **Composition:** CSS crop (135, 74, 225, 308); CDP clip (121.50, 66.60, 202.50, 277.20), scale 1.

### assets/grid-phone-filters.png

#### 2026-10-18T01:35:25.271Z — capture

- **File:** 337 × 730 px; SHA-256 `242ff40c7954b9160b69164cce198c96cac4e0bf617765d4d8595729959cdec8`.
- **Used by:** `docs/grader.html`.
- **Purpose:** At phone width, expand Filters to reach the grid controls.
- **Build/environment:** shared live-server environment; viewport 375 × 812 CSS px; DPR 0.90.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&size=150&order=newest
- **State and reshoot:** 375 CSS px phone view (viewport override 338x731 DIP with 90% zoom; DPR 0.9). Golf of Mexico, Filters expanded, 150 px, newest first. All filters unchanged.
- **Composition:** CSS crop (0, 0, 375, 812); CDP clip (0.00, 0.00, 337.50, 730.80), scale 1.

### assets/library-phone.png

#### 2026-10-18T01:35:41.762Z — capture

- **File:** 337 × 679 px; SHA-256 `7b3c980b899eeeb16af1c585af60f57bdec11d16562cdbf8ad6c13a818e83447`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Compact project rows keep counts, calibration warnings and actions together at phone width.
- **Build/environment:** shared live-server environment; viewport 375 × 812 CSS px; DPR 0.90.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest
- **State and reshoot:** Phone 375 CSS px, Compact Library, all databases, newest first, scrolled to Last 7 days. California, NGC 1931 with Poor calibration and 3 new frames, Medusa with 11 new.
- **Composition:** CSS crop (0, 0, 375, 755); CDP clip (0.00, 0.00, 337.50, 679.50), scale 1.

### assets/library-compact.jpg

#### 2026-10-18T01:35:48.475Z — capture

- **File:** 3138 × 1260 px; SHA-256 `03e4159c97b5fbd281b94095c69cbd260540cf6550ffe5680630db3fb2b71093`.
- **Used by:** `index.html`, `docs/grader.html`, `docs/index.html`.
- **Purpose:** The compact Library lists projects across all databases, with counts and review status.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest
- **State and reshoot:** All databases Library, Compact, newest first. Catalog 38,691 images, 25,562 accepted, 3,645 to review. Last 7 days rows through LDN798; counts are capture time observations.
- **Composition:** CSS crop (0, 0, 1744, 701); CDP clip (0.00, 0.00, 1569.60, 630.90), scale 1.

### assets/library-calibration-pills.png

#### 2026-10-18T01:35:48.525Z — capture

- **File:** 2996 × 270 px; SHA-256 `4d6deb466dccc46dba6b677ad7db252394f4f0e38800e5d90a7aa1f04e4b0da2`.
- **Used by:** `docs/calibration-grading.html`, `docs/grader.html`.
- **Purpose:** Poor and Check pills identify projects whose calibration needs attention.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest
- **State and reshoot:** Compact Library rows: Elephant Trunk Check, Sh2 119 Poor, LDN798 Check. All databases.
- **Composition:** CSS crop (40, 549, 1665, 150); CDP clip (36.00, 494.10, 1498.50, 135.00), scale 1.

### assets/library-card.png

#### 2026-10-18T01:35:56.545Z — capture

- **File:** 2988 × 1136 px; SHA-256 `cc91d500a2b3ac178fb245e3fdb43cd44f020a59ffca6338bb360c15207502e1`.
- **Used by:** `docs/exporting.html`, `docs/grader.html`.
- **Purpose:** Expand a project to see its filters, progress and target actions. This is Golf of Mexico.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&q=Golf+of+Mexico
- **State and reshoot:** Library Golf of Mexico expanded card, search Golf of Mexico. 2785 images, 1238 accepted, 1547 rejected, 0 pending; 14 new, 1238/1593 desired. Poor calibration pill; project and target actions.
- **Composition:** CSS crop (42, 351, 1660, 632); CDP clip (37.80, 315.90, 1494.00, 568.80), scale 1.

### assets/export-dialog.png

#### 2026-10-18T01:36:05.172Z — capture

- **File:** 896 × 1242 px; SHA-256 `bc85cd615628f1d5475b97a57eb0d2b3001a41895160ba34ff69f7de1d8d981c`.
- **Used by:** `docs/exporting.html`.
- **Purpose:** Choose the frame selection, folder layout and output format before exporting.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&q=Golf+of+Mexico
- **State and reshoot:** Golf of Mexico project Export. Include ungraded on; Grouped by target; Zip of frames. No export started.
- **Composition:** CSS crop (623, 225, 498, 691); CDP clip (560.70, 202.50, 448.20, 621.90), scale 1.

### assets/astrobin-dialog.png

#### 2026-10-18T01:36:17.126Z — capture

- **File:** 1530 × 1412 px; SHA-256 `52450f562497dc5f4802c63fca7abb1418b42242ef1ff198d0b2e7fc85d72f63`.
- **Used by:** `docs/exporting.html`.
- **Purpose:** AstroBin export summarizes the accepted exposure time and warns when filter IDs are missing.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&q=Golf+of+Mexico
- **State and reshoot:** Golf of Mexico AstroBin Essentials with Count ungraded on: 1238 frames, 19 nights, 23 hours. Filter IDs missing, so mapping warning visible; table continues below viewport. No mapping saved or CSV copied/downloaded.
- **Composition:** CSS crop (447, 178, 850, 785); CDP clip (402.30, 160.20, 765.00, 706.50), scale 1.

### assets/wbpp-run-dialog.png

#### 2026-10-18T01:36:28.781Z — capture

- **File:** 1352 × 1414 px; SHA-256 `d851f85f108d937bee3605b7a6f0e0e0b0f830fe35df66668b3eca41dc9c1a36`.
- **Used by:** `docs/wbpp.html`.
- **Purpose:** Review WBPP's quality, integration and rejection choices before starting the run.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&q=Golf+of+Mexico
- **State and reshoot:** Golf of Mexico WBPP dialog upper options. WBPP 3.1.0 configured; Include ungraded on; Maximum quality; Fast Integration Off; Drizzle Off; default Autocrop and rejection. No run started. More parameters and run folder are below the scroll.
- **Composition:** CSS crop (496, 178, 752, 786); CDP clip (446.40, 160.20, 676.80, 707.40), scale 1.

### assets/library-plans.png

#### 2026-10-18T01:36:38.500Z — capture

- **File:** 2996 × 962 px; SHA-256 `39d5b6bbc875c2c9351934e99ea7c49cb4c2ee239e9ab8b205d62e1fc7cbdf3e`.
- **Used by:** `docs/planning.html`.
- **Purpose:** Plans without captured images appear together, with their framing and activation status.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest
- **State and reshoot:** Library Plans with nothing captured yet, all databases. Includes SNRG150 Activated on 2 rigs, Flaming Star Framed, Cocoon Darks/Elephants Mosaic Planned and M31 NINA TEST COLLAB Activated on 1 rig.
- **Composition:** CSS crop (40, 587, 1665, 535); CDP clip (36.00, 528.30, 1498.50, 481.50), scale 1.

### assets/plan-needs-activating.png

#### 2026-10-18T01:36:52.488Z — capture

- **File:** 2970 × 252 px; SHA-256 `494b51ffbc2da8a9a25a7aef65366021dd0918dd6ff4b176ad3a915ad469b6fb`.
- **Used by:** `docs/planning.html`.
- **Purpose:** This saved plan needs activation; the preview warns that four extra plans would turn off.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&plan=48bc9107-ccc0-4440-bb3b-fb2f5ccd29a0
- **State and reshoot:** 2026 - SNRG150 saved plan, two rigs already set up. Needs activating banner warns turns off 4 plans in ultra cat. Existing state, no activation or saved changes.
- **Composition:** CSS crop (48, 88, 1650, 140); CDP clip (43.20, 79.20, 1485.00, 126.00), scale 1.

### assets/activation-turns-off.png

#### 2026-10-18T01:37:02.237Z — capture

- **File:** 1562 × 832 px; SHA-256 `3138379fa147c88a77bd2572c799151beaeff9628e9d3a65aecf7b8d2ec0d9aa`.
- **Used by:** `docs/activation.html`.
- **Purpose:** The preview lists the four Target Scheduler plans that activation would turn off.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&plan=48bc9107-ccc0-4440-bb3b-fb2f5ccd29a0
- **State and reshoot:** SNRG150 activation preview; ultra cat would keep HA 120 and OIII 360 at 300s and turn off R/L/G/B 60s plans 45–48, each 0/400. No Activate or Take values pressed.
- **Composition:** CSS crop (438, 403, 868, 463); CDP clip (394.20, 362.70, 781.20, 416.70), scale 1.

### assets/activation-preview.png

#### 2026-10-18T01:37:02.309Z — capture

- **File:** 1642 × 1414 px; SHA-256 `3c5d2f7f484f065609a5574bd4558893be9b2481f74fccb1639a6312b0f74ecf`.
- **Used by:** `index.html`, `docs/activation.html`.
- **Purpose:** Review each rig's changes before activating the saved plan.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&plan=48bc9107-ccc0-4440-bb3b-fb2f5ccd29a0
- **State and reshoot:** SNRG150 activation preview ready, framing revision2, plan revision3, 1 panel. Ultra cat turns off4 extra plans; redcat61 unchanged. Preview only; Activate below scroll, not pressed.
- **Composition:** CSS crop (415, 178, 913, 786); CDP clip (373.50, 160.20, 821.70, 707.40), scale 1.

### assets/plan-objectives.png

#### 2026-10-18T01:37:08.053Z — capture

- **File:** 2966 × 1106 px; SHA-256 `3619f8c94b754b2f235baa6a292bef463893ff0ba1354cfb186fc0ccdc80e1be`.
- **Used by:** `docs/activation.html`.
- **Purpose:** Set the exposure goal and purpose for each bandpass.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&plan=48bc9107-ccc0-4440-bb3b-fb2f5ccd29a0&planTab=exposures
- **State and reshoot:** SNRG150 Exposures objectives: Blue8h, Green8h, Luminance40h, Red8h, H-alpha10h, OIII30h, all Faint detail. No edits.
- **Composition:** CSS crop (48, 244, 1648, 615); CDP clip (43.20, 219.60, 1483.20, 553.50), scale 1.

### assets/plan-rigs.png

#### 2026-10-18T01:37:27.769Z — capture

- **File:** 2970 × 1144 px; SHA-256 `0e9ebf3409f5d435bce6d49097333141f128b9edcc501eefaa66fdbfc9239c32`.
- **Used by:** `docs/activation.html`.
- **Purpose:** Each rig shows whether it matches the saved plan, with scheduling limits below.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&grouping=filter&order=newest&plan=48bc9107-ccc0-4440-bb3b-fb2f5ccd29a0&planTab=rigs
- **State and reshoot:** SNRG150 Rigs: ultra cat behind, redcat61 activated; scheduler settings folded, Add rig and inherited scheduling limits shown. No edits.
- **Composition:** CSS crop (48, 184, 1650, 636); CDP clip (43.20, 165.60, 1485.00, 572.40), scale 1.

### assets/plan-workspace.jpg

#### 2026-10-18T01:37:42.946Z — capture

- **File:** 3138 × 2054 px; SHA-256 `8afd7abf8cc7f802c7d2cc7f61bc02f14d241db3ede3ce9cbbc1c0112c83ffee`.
- **Used by:** `index.html`, `docs/planning.html`.
- **Purpose:** Frame Heart Mosaic over the survey image. Its four captured panels remain locked.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **State and reshoot:** Heart Mosaic plan, Framing, four captured locked panels, Not activated yet. DSS offline, 5.17 degrees across, equatorial grid/constellations on, deep-sky marks off. No plan edits.
- **Composition:** CSS crop (0, 0, 1744, 1142); CDP clip (0.00, 0.00, 1569.60, 1027.80), scale 1.

### assets/framing-stage.jpg

#### 2026-10-18T01:37:43.026Z — capture

- **File:** 2966 × 1548 px; SHA-256 `7d2f40607b1511a5de12f8bff91207ea8ae018a7e6df7c3ec5d4d05ef88cf789`.
- **Used by:** `docs/framing.html`.
- **Purpose:** Compare the mosaic footprint with the survey image and the rig's field of view.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **State and reshoot:** Heart Mosaic framing sky and target/rig controls, four locked captured panels. Deep-sky marks off; other state as plan-workspace.
- **Composition:** CSS crop (48, 272, 1648, 861); CDP clip (43.20, 244.80, 1483.20, 774.90), scale 1.

### assets/framing-mosaic-panels.png

#### 2026-10-18T01:37:53.893Z — capture

- **File:** 666 × 1336 px; SHA-256 `748b479df1cc387a6d45c2bc47e52ab75d9cb443449de2f90158926ec3d22e79`.
- **Used by:** `docs/framing.html`.
- **Purpose:** Select a panel and check its overlap with neighboring panels before changing the layout.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **State and reshoot:** Heart Mosaic, Mosaic panels with r1c2 selected, all4 locked. Minimum overlap20%, measured neighbor overlaps18.1–19.4 belowminimum. Add panel compass, 4 panel list and warnings; no edits.
- **Composition:** CSS crop (1320, 274, 371, 743); CDP clip (1188.00, 246.60, 333.90, 668.70), scale 1.

### assets/framing-locked-panel.png

#### 2026-10-18T01:37:53.925Z — capture

- **File:** 628 × 360 px; SHA-256 `74e622e25d0ea693415a93e7e7b66da100d7123f68a20a91772121eff03cc35e`.
- **Used by:** `docs/framing.html`.
- **Purpose:** A captured panel stays locked until you unlock it; Remove is disabled while it is locked.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **State and reshoot:** Heart Mosaic selected r1c2 locked,336frames, drawn as shot1.79x1.20 degrees at0.6degrees; Unlock available, Remove disabled. No unlock.
- **Composition:** CSS crop (1331, 646, 349, 201); CDP clip (1197.90, 581.40, 314.10, 180.90), scale 1.

### assets/calibration-frame-keep-out.png

#### 2026-10-18T01:38:07.141Z — capture

- **File:** 566 × 1144 px; SHA-256 `68771ebdb4c619b395352a490e2fbaff17081e883663076461e4b13ee4019528`.
- **Used by:** `docs/calibration-grading.html`.
- **Purpose:** This flat's illumination differs from its session by 13.9%, above the 5% limit, so it is left out of masters.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=c86f7ba628d954df&calKind=flat&calGrade=poor&calFrame=b28da39d-e31d-43f9-a226-944aa648e997
- **State and reshoot:** Teddy Bear poor OIII flat b28da39d-e31d-43f9-a226-944aa648e997; uneven light13.9% vs5%limit, automatically left out of masters. Keep out, Use anyway and Forget shown but untouched.
- **Composition:** CSS crop (1404, 492, 315, 636); CDP clip (1263.60, 442.80, 283.50, 572.40), scale 1.

### assets/calibration-scope-chip.png

#### 2026-10-18T01:38:07.184Z — capture

- **File:** 2690 × 318 px; SHA-256 `65080759cb0feb58497f15ae5b6c7172b78b08427fed962b1acebafdacc7f968`.
- **Used by:** `docs/calibration.html`.
- **Purpose:** Calibration is scoped to Teddy Bear Nebula QMark. Clear the scope to browse the rig's full library.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=c86f7ba628d954df&calKind=flat&calGrade=poor&calFrame=b28da39d-e31d-43f9-a226-944aa648e997
- **State and reshoot:** Calibration scoped to Teddy Bear Nebula QMark on starfront-redcat61. 835lights,58sessions,1040masters. Scope chip, clear scope link, TypeFlat and GradePoor.
- **Composition:** CSS crop (24, 88, 1495, 177); CDP clip (21.60, 79.20, 1345.50, 159.30), scale 1.

### assets/calibration-compare-session.jpg

#### 2026-10-18T01:38:14.849Z — capture

- **File:** 2470 × 1144 px; SHA-256 `7b5f85f0f6c524ce4770cc75a3e75093b214bb6e9127e6d112493d6c2b3c70d0`.
- **Used by:** `docs/calibration.html`.
- **Purpose:** Compare a flat with its session to inspect broad changes in illumination. This flat differs by 13.9%.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=c86f7ba628d954df&calKind=flat&calGrade=poor&calFrame=b28da39d-e31d-43f9-a226-944aa648e997&calView=session
- **State and reshoot:** Teddy Bear OIII poorflat divided by its session, Compare with session on, Normal stretch100%. Measured13.9%illumination deviation shown, no saved changes.
- **Composition:** CSS crop (345, 492, 1373, 636); CDP clip (310.50, 442.80, 1235.70, 572.40), scale 1.

### assets/calibration-library.png

#### 2026-10-18T01:38:26.423Z — capture

- **File:** 3138 × 2054 px; SHA-256 `2d79e2b2ca2973e2b14e7114c4e7cf5250f65724fef8ff133c806d7ac16dee82`.
- **Used by:** `docs/calibration.html`.
- **Purpose:** Browse calibration sessions, select a frame and inspect the measurements behind its grade.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=c86f7ba628d954df&calKind=flat&calFrame=b28da39d-e31d-43f9-a226-944aa648e997
- **State and reshoot:** Calibration Frames/Sessions scoped to Teddy Bear, TypeFlat, GradeAll. 32sessions290frames, Sep13 OIII session10frames, poor third flat selected. Normal stretch, comparison off,85%fit.
- **Composition:** CSS crop (0, 0, 1744, 1142); CDP clip (0.00, 0.00, 1569.60, 1027.80), scale 1.

### assets/calibration-dust-disks.jpg

#### 2026-10-18T01:38:48.985Z — capture

- **File:** 2468 × 1170 px; SHA-256 `f5fcb4cbe71515d65c8f78cd62c2905fd799403f273f0abfb5253d2552a88e4b`.
- **Used by:** `docs/calibration-flats.html`.
- **Purpose:** Three large dust disks are marked on this flat. Their presence alone does not make the frame poor.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=ebbfc7314b5cf7b4&calKind=flat&calSpots=1&calFrame=77bdbaf5-c62c-4c44-b8d0-1af0151c79bf
- **State and reshoot:** Teddy Bear HA flat2026-10-08_07-23-46_HA_-5.00_12.00s_0000.fits. GradeOK, Spots and Large dust on, 3disks at0.26/0.40/0.38%, estimated11mm filter/window. Normal stretch85%.
- **Composition:** CSS crop (346, 491, 1372, 651); CDP clip (311.40, 441.90, 1234.80, 585.90), scale 1.

### assets/calibration-masters-tab.png

#### 2026-10-18T01:38:58.022Z — capture

- **File:** 3052 × 1470 px; SHA-256 `ee3588c516f58f2f71a1259b8974644bbf2a3ac4177c1355ee2ceaf9fecd78d8`.
- **Used by:** `docs/calibration.html`.
- **Purpose:** The Masters tab lists generated masters, their inputs and where they are used.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-49b9f973&project=2&current=1415&calProject=2&calSession=ebbfc7314b5cf7b4&calKind=flat&calSpots=1&calFrame=77bdbaf5-c62c-4c44-b8d0-1af0151c79bf&calTab=masters
- **State and reshoot:** Teddy Bear Masters tab, all types, files-on-disk filter off;1055masters in list, project banner1040. Dark600/120s and SII flats, input counts, dates and used-by provenance. No builds.
- **Composition:** CSS crop (24, 84, 1696, 817); CDP clip (21.60, 75.60, 1526.40, 735.30), scale 1.

### assets/calibration-flat-groups.jpg

#### 2026-10-18T01:39:33.264Z — capture

- **File:** 3052 × 1918 px; SHA-256 `3d16b7b85c9088ef614442772e81d47c2d9b9ddab3513515e29c2c90fdead092`.
- **Used by:** `index.html`, `docs/calibration-flats.html`.
- **Purpose:** Measured changes in dust or illumination separate these O III flat groups.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-d6eaaf55&project=1&current=8620&calBrowse=groups&calGroup=d067a2659094e08f&calFrame=766f5294-a5c8-4974-8fe0-d77a440d91bb
- **State and reshoot:** C925 OIII100.9–104.4degrees, Group2Aug10 selected; groups1–4 with newdust1.8% and vignetting2.1/2.4% boundaries. Frame2026-08-11_06-05-44_OIII_-10.00_36.28s_0000.fits OK7donuts. No join/split.
- **Composition:** CSS crop (24, 76, 1696, 1066); CDP clip (21.60, 68.40, 1526.40, 959.40), scale 1.

### assets/calibration-dust-donuts.jpg

#### 2026-10-18T01:39:40.976Z — capture

- **File:** 2474 × 1204 px; SHA-256 `238c050b718b0fede78f9083dcf24bb66ebec6e1931fba1345ce134afc1d20eb`.
- **Used by:** `docs/calibration-flats.html`.
- **Purpose:** The SCT flat has seven measured dust donuts. The overlay shows their position and estimated distance.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-d6eaaf55&project=1&current=8620&calBrowse=groups&calGroup=d067a2659094e08f&calFrame=766f5294-a5c8-4974-8fe0-d77a440d91bb&calSpots=1
- **State and reshoot:** C925Aug10 OIII firstflat2026-08-11_06-05-44_OIII_-10.00_36.28s_0000.fits, Spots+Large duston, Normal85%.7donuts, estimates10–30mm, bottom-leftvignetting4.78%. GradeOK.
- **Composition:** CSS crop (345, 459, 1375, 669); CDP clip (310.50, 413.10, 1237.50, 602.10), scale 1.

### assets/calibration-flat-compare.jpg

#### 2026-10-18T01:39:47.607Z — capture

- **File:** 1782 × 1866 px; SHA-256 `230bd202c0029fe9e1c6c7ae6777642012209eb7e360cbb463e16e1a0d7f7d1d`.
- **Used by:** `docs/calibration-flats.html`.
- **Purpose:** Compare nights across a group boundary to see new, moved or missing dust and changes in illumination.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-d6eaaf55&project=1&current=8620&calBrowse=groups&calGroup=d067a2659094e08f&calFrame=766f5294-a5c8-4974-8fe0-d77a440d91bb&calSpots=1&calEarlier=1c0d0817c025cfba0ea865842557a062&calLater=c7749f98b0cd8d918e699165e342f5f2
- **State and reshoot:** C925 OIII Group2 Aug10 divided by May19, Normal, Spots+Large dust. New donut1.78%near507,2054; gone/moved dust and vignetting2.34%bottomedge. Compare older edge only, no group changes.
- **Composition:** CSS crop (345, 77, 990, 1037); CDP clip (310.50, 69.30, 891.00, 933.30), scale 1.

### assets/calibration-scheduler-flats.png

#### 2026-10-18T01:40:24.945Z — capture

- **File:** 3052 × 1082 px; SHA-256 `d0213d8c3fe4ab0986f6292844722983735496c6992a3f9c9c2b5176f55eb2ca`.
- **Used by:** `docs/sync-plugin.html`.
- **Purpose:** Select scheduler records to invalidate, then give a reason. This confirmation was canceled.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/calibration?db=db-d6eaaf55&project=1&current=8620&calBrowse=groups&calGroup=d067a2659094e08f&calFrame=766f5294-a5c8-4974-8fe0-d77a440d91bb&calSpots=1&calTab=scheduler
- **State and reshoot:** C925 Scheduler flats Recorded,148records. Select148Sh2 140 and147Elephant Trunk, Oct16sessions; Invalidate2confirmationshown, Reasonblank so actiondisabled. Canceled aftercapture; no invalidation.
- **Composition:** CSS crop (24, 99, 1696, 602); CDP clip (21.60, 89.10, 1526.40, 541.80), scale 1.

### assets/calibration-coverage-report.png

#### 2026-10-18T01:40:51.413Z — capture

- **File:** 1240 × 1414 px; SHA-256 `a79750df69fa14a5457fa4f9a3a7070758d65a52cad3f6100d6f5ca8ede13a97`.
- **Used by:** `docs/calibration-grading.html`.
- **Purpose:** The report separates Poor calibration from findings that need review and lists the affected lights.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/?db=db-d6eaaf55&project=1&current=8620&q=Golf+of+Mexico
- **State and reshoot:** Golf of Mexico coverage report:10of1238lightsPoor,384Check, include1547rejectedunchecked. Quality findings, calibration totals and firsttable rows visible; Check lights below scroll untouched.
- **Composition:** CSS crop (527, 178, 689, 786); CDP clip (474.30, 160.20, 620.10, 707.40), scale 1.

### assets/image-calibration-panel.png

#### 2026-10-18T01:41:15.054Z — capture

- **File:** 680 × 910 px; SHA-256 `4fc99b65e6e2f5be3ed805fbe720024fe6ba9390cd6ccba93b8ca0b44865d120`.
- **Used by:** `docs/calibration-grading.html`.
- **Purpose:** This light has a dark master made from one frame, below the minimum count.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/detail/16966?db=db-e075b4ec&project=12&q=Golf+of+Mexico&calib=thin_dark&filter=OIII&current=16966&calibFocus=thin_dark
- **State and reshoot:** Golf OIII light16966 Oct7 20:02:21, accepted,300s,-6.6C. CalibrationPoor: dark master1frame; Check kept-outdarks. Poorfindingselected, globalchecks/defaults, Bias116andDarks1Aug18provenance. Restofexcludedlistbelowcrop.
- **Composition:** CSS crop (1355, 198, 378, 506); CDP clip (1219.50, 178.20, 340.20, 455.40), scale 1.

### assets/image-detail-folded.png

#### 2026-10-18T01:41:27.031Z — capture

- **File:** 684 × 512 px; SHA-256 `e228a408bc6bddd15a8c93a8127fdbf90c3834e62b3a438f1c11072a43b7676e`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Collapsed detail sections keep their key findings visible beside the image.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/detail/16966?db=db-e075b4ec&project=12&q=Golf+of+Mexico&calib=thin_dark&filter=OIII&current=16966&calibFocus=none
- **State and reshoot:** Golf OIII16966, all five panels folded: ImageInformationOct7,Quality73%,CalibrationPoor thin dark, SkyHintedsolve, SatellitesOn demand.
- **Composition:** CSS crop (1353, 78, 381, 285); CDP clip (1217.70, 70.20, 342.90, 256.50), scale 1.

### assets/stacks-toolbar.png

#### 2026-10-18T01:41:39.081Z — capture

- **File:** 2936 × 326 px; SHA-256 `093172406ffa44b476aa9be77ad9ac13fc5e72dae7bcc0cd84118e7c9a3df4ca`.
- **Used by:** `docs/wbpp.html`.
- **Purpose:** Choose the stack method, calibration and grouping before building the current set.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/stacks?db=db-e075b4ec&project=12&q=Golf+of+Mexico&calib=thin_dark&filter=OIII&current=16966
- **State and reshoot:** Golf of Mexico Stacks header, Card sizeFit, SeparateexposuregroupsON, AcceptedonlyOFF, Recommended, Auto calibration, Capturesequence, Build/Rebuildcurrentset, WBPP.31h5minintegrated. No builds.
- **Composition:** CSS crop (56, 80, 1632, 182); CDP clip (50.40, 72.00, 1468.80, 163.80), scale 1.

### assets/stacks-view.jpg

#### 2026-10-18T01:42:28.239Z — capture

- **File:** 2036 × 1804 px; SHA-256 `10412ad02cb65464c2cd76d6879016c249a8a94644b3ab7ccff5eb372ebcb39b`.
- **Used by:** `docs/stacking.html`.
- **Purpose:** Cached H-alpha and luminance stacks show exposure time and SNR history. Both previews are marked out of date here.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/stacks?db=db-e075b4ec&project=12&q=Golf+of+Mexico&calib=thin_dark&filter=OIII&current=16966&cardsize=550
- **State and reshoot:** Golf of Mexico Stacks,550pxcards, HA300s and L60s readycachedpreviews. HA100integrated8h20m, L268integrated4h28m, SNRcurves88%and66%ideal. Bothoutofdate banners retained; no rebuild.
- **Composition:** CSS crop (306, 139, 1132, 1003); CDP clip (275.40, 125.10, 1018.80, 902.70), scale 1.

### assets/stacks-mosaic.jpg

#### 2026-10-18T01:42:42.667Z — capture

- **File:** 3138 × 1584 px; SHA-256 `aee3a571aa32ac26348b4a93ab672fbbf713aff2f3b79a02cb6b39547bfb1a7b`.
- **Used by:** `index.html`, `docs/grader.html`, `docs/stacking.html`.
- **Purpose:** Compare the four SHO panel stacks with their solved, north-up placement.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&current=8620&q=Heart&mosaic=1
- **State and reshoot:** Heart Mosaic4panels, existingSHOstacks, gridleft and solveplacednorthup right.550pxcards, all4panels solved. Automaticbuildscontinuingbelowcrop; none startedbyus.
- **Composition:** CSS crop (0, 0, 1744, 880); CDP clip (0.00, 0.00, 1569.60, 792.00), scale 1.

### assets/sky-live.jpg

#### 2026-10-18T01:43:00.439Z — capture

- **File:** 3138 × 1854 px; SHA-256 `52e8a57e2c1a18dd6e81fcbcf991eda88de5ade97ffbd3132b7988546c850e42`.
- **Used by:** `index.html`, `docs/rigs.html`, `docs/sky.html`.
- **Purpose:** Live lists the rigs and their latest reports. These five rigs have not reported yet.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/sky?db=db-a01c581c&project=21&current=8620&q=Heart&mosaic=1&live=1
- **State and reshoot:** SkycoverageEquatorialFlat,all5rigs/filters,183nightsAug6 2025–Oct16 2026,1699h38691frames72targets. Liveon;all5Neverseen/No reportyet,0online. No live pointings available.
- **Composition:** CSS crop (0, 0, 1744, 1030); CDP clip (0.00, 0.00, 1569.60, 927.00), scale 1.

### assets/sky-context.jpg

#### 2026-10-18T01:45:49.388Z — capture

- **File:** 3066 × 1566 px; SHA-256 `5091e673493d5c0a989392890e072abfca8e426ee08802df9a63dfc645b663d0`.
- **Used by:** `index.html`, `docs/astrometry.html`.
- **Purpose:** The solved frame places catalog objects over the image and lists the expected objects in its field.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/detail/10955?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&returnTo=sequence
- **State and reshoot:** Golf of Mexico HA frame 10955, Jul 9 2026 23:11, Rejected, hinted solve; Sky context expanded and sky overlay on. Fit 65%. 55 expected objects, center 20h56m49.8s +43d53m29s, scale 1.491 arcsec/px, rotation -179.7 deg, target in frame 91 arcsec from center. Image Information, Quality, Calibration, Satellite tracks folded. Crop image and sky context.
- **Composition:** CSS crop (24, 174, 1704, 870); CDP clip (21.60, 156.60, 1533.60, 783.00), scale 1.

### assets/sequence-select-rule.png

#### 2026-10-18T01:46:09.405Z — capture

- **File:** 3020 × 150 px; SHA-256 `47f36e730ef6a2894c2566b328d4cafa81eb533fd374c4a4ae4f0e5b3e770646`.
- **Used by:** `docs/screening.html`.
- **Purpose:** Recommended rejects stays active even when no frames match. These session frames already have Rejected grades.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&selectRule=recommended
- **State and reshoot:** Golf of Mexico HA Jul 9 2026 22:08 session (57). Recommended rejects rule selected; count 0 and 0 selected because all frames already have stored Rejected grades. Score cutoff 50, size 150, newest first. No grades changed. Reshoot: choose this session, select Recommended rejects, crop sticky toolbar.
- **Composition:** CSS crop (34, 76, 1678, 84); CDP clip (30.60, 68.40, 1510.20, 75.60), scale 1.

### assets/settings-sync.png

#### 2026-10-18T01:46:49.941Z — capture

- **File:** 1856 × 1494 px; SHA-256 `93bec74f28cd4cb009d7027491ffe696b84d1d28f3f2e1e01ed3f97e9e91bfb6`.
- **Used by:** `docs/importing.html`.
- **Purpose:** Choose a local transfer or configure a remote peer, then preview before Apply.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/sequence?db=db-e075b4ec&project=12&target=12&current=10955&filterName=HA&selectRule=recommended
- **State and reshoot:** Settings > Sync. Merge catalogs from starfront-redcat61 to starfront-ultracat131, stored thumbnails on, before Preview. Remote PSF Guard below: no peers configured, Pull from peer, local redcat. No transfer preview or apply.
- **Composition:** CSS crop (216, 164, 1032, 830); CDP clip (194.40, 147.60, 928.80, 747.00), scale 1.

### assets/activation-save-first.png

#### 2026-10-18T01:47:04.393Z — capture

- **File:** 1626 × 464 px; SHA-256 `0824b76ca1f9ae398ae3c2ef23294acf091f33418542399ebd9cdaf1f51b2ddc`.
- **Used by:** `docs/activation.html`.
- **Purpose:** Save unsaved exposure changes before activating. PSF Guard then updates the preview.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b&planTab=exposures
- **State and reshoot:** Heart Mosaic > Exposures. Unsaved Blue goal changed 60 to61 frames per rig. Activate opens Save your changes before activating prompt. Save and activate not pressed. Reload next discards draft; captured saved plan remains Not activated yet.
- **Composition:** CSS crop (420, 442, 904, 258); CDP clip (378.00, 397.80, 813.60, 232.20), scale 1.

### assets/plan-summary-activated.png

#### 2026-10-18T01:50:31.973Z — capture

- **File:** 2948 × 146 px; SHA-256 `8816df144c730e6ba1180f4b990c671fc2fb31043698a859def682b5c7f9e290`.
- **Used by:** `docs/planning.html`.
- **Purpose:** The Activated badge confirms that the rig has the saved plan. Activate opens its preview again.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=M31+NINA&plan=1312f371-6571-4b47-b189-cda507588c2c
- **State and reshoot:** M31 NINA TEST COLLAB plan 1312f371-6571-4b47-b189-cda507588c2c. Existing Activated state on starfront-redcat61, no unsaved edits or warning bar. Blue/Green/Red14 frames, HA/OIII10 per rig, Framing tab. Crop summary only.
- **Composition:** CSS crop (54, 92, 1638, 82); CDP clip (48.60, 82.80, 1474.20, 73.80), scale 1.

### assets/settings-agents.png

#### 2026-10-18T01:51:06.164Z — capture

- **File:** 2060 × 710 px; SHA-256 `14ac2fb706386460e767176d4263b1249f49fc2bcc3a2bf8abb96bccdb626de3`.
- **Used by:** `docs/mcp.html`.
- **Purpose:** A local server without accounts shows the MCP address and client configuration snippets.
- **Build/environment:** local fixture; debug binary 0.11.0, checkout 88634571; binary commit unverified; macOS 27.0.1, Chrome 155.0.8059.82, dark, English, zoom 100%; viewport 1570 × 1028 CSS px; DPR 2.00.
- **Source URL:** http://127.0.0.1:13179/
- **State and reshoot:** Disposable localhost server with no accounts, Settings > Agents. Claude Code and Codex configuration snippets for http://127.0.0.1:13179/api/mcp. No token or connection created. Browser server has no Choose a fixed server port link. App debug binary0.11.0, checkout88634571; built binary commit not independently verified. Fixture scripts/screenshot-fixture.py. Chrome default100% zoom DPR2.
- **Composition:** CSS crop (130, 166, 1030, 355); CDP clip (130.00, 166.00, 1030.00, 355.00), scale 1.

### assets/sequence-select-after-reject.png

#### 2026-10-18T01:51:31.263Z — capture

- **File:** 3020 × 1068 px; SHA-256 `4812f704c67d0917d207df5c6a243b9a58d8c9bf81be72549dec494a9f8bd0fe`.
- **Used by:** `docs/screening.html`.
- **Purpose:** After rejection, Below the cutoff stays active with no matching frames selected. This example uses a disposable catalog with staged metadata.
- **Build/environment:** local fixture; debug binary 0.11.0, checkout 88634571; binary commit unverified; macOS 27.0.1, Chrome 155.0.8059.82, dark, English, zoom 100%; viewport 1570 × 1028 CSS px; DPR 2.00.
- **Source URL:** http://127.0.0.1:13179/#/sequence?db=db-94d9b627&project=1&target=1&current=1&selectRule=below-cutoff
- **State and reshoot:** Disposable M44 screenshot fixture, db-94d9b627 project1 target1, three real e2e B frames with staged HFR/star-count metadata (2.4/520,6.5/150,2.6/500). Select Below the cutoff at Score50, Review rejection, Reject selected(1). Frame2 now Rejected; rule stays active with0 matches/0selected; other2Pending. Uses Below the cutoff instead of Recommended rejects because catalog-only evidence has no automatic recommendation. No live catalog changed. Recreate with scripts/screenshot-fixture.py, local debug0.11.0 checkout88634571, Chrome100% DPR2.
- **Composition:** CSS crop (30, 78, 1510, 534); CDP clip (30.00, 78.00, 1510.00, 534.00), scale 1.

### assets/autoimport-held-review.png

#### 2026-10-18T01:53:45.444Z — capture

- **File:** 1900 × 186 px; SHA-256 `e6df302f27a8797ec5da4058aef49c204d0f97a096d431c52a854f64a139b4af`.
- **Used by:** `docs/importing.html`.
- **Purpose:** Automatic import holds a new target for review when no project matches it.
- **Build/environment:** local fixture; debug binary 0.11.0, checkout 88634571; binary commit unverified; macOS 27.0.1, Chrome 155.0.8059.82, dark, English, zoom 100%; viewport 1570 × 1028 CSS px; DPR 2.00.
- **Source URL:** http://127.0.0.1:13179/#/sequence?db=db-94d9b627&project=1&target=1&current=1&selectRule=below-cutoff
- **State and reshoot:** Disposable scheduler catalog, Settings > Databases. Enabled automatic import on open, both lights and calibration, Ask first; quality analysis off and position matching off. Run now scanned four copied FITS files:3already present,1held no matching project. No skipped-by-rule count. Reshoot from scripts/screenshot-fixture.py, apply these settings only to disposable catalog then Run now.
- **Composition:** CSS crop (168, 670, 950, 93); CDP clip (168.00, 670.00, 950.00, 93.00), scale 1.

### assets/import-preview-plans.png

#### 2026-10-18T01:54:44.668Z — capture

- **File:** 1966 × 1164 px; SHA-256 `830830ef25f5cb39a690104f8a6e4c0d2aefba31525a4a6eee839d4065283785`.
- **Used by:** `docs/importing.html`.
- **Purpose:** The preview separates additions to an existing target from a new project and shows which exposure-plan count will change.
- **Build/environment:** local fixture; debug binary 0.11.0, checkout 88634571; binary commit unverified; macOS 27.0.1, Chrome 155.0.8059.82, dark, English, zoom 100%; viewport 1570 × 1028 CSS px; DPR 2.00.
- **Source URL:** http://127.0.0.1:13179/#/sequence?db=db-94d9b627&project=1&target=1&current=1&selectRule=below-cutoff
- **State and reshoot:** Disposable full-schema Import review fixture. Created import-review.sqlite using create-db with first e2e FITS0028 only and --no-register. Added through local Settings with all4files image directory. Import preview:3newlights,2matchPraesepe byname and raise acquired on1plan,1NEWComaCluster,1alreadypresent. Backgroundqualityoff. Import notpressed;Cancel. No template-addition line because existing B template reused.
- **Composition:** CSS crop (154, 210, 983, 582); CDP clip (154.00, 210.00, 983.00, 582.00), scale 1.

### assets/header-tab-hover.png

#### 2026-10-18T02:01:59.658Z — capture

- **File:** 1710 × 104 px; SHA-256 `eab7b3f44902d6e29e1af0b5ce4120dd0607440ead60cf9702c1cb8857e654d6`.
- **Used by:** `docs/grader.html`.
- **Purpose:** Hover a view or move keyboard focus to it to reveal its name. Calibration has keyboard focus here.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/grid?db=db-e075b4ec&project=12&target=12&current=10955
- **State and reshoot:** Golf of Mexico Images; keyboard focus on Calibration reveals its name and focus outline. Reshoot: focus Sequence then press Tab, without opening Calibration. Captures focus rather than hover; labels behave the same.
- **Composition:** CSS crop (14, 8, 950, 58); CDP clip (12.60, 7.20, 855.00, 52.20), scale 1.

### assets/stack-reprocessing.jpg

#### 2026-10-18T02:02:23.550Z — capture

- **File:** 996 × 982 px; SHA-256 `b6dd6e78fe03064b0db877bc113bcc0f43d11f3a082223309e450896849f3b6a`.
- **Used by:** `docs/stacking.html`.
- **Purpose:** The card keeps the previous processed image visible while reprocessing waits.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/stacks?db=db-49b9f973&project=5&target=5
- **State and reshoot:** Sh2 119 redcat61 HA600s cached stack,19frames3h10m. Existing status From the previous stack · reprocessing · waiting for the stack to settle. RC-Astro x2 and Auto MTF applied to previous stack; full restack calibration changed. Card550px. No build or reprocessing started by us.
- **Composition:** CSS crop (312, 579, 554, 546); CDP clip (280.80, 521.10, 498.60, 491.40), scale 1.

### assets/stack-processing-waiting.png

#### 2026-10-18T02:04:53.130Z — capture

- **File:** 2242 × 1350 px; SHA-256 `4ad686135a30be00deab88b9fd3498f6bb5cc740eaccec8c7974df81e1906942`.
- **Used by:** `docs/stacking.html`.
- **Purpose:** The jobs list shows which stack build the waiting processing jobs depend on.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/stacks?db=db-49b9f973&project=5&target=5
- **State and reshoot:** Live Sh2 119, starfront-redcat61. Existing HA 600 s (19 frames, 3 h 10 m) and OIII 600 s (197 frames, 32 h 50 m) previews remain visible while reprocessing waits. Open Background jobs and scroll its list to the bottom: Sh2 119 HA/OIII and IC 447 R 300 s wait for the automatic Heart and Soul Nebula Panel 3 G 10 s stack. No job started or changed.
- **Composition:** CSS crop (310, 16, 1246, 751); CDP clip (279.00, 14.40, 1121.40, 675.90), scale 1.

### assets/framing-panel-drag.png

#### 2026-10-18T02:05:20.276Z — capture

- **File:** 1442 × 990 px; SHA-256 `df256da6743269c893915af9e1e71481a29a647e14d865a2aaeacb12eaad9d19`.
- **Used by:** `docs/framing.html`.
- **Purpose:** Moving an unlocked panel shows its overlap with each neighbor. This unsaved example was discarded.
- **Build/environment:** shared live-server environment; viewport 1744 × 1142 CSS px; DPR 1.80.
- **Source URL:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&current=8620&q=Heart&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **State and reshoot:** Heart Mosaic / askar107phq, four panels. Framing, DSS (offline), 5.17 degrees across, Panel drag mode, Snap on, Deep-sky marks off. Select r2c2 (331 frames), Unlock in the browser draft, drag from CSS (854,790) to (835,755). Capture after release: selected panel overlaps 20%, 29.8%, 20.5%, three other panels locked. Unsaved draft only; discard and confirm afterward, verify four locked and no unsaved changes, restore Deep-sky marks. Do not Save or Activate.
- **Composition:** CSS crop (286, 428, 802, 551); CDP clip (257.40, 385.20, 721.80, 495.90), scale 1.

### Local fixture preparation

Run `python3 scripts/screenshot-fixture.py /path/to/psf-guard NEW_DIRECTORY`.
The script refuses an existing output directory and verifies the four cached FITS
files against the app's e2e manifest. It creates a minimal catalog for the selection
rule and held-import examples, plus a full Target Scheduler catalog for import
previews. Only the minimal catalog has staged HFR and star counts; its scores do
not measure damage in the source pixels. The full catalog imports the first real
Praesepe light; the remaining files supply two additions and a new Coma target.

The capture run used `/tmp/psf-guard-docs-capture-20261018`. Start the debug server
with the new directory's `scheduler.sqlite`, `images`, `config.toml`, `registry.json`,
`cache`, `stacks` and `masters` paths. Pass `--host 127.0.0.1 --port 13179` and
`--allow-database-management`, plus `--static-dir` pointing to the app's `static/dist`.
Register `import-review.sqlite` and the same `images` directory through Settings.
Use the new database IDs shown in the UI; IDs can differ from the recorded run.
Do not reuse the user's normal registry, config, cache or catalogs. Stop the local
server after capture. The fixture files may be retained for later reshoots.

The installed desktop app still showed the old database-configuration dialog.
The current CLI build was 0.11.0; checkout `88634571` was clean, but the executable's
exact source commit was not independently verified. The local server has no
accounts and exposes only loopback. No agent token was created.

### assets/hero-flow.jpg

#### 2026-10-18 UTC — rebuilt collage

- **File:** 2400 × 1800 px, JPEG quality 95; SHA-256 `d1f59b67f71abbf2e6691929009cdcde4f9fbf5cf52f9265ae8a796d6f1c3bb2`.
- **Used by:** `index.html`; four examples of planning, activation, review and stacking.
- **Sources, in reading order:** `plan-workspace.jpg` (Heart Mosaic), `activation-preview.png` (SNRG150), `sequence-session.jpg` (Golf of Mexico), `stack-foraxx-card.jpg` (California Nebula). These are different projects, not a single project's history. Each has its own capture entry.
- **Composition/reshoot:** run `python3 scripts/screenshot-hero.py` with Pillow. Two columns and two rows; each source fits within 1130 × 780 px without cropping. The script adds numbered headings and a dark background. No UI content is retouched.
- **Verification:** all four source images, headings and aspect ratios checked in the saved collage. The full guide links explain each step.

### Verification of the full guide pass

All 93 screenshots were checked against their captions in contact sheets; the
header hover, waiting processing, previous-stack preview and panel-overlap images
were also checked at full size after their final capture. The collage, calibration
lightbox and Settings lightbox were checked in the local docs site. All 93 recorded
SHA-256 hashes, dimensions and page references match the saved files. Both helper
scripts compile. `npm run shots`, `npm run build`, `npm run check` and
`git diff --check` passed; the checks covered 35 pages and 26 old calibration
bookmarks. The 11 remaining shots and their prerequisites stay in the shot plan.

## Satellite follow-up — October 17, 2026

### assets/satellite-pixel-match.png

#### 2026-10-18 02:36:39 UTC — replacement for the California overlay

- **File:** 3138 × 2166 px, PNG; SHA-256 `0683cd969d69006cb73282ac367045a8eb5f5ef37d235852897bf9bffce6b524`.
- **Used by:** `docs/satellites.html`, opening figure. Replaces the old
  `satellite-california-overlay.png`; the target is SNR G132.
- **Build/environment:** same live-server session as the full guide pass,
  `psf-guard.atpn.co`; version last observed as 0.11.0, deployed commit unknown.
  macOS 27.0.1, Chrome 155.0.8059.82, English, dark theme, 90% browser zoom.
  Viewport 1744 × 1204 CSS px; effective DPR 1.8.
- **Source:** starfront-ultracat131, database `db-93617230`, SNR G132, project 6,
  target 6, frame 1166, R, 300 s. Displayed capture time October 8, 2026,
  2:21:19 AM; displayed time zone was not independently checked. The numeric
  frame ID is verified; the source filename and GUID were not read.
- **URL:** https://psf-guard.atpn.co/#/detail/1166?db=db-93617230&project=6&current=1166&scoreScope=target-filter%3AR&target=6&returnTo=sequence
- **UI state:** Image Information, Quality analysis, Calibration and Sky context
  collapsed. Sky overlay off. Satellite tracks expanded, Track identifiers on.
  Fit zoom (65%), Color enabled. Cached result; no scan started.
- **Observed state:** Accepted grade, 99% quality score; five crossings, two
  high-risk predictions, one pixel match. BREEZE-M DEB (TANK) [40366] is marked
  pixel match, possible risk, 53%. The other four are prediction only. Element
  source Seiza mirror; Elements for 10/8/2026, 5:00:00 AM as displayed. The UI
  states that pixel corridor evidence supports one orbital candidate and that
  identity remains a candidate association. The score and grade are observations,
  not a new grading recommendation.
- **Reshoot:** open the URL; wait for the preview and cached satellite results.
  Turn off Sky overlay before collapsing Sky context. Collapse the other three
  panels, expand Satellite tracks, enable Track identifiers, then click Fit.
  Check that the green fitted path and all five candidate rows are visible.
  Do not press Identify satellite tracks or change the stored grade.
- **Composition:** full viewport; CSS crop (0, 0, 1744, 1204), CDP clip
  (0, 0, 1569.6, 1083.6), scale 1. Direct browser PNG; no retouching or redaction.
- **Verification:** inspected the saved image: target heading, green matched
  path, candidate label, counts and identity qualification are legible.

## WBPP run — October 17, 2026

The user explicitly requested this live run for Heart of the Soul Nebula on
starfront-ultracat131. Starting it was part of the task, not staging a screenshot.
Database `db-93617230`, project 2, target 2; the linked current frame is 960.
The Stacks view listed HA 600 s, OIII 600 s and R 300 s.

The run uses Maximum quality, includes ungraded lights, disables Fast Integration
and drizzle, and uses WBPP's defaults for autocrop (on) and rejection (automatic).
Extra parameters and Run folder were blank, so the configured runs folder applies.
Save the masters when done was off. No global settings or stored grades changed.

Reshooting the setup needs only opening Stack in WBPP from the recorded URL.
Reshooting progress should use this run while active, or another separately
authorized run. Do not start a duplicate run just to reproduce the elapsed time.
This example shows frame counts and free space; it does not show the exclusion
counts or flat-change notes requested by the original shot plan.

### assets/wbpp-run-dialog.png

#### 2026-10-18T02:40:25.436Z — capture

- **File:** 1332 × 1388 px, PNG; SHA-256 `f50ade2b9033b4fce718ab13e427fd5f26de90fccdbf8550489043386909bcdb`.
- **Used by:** `docs/wbpp.html`, Stack in WBPP.
- **Build/environment:** shared live server at psf-guard.atpn.co, previously
  reported version 0.11.0; deployed commit unknown. WBPP 3.1.0. macOS 27.0.1,
  Chrome 155.0.8059.82, English, dark theme, 90% zoom. Viewport
  1744 × 1204 CSS px, effective DPR 1.8.
- **URL:** https://psf-guard.atpn.co/#/stacks?db=db-93617230&project=2&current=960&scoreScope=target-filter%3AR&target=2
- **State and reshoot:** Heart of the Soul Nebula on starfront-ultracat131; WBPP 3.1.0 configured, Include ungraded lights on, Maximum quality, Fast Integration off, Drizzle off, Autocrop default on, rejection default automatic. More parameters and run-folder fields blank; Save masters off. Setup dialog before starting user-authorized live run.
- **Composition:** CSS crop (502, 216, 740, 772);
  multiply by 0.9 for the CDP clip, scale 1. Direct browser capture, no retouching.

### assets/wbpp-run-progress.png

#### 2026-10-18T02:40:47.803Z — capture

- **File:** 1332 × 740 px, PNG; SHA-256 `9b77319ef7ea7dd117046de1f69fef3b88683e1a933dc56bf0dd0138985fe3de`.
- **Used by:** `docs/wbpp.html`, Follow the run.
- **Build/environment:** shared live server at psf-guard.atpn.co, previously
  reported version 0.11.0; deployed commit unknown. WBPP 3.1.0. macOS 27.0.1,
  Chrome 155.0.8059.82, English, dark theme, 90% zoom. Viewport
  1744 × 1204 CSS px, effective DPR 1.8.
- **URL:** https://psf-guard.atpn.co/#/stacks?db=db-93617230&project=2&current=960&scoreScope=target-filter%3AR&target=2
- **State and reshoot:** User-authorized run for Heart of the Soul Nebula, starfront-ultracat131, project/target 2, db-93617230. PixInsight is running WBPP, 57 lights and 155 calibration frames; 525.3 GiB free at start. Startup log reports PixInsight Core 1.9.5 Lockhart x64 and WBPP 3.1.0. No excluded-frame counts shown.
- **Composition:** CSS crop (502, 396, 740, 412);
  multiply by 0.9 for the CDP clip, scale 1. Direct browser capture, no retouching.

#### 2026-10-18T02:42:35.482Z — active processing reshoot

- **File:** 1332 × 430 px, PNG; SHA-256 `6b1b1af2df03808d5d25fe05af8f1dc4cc9fd5dd62fd68178c63b0062aa8a94e`.
- **Source, build and settings:** same authorized run and environment as above.
- **State:** WBPP is actively writing a master Dark frame (step 4). 57 lights, 155 calibration frames, 525.3 GiB free at start. Crop shows title, elapsed time, input counts and current step; the log below is outside the crop to omit private source paths. Run began 2026-10-18 02:40:25 UTC; run folder basename Heart_of_the_Soul_Nebula-20261018-024025. No excluded-frame counts shown.
- **Composition:** CSS crop (502, 320, 740, 239); CDP clip
  (451.8, 288, 666, 215.1), scale 1. No retouching.
- **Reshoot:** reopen this run from its target's Stacks view. Capture the title
  and progress summary while a processing step is visible; keep source paths
  in the log outside the crop. Timing and step will differ on a new run.
- **Verification:** setup and progress images inspected at full size. Docs build,
  screenshot-plan generation, link checks and diff checks passed.

**Reshoot after the UI update:** the run's free-space label now reads
`<value> free at start.` in the app source. The saved progress image still shows
the live server's earlier wording. Replace it after that UI change is deployed;
keep these entries as the record of the current image.

## Homepage hero review — October 17, 2026

Re-rendered `hero-flow.jpg` at 2400 × 1500 with `scripts/screenshot-hero.py`.
The wider mosaic selection and full California preview replace the planning
overview and portrait color card. The four steps remain in reading order.

- Sources: `release-012-mosaic-editing.jpg`, `activation-preview.png`,
  `sequence-session.jpg`, `stack-foraxx-california.jpg`.
- Activation crop: (0, 0) to (1642, 1120). It includes the first rig's planned
  exposures and complete Turns off warning. The guide retains the full dialog.
- Other sources fit without cropping. No UI text or image content was retouched.
- These show four projects, not one project's capture history.
- Review covered the three release highlights, the hero sources, Iris grid,
  the pixel-matched satellite capture and WBPP setup/progress. The selected
  sources have no loading placeholders. Detailed UI text belongs in the guides;
  the hero shows the four tasks and their results.
- SHA-256: `db3a8bc75443a2b55bcfd1b29eef52576d0bcab58498543a06996c661093150d`.

## California hero captures — October 17, 2026

Captured in Chrome from https://psf-guard.atpn.co, ultra cat, database
`db-e075b4ec`, project 4. All four hero panels now show California Nebula.
The existing Foraxx SHO capture remains the fourth panel.

- `hero-california-planning.jpg`: Framing, DSS (offline), 7.82° view,
  equatorial grid on, constellation and deep-sky marks off. One locked panel
  at 35°; plan state Not activated yet. No framing edits or saves.
  URL: https://psf-guard.atpn.co/#/plan?dbfilter=db-e075b4ec&db=db-e075b4ec&project=4&plan=b7be7938-7c29-4926-a794-43a98494f680
- `hero-california-activation.jpg`: open Activate… and wait for Preview ready.
  Capture the full dialog: six exposure plans unchanged, two turned off in the
  preview. The warning and Activate button remain visible. Closed without applying.
- `hero-california-grid.jpg`: Images, HA filter, 300 px cards, newest first,
  all statuses. 534 HA frames: 181 accepted, 353 rejected. Visible cards show
  accepted frames with scores; no grades changed.
  URL: https://psf-guard.atpn.co/#/grid?dbfilter=db-e075b4ec&db=db-e075b4ec&project=4&current=17122&filter=HA&size=300
- Reshoot through those views, then run `scripts/screenshot-hero.py`. The hero
  crops the grid at y=1088 to omit a partial row; the activation crop (424, 190) to (1320, 953) includes the full dialog.
  Both standalone captures retain the full browser viewport. Other sources fit
  without cropping.
- All three browser captures and the rebuilt collage were checked visually.
- `hero-california-planning.jpg` SHA-256: `6eef0eb11a2e4af0bc2b66527b2497e690d01f2277079766f142fd33d9c7015a`.
- `hero-california-activation.jpg` SHA-256: `e0b702e9afd799822481d47c30234a16f9fb3071d311ab1e0df1b39d2dc51767`.
- `hero-california-grid.jpg` SHA-256: `c259b6f265e03f2e0c3390077018e3904540be743d8fdfc2477b5f684185637e`.
- `hero-flow.jpg` SHA-256: `39f712e8e28593b34c60c1944e61e517a99493abcd05c7f9862fc1a675ed6d6e`.

## Capture step and review loop — October 17, 2026

The homepage hero now has five steps. A telescope and labelled computer diagram
connect the activation preview to image review. It explains that N.I.N.A.
Target Scheduler runs the plan and PSF Guard Sync transfers capture records
and optional image files. This is an illustration, not a N.I.N.A. screenshot.

Two arrows below the review and stack panels show the repeated cycle: review
grades and processing, rebuild, inspect, then review again. The four California
browser captures remain unchanged. Render with `scripts/screenshot-hero.py`;
the output is now 2400 × 1860. Checked the saved image for label fit and arrows.

SHA-256: `af2d3af7328e175df2b0183c51da018404fc3c6e83e969d34aa4d53438725f49`.

## Filter editor and settings wording — October 17, 2026

Source: https://psf-guard.atpn.co/ in Chrome, signed in as an editor. Local
source main was pulled to `eb61c41e` (#908 and #909 included). The live site
showed the new controls and wording; its exact deployed commit was not exposed.
Viewport and saved full browser captures: 1744 × 1204, reported DPR 1.8.
Crops below use screenshot pixels, left/top/right/bottom; no UI was altered.

- `astrobin-filter-map.png`: Settings → Databases → starfront-redcat61 →
  Edit filters. Click the suggested G filter (222 lights, August 25–September 11).
  Capture the unsaved row with blank ID and date fields, validation and all
  controls visible. Close without Save map. Crop (400, 398, 1344, 807).
- `settings-backups.png`: Settings → Backups, at the top. Settings and catalogs
  selected, secrets excluded, server folder blank. No backup started.
  Crop (210, 160, 1254, 615).
- `backup-retention.png`: scroll down in Backups to How many to keep and history.
  Schedule off, newest seven selected, no changes saved. Existing manual backup
  shown; no download requested. Crop (210, 590, 1254, 1082).
- `settings-storage-disk-use.png`: Settings → Storage, at the top. Existing
  70% shared volume limit and three storage locations. No values changed.
  Crop (210, 160, 1254, 700).

Repeat these navigation steps and capture the actual values then present.
All four crops were visually checked against the browser captures.

- `astrobin-filter-map.png` SHA-256: `27566f2284cea8bcef33087aa5e74067b23af1df6e62b2affe53788e996c33f9`.
- `settings-backups.png` SHA-256: `d264e1428a6679873c8920b87fa9009ba5d5a4fbba72ef4c37001c7b7e080cff`.
- `backup-retention.png` SHA-256: `73e34b62c3bc6ae77b483c4336486dd6cd2e005ac6d556d654550f5ab573a6bc`.
- `settings-storage-disk-use.png` SHA-256: `b0da969daedca91d224c087d4433fc1f41b2a9660362bc37ca67c5ae8adc98a3`.

## Owned catalog import flow — October 18, 2026

These eight captures use the merged TS import flow from PSF Guard PR #911 and
release preparation PR #912. They show real forms and real API results from an
isolated server, not the live observatory catalogs.

- **Build:** PSF Guard 0.12.0. Product source at `b6177fff` on merged main
  `1fef4d27`; capture spec and instructions at `6392a9a4`. The latter adds no
  product changes. The server embeds the same frontend as the captured source.
- **Environment:** macOS 27.0.1; Playwright Chromium 156.0.8078.4; viewport
  1440 × 1200 CSS px; device scale 2; browser zoom 100%; dark theme; reduced
  motion; en-US; America/Los_Angeles. No annotations, image resizing or redactions.
  The mouse pointer is absent. Focus follows the last action in the capture spec.
- **Source:** `static/e2e/global-setup.ts` creates two projects and four real FITS
  images. The capture spec copies the rows into the vendored TS schema with GUIDs
  `project-<Id>`, `target-<Id>` and `image-<Id>`. No random image data or live data.
  The source file is `/tmp/psf-guard-012-flow/TargetScheduler.sqlite`; images are
  `/tmp/psf-guard-012-flow/images`. On macOS saved paths resolve below `/private/tmp`.
- **URL:** all captures use `http://127.0.0.1:23652/`. Settings is modal state and
  is not restored by the URL. The version's What's new popup is acknowledged.
- **Capture:** element PNGs at device scale 2. Exact CSS crop rectangles, times,
  pixel sizes, checksums and state are in
  [captures-import-flow-2026-10-18.json](captures-import-flow-2026-10-18.json).
- **Reshoot:** check out the capture commit or a later source with the spec, build
  the server, and run from the PSF Guard repository root:

  ```bash
  PSF_GUARD_E2E_BINARY=/absolute/path/to/psf-guard \
  PSF_GUARD_E2E_TMP=/tmp/psf-guard-012-flow \
  PSF_GUARD_CAPTURE_DIR=/absolute/path/to/new-captures \
  scripts/e2e-local.mjs e2e/import-flow-captures.spec.ts --project=chromium
  ```

  Use an empty output folder. Global setup clears the disposable fixture path;
  teardown removes the test catalogs. The spec writes only there: it imports a
  TS snapshot, saves automatic sync off for the reviewed transfer, adds project
  and target 100 to the fixture source, previews and applies their merge, removes
  that catalog registration, creates a plugin catalog, and tests code generation
  after the last screenshot. No credentials appear in these images or records.
  Catalog UUIDs, preview expiry times and PNG checksums will change on a reshoot.
- **Verification:** inspected all eight PNGs for complete labels and controls.
  Local import, saved sync settings, reviewed Preview/Apply, plugin creation and
  pairing-code generation passed against the real server. No Windows N.I.N.A.
  Pair/Test connection was run. The images do not claim a paired client or a
  completed remote sync.

### assets/import-first-run.png

#### 2026-10-18T07:06:49.169Z — initial capture

- **File:** SHA-256 `74e0d8a8e834455278ba6de583a05ed623ab5faff91839f720c683e1254b2195`; 2880 × 756 px; PNG.
- **Used by:** docs/importing.html — first-run choices.
- **UI and observed state:** Empty registry. Settings > Databases auto-open; neither starting point selected. Release notes acknowledged by Playwright storage state. Crop ends after welcome choices.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 0, "y": 0, "width": 1440, "height": 378.8125}`. No overlays, image processing or zoom/pan apply to these forms.

### assets/import-local-ts.png

#### 2026-10-18T07:06:49.399Z — initial capture

- **File:** SHA-256 `6b8ab43fc8361de44c90e2ffbe5ccfb341ba8f8cb63c7f30b6758a424f7913a5`; 2048 × 1606 px; PNG.
- **Used by:** docs/importing.html — Import from Target Scheduler; docs/new-in-0.12.html — Keep your catalog separate from Target Scheduler.
- **UI and observed state:** Local TS file selected; Observatory name; source and images entered; managed storage; keep source connected on; import not started.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 68, "y": 267.1875, "width": 1024, "height": 802.015625}`. No overlays, image processing or zoom/pan apply to these forms.

### assets/import-catalog-copy.png

#### 2026-10-18T07:06:49.602Z — initial capture

- **File:** SHA-256 `374e7a5fcfe2d59a2c31ae6c28c3e08f99a3b5e1c99de5825eb443ca9e64d991`; 2048 × 1854 px; PNG.
- **Used by:** docs/importing.html — Import a standalone copy or choose storage.
- **UI and observed state:** Standalone copy selected; custom destination restored.sqlite; no sync or source writeback; not submitted.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 68, "y": 188.1875, "width": 1024, "height": 926.046875}`. No overlays, image processing or zoom/pan apply to these forms.

### assets/import-automatic-sync.png

#### 2026-10-18T07:06:51.097Z — initial capture

- **File:** SHA-256 `5568d71d648817aba4f3e7b5a47f5e7feb548bf5188543e7fbd71e20d6ffe731`; 1952 × 758 px; PNG.
- **Used by:** docs/importing.html — Set automatic sync.
- **UI and observed state:** Import complete. Own catalog created. Defaults saved: startup on, change detection on, interval 5 minutes, automatic grade writeback on.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 92, "y": 680.078125, "width": 976, "height": 378.65625}`. No overlays, image processing or zoom/pan apply to these forms.
- **Catalog IDs:** Observatory: `db-969a90ea`.

### assets/import-reviewed-transfer.png

#### 2026-10-18T07:06:51.470Z — initial capture

- **File:** SHA-256 `9d34a2fafe12a5543d2babfbb648dea15b522b1fa3f373accebe1c4cbfa52d54`; 2048 × 1120 px; PNG.
- **Used by:** docs/importing.html — Sync with the telescope database.
- **UI and observed state:** Automatic sync and writeback saved off. Merge catalogs: Observatory — Target Scheduler to Observatory. Include thumbnails on. Preview of new project 100 and target 100; Apply not clicked.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 68, "y": 172, "width": 1024, "height": 559.859375}`. No overlays, image processing or zoom/pan apply to these forms.
- **Catalog IDs:** Observatory: `db-969a90ea`.

### assets/import-image-folders.png

#### 2026-10-18T07:06:51.809Z — initial capture

- **File:** SHA-256 `c6b7aa40fc58ffbdbc11c39931d835afd51f2dc2a29bdc4377b732078820186d`; 2048 × 1524 px; PNG.
- **Used by:** docs/importing.html — Create a catalog from images.
- **UI and observed state:** Image folders selected; Image archive name; real FITS fixture directory added; managed storage; background quality analysis off; not submitted.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 68, "y": 267.1875, "width": 1024, "height": 761.296875}`. No overlays, image processing or zoom/pan apply to these forms.

### assets/import-sync-plugin.png

#### 2026-10-18T07:06:51.969Z — initial capture

- **File:** SHA-256 `70466f1d75c714a3b8f2701604cff0aca8d05cebacc8db16778e48c8e54c251c`; 2048 × 1276 px; PNG.
- **Used by:** docs/importing.html — Start with the Sync plugin.
- **UI and observed state:** Sync plugin selected; Remote observatory name; shared fixture image folder retained when switching; no local TS file; managed storage; catalog not yet created.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 68, "y": 267.1875, "width": 1024, "height": 636.953125}`. No overlays, image processing or zoom/pan apply to these forms.

### assets/import-plugin-pairing.png

#### 2026-10-18T07:06:52.106Z — initial capture

- **File:** SHA-256 `ffc7fa7f49e5133b852f104ee9adab1141f84bd7d38cdca42a4ebb5165d24d30`; 1872 × 306 px; PNG.
- **Used by:** docs/sync-plugin.html — Pair N.I.N.A. with a catalog.
- **UI and observed state:** Remote observatory catalog created. Pairing controls open automatically; no code issued, no client paired, no uploads enabled. Crop ends after Generate pairing code.
- **Composition and reshoot:** follow the shared environment and capture spec above; CSS crop `{"x": 112, "y": 454.8125, "width": 936, "height": 153.59375}`. No overlays, image processing or zoom/pan apply to these forms.
- **Catalog IDs:** Remote observatory: `db-5644f5cf`.

### Native desktop environment — October 18, 2026

- **Build:** native Tauri app built from PSF Guard main `1fef4d27` with
  `cargo build --features tauri --bin psf-guard`. The embedded frontend is from
  the same checkout. This commit reports **0.11.0**. The separate release
  version PR #912 was not applied; these images do not show a launch screen.
- **Environment:** macOS 27.0.1 (26A434), native WKWebView; the WebKit version
  was not read. Window capture: 1875 × 1050 CSS px, 2× display, 3750 × 2100
  image pixels. App zoom was not changed. Dark theme, English UI, PDT.
- **Isolation:** temporary bundle label **PSF Guard Docs**, identifier
  `com.theatrus.psf-guard.docs-validation`, using its own HOME, registry,
  catalogs, caches and output folders. This label distinguishes the test
  bundle from the installed app; it is not a product rename. The server uses
  fixed loopback port 3000. No live catalog was used for these previews.
- **Inputs:** six real 300-second HA lights from August 16, 2025, and three
  real HA flats from August 6, 2025, copied from the user's AstroBin files.
  The native build measured the flats. No calibration finding or measured
  value was invented. The light and flat rotations differ, producing a real
  missing matching-flat finding; this is not evidence that the flats are poor.
- **Fixture:** `scripts/screenshot-calibration-fixture.py` in this commit.
  Run `python3 scripts/screenshot-calibration-fixture.py SOURCE_CATALOG
  IMAGE_ROOT NEW_OUTPUT_DIRECTORY` on a disposable catalog containing those
  real frames. The script uses SQLite backup with the source opened read-only,
  copies the real input files, saves an input SHA-256 manifest and refuses to
  overwrite an existing output directory. Register its `source.sqlite`,
  `review.sqlite` and `duplicates.sqlite` with `images` as their image root.
  Keep the six lights and three original flats in the source until the capture
  is complete. The original import and its catalog are prerequisites; this
  script does not reconstruct their measured caches from filenames alone.
- **Flat identities:**

  | Filename | Original frame UUID | SHA-256 |
  |---|---|---|
  | `2025-08-06_19-27-15_HA_34.60_4.70s_0000.fits` | `92badc16-5253-4b50-860d-f570dcf3d3ef` | `cd5b25c1688c2852b9fa7f0408ea6e893474c9026d6a24213843b6784c80197f` |
  | `2025-08-06_19-27-20_HA_34.60_4.70s_0001.fits` | `ebb8e8a3-6ac6-4779-aec8-aca4139d31c9` | `ca872f7307b80f5ab7d670a1e38e7208f9ed4cc8d68c6cf8008297562fb07939` |
  | `2025-08-06_19-27-26_HA_34.60_4.70s_0002.fits` | `89fccd9b-6210-4839-8b3b-d7c70dd8e2b0` | `6741a8188c0b4aaf115418742456d3242566bfd499dd1940c4bb0cb67ba2faaa` |

- **Capture method:** native Computer Use window screenshots, cropped from
  3750 × 2100 pixels. Crop coordinates below are image pixels, written as
  left, top, right, bottom. No resizing, annotations, compositing or redactions.
  Crops exclude private folder paths. Pointer/hover appearance was checked in
  each saved crop; no pointer covers a control or text.

### assets/settings-server.png

#### 2026-10-18 00:06 PDT — initial capture

- **File:** SHA-256 `4c6cda4cfbcfd19fd53679d62bae972b7d5457c1d75da53b2eb6172b90c46b70`;
  1650 × 1080 pixels; PNG.
- **Used by:** `docs/install.html`, desktop server port settings.
- **Build and environment:** native desktop environment above.
- **Source:** isolated registry; primary catalog `docs-bubble`, Askar 107PHQ,
  Bubble Nebula project 1 / target 1. No frame selection is relevant.
- **URL:** `tauri://localhost`; Settings is an overlay and is not stored in
  this route.
- **UI and observed state:** Settings → Server, Fixed port selected, port
  3000 saved and in use. Save port is disabled; Restart server is enabled.
  The full explanatory note is visible below the buttons.
- **Preparation and reshoot:** launch the native build with an isolated
  registry and desktop settings selecting fixed port 3000. Confirm that port
  is available before launch. Open Menu → Settings → Server and wait for its
  active address. Zoom the window to the dimensions above, then capture the
  complete Server card. This capture did not restart the server.
- **Composition:** crop `(560, 400, 2210, 1480)`; Server card only.
- **Verification:** inspected the saved image: port, address, button states
  and explanatory text are complete and readable. The temporary app label
  and private catalog paths are outside the crop.

### assets/calibration-repair-duplicates.png

#### 2026-10-18 00:07 PDT — initial capture

- **File:** SHA-256 `03226745062aba21b050e8f406897758142f9c55fe04fade3001d530306f38cc`;
  1170 × 835 pixels; PNG.
- **Used by:** `docs/calibration.html`, duplicate-repair preview.
- **Build and environment:** native desktop environment above.
- **Source:** `docs-calibration-duplicates`, Calibration duplicate check;
  Askar 107PHQ, Bubble Nebula project 1 / target 1. Session
  `bb6c8951d48fc1ae`. The fixture copies each of the three real flats to a
  second folder and inserts the corresponding duplicate record. Duplicate
  UUIDs use UUIDv5, URL namespace, seed `psf-guard-docs-duplicate:` followed
  by the original frame UUID. No measured finding is changed.
- **URL:** `tauri://localhost#/calibration?db=docs-calibration-duplicates&calSession=bb6c8951d48fc1ae&calFrame=ee529a4c-9658-552a-9cb6-b0a41feb652c&calDupes=true`.
- **UI and observed state:** Calibration, Duplicates enabled, Type All;
  Repair duplicates dialog after the check completed. Three exposures are
  recorded more than once; three rows would merge, zero files are missing,
  three have duplicate files on disk. No masters need rebuilding. Cancel
  and Apply are visible. This is a preview, not a running repair.
- **Preparation and reshoot:** create and register the fixture above. Open
  the route, enable Duplicates, run Check again, then Repair duplicates…;
  wait for the preview. Capture, then Cancel. Apply was not clicked and no
  repair was performed. All original and duplicate source files remain.
- **Composition:** crop `(1290, 665, 2460, 1500)`; dialog only. The crop
  omits the duplicate-count controls behind it and the underlying file paths.
- **Verification:** inspected the saved image for the complete preview,
  counts, explanation and buttons. This image does not show running progress
  or Stop; the caption describes only the preview.

### assets/data-transfer-calibration-choices.png

#### 2026-10-18 00:08 PDT — initial capture

- **File:** SHA-256 `bb5806a4a27d96cfc376c7dd1ee3230cd63c6ccaa92f1c06504c790fa7d45ba2`;
  2000 × 320 pixels; PNG.
- **Used by:** `docs/workflows.html`, calibration choices in a merge preview.
- **Build and environment:** native desktop environment above.
- **Source:** fixture `docs-calibration-source` (Calibration choices — Source)
  to `docs-calibration-review` (Calibration choices — Review). Both are
  separate catalog copies with matching real frame UUIDs. The script stages
  Keep out on flat `92badc16-5253-4b50-860d-f570dcf3d3ef` and Use anyway on
  `ebb8e8a3-6ac6-4779-aec8-aca4139d31c9` in the source only. These are manual
  choices, not measured poor grades. The destination has neither choice.
- **URL:** underlying route
  `tauri://localhost#/calibration?db=docs-calibration-duplicates&calSession=bb6c8951d48fc1ae&calFrame=ee529a4c-9658-552a-9cb6-b0a41feb652c&calDupes=true`;
  Settings and transfer selections require the steps below.
- **UI and observed state:** Settings → Sync → Data Transfer, Merge catalogs,
  include thumbnails checked, source and destination selected, Preview
  changes complete. Zero rows added, two updated. Projects, targets, plans
  and captures each show +0/0. Calibration choices: one kept out, one used
  anyway. Preview expiry 12:38:02 AM; Apply this preview and Cancel visible.
- **Preparation and reshoot:** register the fixture source and review
  catalogs with disposable export folders. Open Settings → Sync, select
  Merge catalogs and the two catalogs, then Preview changes. Wait for the
  counts, capture the preview block and Cancel. No merge was applied; the
  destination's choices stayed unchanged. Expiry time varies on a reshoot.
- **Composition:** crop `(600, 990, 2600, 1310)`; preview block only, excluding
  the source/destination selectors and their folder paths.
- **Verification:** inspected the saved image: counts, choice explanation,
  expiry and both action buttons are complete. The caption describes the
  pending update and does not imply that the merge was applied.

## Target Scheduler migration notices — October 18, 2026

These two captures document the informational notice in the 0.12 guide for PR
review. They use a local preview of commit `391c0b5c838f4a9963796b38473951fad37089e9`, not the
published site. The [capture manifest](captures-ts-migration-notice-2026-10-18.json)
records source, time, viewport, DPR, crop, state, hashes and reshoot steps.
The notice explains the future automatic migration and the benefit of separate
catalogs. Its teal border and light fill replace the warning color. No product
or catalog data changed. The temporary viewport override was reset afterward.

### assets/ts-migration-notice-desktop.png

#### 2026-10-18T18:58:33.309860+00:00 — initial capture

- **File:** 65536 × 4292542531 px; SHA-256 `09a0e5921e5d7a8aa94a9fd973df78730cfacd15b138c56913d9a6618d79a4ed`.
- **Use:** PR review of `docs/new-in-0.12.html`; no figure added to the guide.
- **Source/build:** docs commit `391c0b5c838f4a9963796b38473951fad37089e9`, local URL `http://127.0.0.1:21083/docs/new-in-0.12.html`. Browser version not recorded.
- **State and reshoot:** New in 0.12 at page top. Direct Target Scheduler notice uses callout info. Desktop sidebar open; phone navigation collapsed. The lower part of the notice continues below the phone viewport. Serve the recorded docs checkout, open that URL and leave page scroll at `(0, 0)`.
- **Composition:** viewport 1280 × 720 CSS px, DPR 2; full viewport, no crop, image editing or annotations.
- **Verification:** desktop notice, heading and both paragraphs visible. Phone has no horizontal overflow; its notice continues below the viewport.

### assets/ts-migration-notice-mobile.png

#### 2026-10-18T18:58:33.345781+00:00 — initial capture

- **File:** 65536 × 4292542531 px; SHA-256 `56472b6825147362d12d38434429359b5e9069ebcfaa974af19dd838fc1bce3e`.
- **Use:** PR review of `docs/new-in-0.12.html`; no figure added to the guide.
- **Source/build:** docs commit `391c0b5c838f4a9963796b38473951fad37089e9`, local URL `http://127.0.0.1:21083/docs/new-in-0.12.html`. Browser version not recorded.
- **State and reshoot:** New in 0.12 at page top. Direct Target Scheduler notice uses callout info. Desktop sidebar open; phone navigation collapsed. The lower part of the notice continues below the phone viewport. Serve the recorded docs checkout, open that URL and leave page scroll at `(0, 0)`.
- **Composition:** viewport 390 × 844 CSS px, DPR 1; full viewport, no crop, image editing or annotations.
- **Verification:** desktop notice, heading and both paragraphs visible. Phone has no horizontal overflow; its notice continues below the viewport.

## 2026-10-18: approved catalog notice wording

Source: local preview of commit `21711bab3b84b0f80ab22fc46dc3a3fc3e9ac6df`, served from this worktree
on port 21083. [Capture manifest](captures-ts-migration-notice-plain-copy-2026-10-18.json).
The earlier images and records remain unchanged.

### assets/ts-migration-notice-desktop-plain-copy.jpg

- Page: `/docs/new-in-0.12.html`, scroll 0, 0; default desktop navigation.
- Viewport and crop: 1280 × 720 CSS px, DPR 1; 1280 × 720 image pixels.
- State: informational catalog notice, with the approved title and two paragraphs.
  The complete notice is visible. Dark site theme; no app or catalog state.
- Method: Codex in-app browser viewport screenshot. The tool returned JPEG bytes;
  the file preserves them without edits. Exact browser version was not recorded.
- Reshoot: serve the recorded source, open the page, set this viewport, stay at the
  top, capture, then reset the viewport.

### assets/ts-migration-notice-mobile-plain-copy.jpg

- Page and content state: as above, with phone navigation collapsed.
- Viewport and crop: 390 × 844 CSS px, DPR 1; 390 × 844 image pixels.
- The complete notice is visible, with no horizontal overflow.
- Method and reshoot: as above, using this phone viewport.

### Correction to the earlier notice capture metadata

The earlier `ts-migration-notice-desktop.png` and
`ts-migration-notice-mobile.png` files contain JPEG bytes despite their names.
Their recorded pixel arrays came from reading those bytes as a PNG header and
are invalid. The actual image sizes are 1280 × 720 and 390 × 844 pixels.
The original files and entries stay in the record; use this reshoot for the
current wording and its verified dimensions.

## 2026-10-18: recommend import and sync for new TS databases

Source: local preview of commit `9cf89ff9f8f181499fd6766cc1320edcad4591bb`, served on port 21100.
[Capture manifest](captures-ts-migration-notice-import-sync-2026-10-18.json).
The earlier captures and records remain unchanged.

### assets/ts-migration-notice-desktop-import-sync.jpg

- Page: `/docs/new-in-0.12.html`, scroll 0, 0; desktop navigation visible.
- Viewport and crop: 1280 × 720 CSS px, DPR 1; 1280 × 720 image pixels.
- State: the notice now starts with import and sync guidance for new Target
  Scheduler databases. All three paragraphs are visible. Dark theme.
- Method: Codex in-app browser viewport screenshot, unchanged JPEG bytes.
  Exact browser version was not recorded. No app, account or catalog state.
- Reshoot: serve the recorded source, open the page, set the viewport and
  capture from the top. Reset the viewport afterwards.

### assets/ts-migration-notice-mobile-import-sync.jpg

- Same page and content; phone navigation collapsed.
- Viewport and crop: 390 × 844 CSS px, DPR 1; 390 × 844 image pixels.
- Scroll: x=0, y=418. Clicking the final notice paragraph brought it into
  view. All notice text is visible below the fixed header; no horizontal overflow.
- Method: as above. Reshoot with this phone viewport and scroll, then reset it.

## Live follow-up — October 18, 2026

These four images use the updated, signed-in UI at
`https://psf-guard.atpn.co`. The browser showed the separate WBPP color cards
and the new Server information dialog before capture. Server information
reported **0.12.0**, and the page's frontend build stamp was
`d0d649b7c615f7f7`. The deployed Git commit is unknown; the build stamp is not
a Git commit. The user reported that the server was up to date. No short color
composition was active during this pass, so its new queue text was not captured.

Shared environment: macOS 27.0.1, Chrome 155.0.8059.82, English (`en-US`),
America/Los_Angeles, dark app theme. Viewport **1744 × 1142 CSS px**, effective
DPR **1.7999999523162842**, browser zoom **90%**, visual viewport scale 1.
Chrome's layout metrics confirmed the zoom. No viewport override was used.

Method: Chrome `Page.captureScreenshot`, JPEG quality 95, `fromSurface: true`,
`captureBeyondViewport: false`, clip scale 1. CDP clips below are 0.9 times the
CSS crops. Files preserve the returned JPEG bytes without resizing, image
editing, annotations or compositing. The cursor is absent. The
[capture manifest](captures-live-followup-2026-10-18.json) records exact times,
dimensions, hashes, crops and observed state.

No stack build, processing run, export, transfer or activation was started.
No grades, catalog settings or saved plans changed. Card size changed through
URL state only. The only page-text changes were the server path redactions
described below; the original text was restored before the dialog closed.

### assets/server-information.jpg

#### 2026-10-18 18:44 PDT — initial capture

- **File:** 1412 × 1412 px, JPEG; SHA-256
  `07a2008af17586edb540c2418f6991836b17d8bcdbfdf69fb3591fcde513793e`.
- **Used by:** `docs/configuration.html#server-information`; the left image
  in the pair shows the version, cache folder and database fields.
- **Build/environment:** shared environment above.
- **Source/URL:** Server information for all five configured catalogs, opened
  over `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=20&target=26`.
- **Observed state:** version 0.12.0; cache folder `./cache`; Databases (5).
  The first two entries are starfront-redcat61 (`db-49b9f973`) and
  starfront-ultracat131 (`db-93617230`); the start of askar107phq is below them.
  Database ID, Database file and Image folders have separate labels.
- **Preparation/reshoot:** open the URL, dismiss What's new if it appears
  without checking Don't show again, then Menu → Server information. Wait for
  both requests. Start with the dialog body at scrollTop 0. Redact private
  server mount prefixes in the capture tab only, keeping the database IDs,
  relative folders and filenames. Restore the original text after capture.
- **Composition:** CSS crop `(480, 179, 785, 785)`; CDP clip
  `(432, 161.1, 706.5, 706.5)`. The mount prefix in all 20 Database file and
  Image folders values was replaced with `[server path hidden]` before capture;
  the unchanged suffixes still wrap naturally. Cache folder was unchanged.
- **Verification:** inspected the saved image. Title, close button, all top
  fields, two database entries and Done are complete. Paths are redacted;
  credentials, personal home paths and site coordinates are absent.

### assets/server-information-scroll.jpg

#### 2026-10-18 18:44 PDT — initial capture

- **File:** 1412 × 1412 px, JPEG; SHA-256
  `c3e93ec5fd4a0229c527597bdccef32950edc90a2e9be73cb759b0219ea40e62`.
- **Used by:** `docs/configuration.html#server-information`; the right image
  shows the fixed heading and Done after scrolling.
- **Build, source and URL:** same dialog and environment as the preceding image.
- **UI state:** Server details focused, Page Down pressed. Body scrollTop
  **717.2222290039062 CSS px**, clientHeight 656, scrollHeight 1373. The end of
  askar107phq's entry and the c925-scheduler (`db-d6eaaf55`) and ultra cat
  (`db-e075b4ec`) entries are visible. The title, close button and Done stay in place.
- **Preparation/reshoot:** follow the previous entry, then focus Server details
  and press Page Down. Wait for scrolling to stop before measuring and capturing.
  Redact paths as above; restore the text, then close with Done. Future font or
  path changes can alter the final scroll offset, so recheck the visible entries.
- **Composition:** same CSS crop and CDP clip as the preceding image. Same
  browser-only path-prefix redaction; no bitmap edits.
- **Verification:** inspected the saved image. The last two database names and
  fields are readable, and both close controls remain visible. The focus ring
  belongs to Server details; no database entry was selected or changed.

### assets/wbpp-color-card.jpg

#### 2026-10-18 18:45 PDT — initial capture

- **File:** 2036 × 1336 px, JPEG; SHA-256
  `9453923682cc85e6afac58641565e752af977338c700f1a3124e11aafdcb9bea`.
- **Used by:** `docs/stacking.html#wbpp-color` and `docs/wbpp.html#stacks`;
  separate WBPP and PSF Guard RGB cards with sub-exposure labels.
- **Build/environment:** shared environment above.
- **Source:** askar107phq (`db-a01c581c`), project 20 Heart and Soul, target 26
  Heart and Soul Nebula. WBPP run basename
  `Heart_and_Soul_Nebula-20261018-185244`; the R/G/B masters have names matching
  `masterLight_BIN-1_6248x4176_EXPOSURE-10.00s_FILTER-{R,G,B}_mono_autocrop.xisf`.
- **URL:** https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=20&target=26&cardsize=550
- **UI state:** Separate exposure groups on; Accepted only off; card size
  550 px. The first row contains RGB 10 s and RGB WBPP. Both use Keep blank
  edges, background subtraction, deconvolution off, RC-Astro off, color
  calibration on, one stretch per input and no RGB output stages.
- **Observed state:** both cards completed, 24/24 steps. The PSF Guard preview
  is **Out of date**, with 291 integrated inputs, 49 m, and its saved calibration
  result of 308 stars, R ×1.32 and B ×0.99. The WBPP preview shows R/G/B
  `(WBPP, 10 s)` and **Not color calibrated: reference frame not plate solved**.
  The WBPP input frame count is not shown; do not infer it from the other card.
- **Preparation/reshoot:** open the URL and wait for both preview images.
  Set Card size to 550 through the range control if needed. Keep the processing
  editors collapsed. Do not Build, Rebuild, Apply processing or solve a reference
  merely to reproduce the image. Preserve and caption any current warnings.
- **Composition:** CSS crop `(306, 365, 1132, 743)`; CDP clip
  `(275.4, 328.5, 1018.8, 668.7)`. It includes the two cards from their headers
  through source labels and Masters. ScrollTop was not recorded; remeasure card
  positions on reshoot. No redactions or bitmap edits.
- **Verification:** inspected the saved image. Both badges, previews, warning
  messages, source labels and Masters buttons are complete. This is a UI example,
  not a comparison of two equally calibrated, current processing results.

### assets/stack-copy-channel-processing.jpg

#### 2026-10-18 18:52 PDT — initial capture

- **File:** 1004 × 324 px, JPEG; SHA-256
  `37f23d0852e02c63c598b36d03b98de8cf74fc3c395a4a246fb7d65016ee36ac`.
- **Used by:** `docs/stacking.html#channel-processing`; the copy control and
  its description of what each channel card supplies.
- **Build/environment:** shared environment above.
- **Source/URL:** starfront-redcat61 (`db-49b9f973`), project/target 5 Sh2 119;
  https://psf-guard.atpn.co/#/stacks?db=db-49b9f973&project=5&target=5&cardsize=550
- **UI and observed state:** existing HOO 600 s color composition with its
  Processing stack expanded. Summary: BG subtract, DC off, RC-Astro 4, Hα 1,
  OIII 1, RGB 0. The helper lists BlurXTerminator and NoiseXTerminator for both
  channels. Both channel cards show RC-Astro ×2 applied to the previous stack.
  This is the state **before copying**; it does not demonstrate different
  channel settings or a newly applied result.
- **Preparation/reshoot:** open the URL, expand the HOO card's Processing stack,
  and bring Channel cards into view. Read the helper to verify the current
  channel choices. The capture used keyboard focus/Tab to bring the control
  into view. Do not click the copy, Apply, reset or setup controls. Close the
  disclosure afterward. No processing parameters changed in this capture.
- **Composition:** CSS crop `(310, 494, 558, 181)`; CDP clip
  `(279, 444.6, 502.2, 162.9)`. App-main scrollTop 386.6666870117187 CSS px.
  The crop includes Processing stack, Setups and Channel cards. No redactions
  or bitmap edits.
- **Verification:** inspected the saved image. The button label and complete
  per-channel mapping are readable. The caption states that copying and
  processing were not performed.

### Shared environment — October 23, 2026

- **Build:** signed-in Chrome at `https://psf-guard.atpn.co` after the user
  confirmed the server update. Server Information reports **0.12.2**; the
  new channel-card and combined-color controls are present. Frontend script:
  `/assets/index-CLubH4_H.js`. Deployed commit and frontend/backend match are
  unknown. These are not verified 0.12.3 release-build captures.
- **Environment:** macOS, Chrome (exact versions not recorded); dark theme,
  English UI, displayed local time America/Los_Angeles. Viewport 1744 × 1142
  CSS px; device pixel ratio 1.8; browser zoom 90%, read from CDP layout metrics.
- **Source for all four shots:** `starfront-ultracat131`, database
  `db-93617230`, SNR G132, project 6, target 6. Settings are server-wide.
- **URL:** `https://psf-guard.atpn.co/#/stacks?db=db-93617230&project=6&target=6&cardsize=1200`
- **Capture method:** Chrome `Page.captureScreenshot`, JPEG quality 95,
  `fromSurface: true`, `captureBeyondViewport: false`, clip scale 1. Rectangles
  below use CDP DIP. No resizing, annotations or redactions were applied.
- **Preparation:** read-only inspection of existing state. No saved settings,
  grades, catalogs or jobs were changed. Existing processing continued during
  capture, so previews and queue counts may differ between images.

### assets/stack-channel-processing-0123.jpg

#### 2026-10-23 21:16 UTC — initial capture

- **File:** SHA-256 `99b744eb0421b5b0b5cf0e81251dae3b9a9de0dd5165b3a8c5c6a93589b8759a`; 2158 × 126 pixels; JPEG.
- **Used by:** `docs/stacking.html#channel-processing`.
- **Build, environment, source and URL:** October 23 shared environment above.
- **UI and observed state:** Processing stack expanded on the existing SHO preview; From each channel card selected. Hα and OIII list BXT; SII lists BXT and NXT. The preview used 385 inputs, 64 h 10 m. Source channels later changed while existing background work ran.
- **Preparation and reshoot steps:** Open the URL, find the SHO preview, expand Processing stack, and scroll to Deconvolution and RC-Astro. Do not change the selection or start a build.
- **Composition:** CDP DIP x=245.5, y=596.5, width=1079, height=63. Control strip only; no pointer or private paths.
- **Verification:** inspected the saved image for readable controls, complete
  labels and private data. Observations describe this capture only. Recheck
  the build and current values before a reshoot.

### assets/stack-color-rc-astro-0123.jpg

#### 2026-10-23 21:18 UTC — initial capture

- **File:** SHA-256 `47289c9b9312fb823b32b206d26e80172b80dd0574c5756dc38e8b019244a580`; 2138 × 642 pixels; JPEG.
- **Used by:** `docs/stacking.html#combined-rc-astro`.
- **Build, environment, source and URL:** October 23 shared environment above.
- **UI and observed state:** Existing SHO preview with combined BlurXTerminator and NoiseXTerminator enabled. Correct only and Automatic PSF checked; sharpen stars, halos, PSF diameter and sharpen nonstellar all 0. BXT model 5, RC-Astro 2.6.6, CPU. NXT denoise values 0.9, HF/LF scale 5, iterations 2; both tile overlaps 0.2. These are saved choices, not the defaults for a new preview.
- **Preparation and reshoot steps:** Open the URL, expand the SHO Processing stack and RC-Astro on the color channels together. Scroll until the controls, explanation and Processed color channels FITS link fit. Do not change tools or run processing.
- **Composition:** CDP DIP x=250.3594, y=479.5859, width=1069.2813, height=321.0234. Full tool section and download link; no pointer or private paths.
- **Verification:** inspected the saved image for readable controls, complete
  labels and private data. Observations describe this capture only. Recheck
  the build and current values before a reshoot.

### assets/settings-stacking-0123.jpg

#### 2026-10-23 21:21 UTC — initial capture

- **File:** SHA-256 `99efed7abbcbe0c24b17563110ac2be20f57068d93b0ec083c564d3bde5a9cea`; 1780 × 920 pixels; JPEG.
- **Used by:** `docs/stacking.html#method`.
- **Build, environment, source and URL:** October 23 shared environment above.
- **UI and observed state:** Settings → Stacking. Recommended preset, By noise, Chosen by Seiza, orientation margin 1°, Quadratic registration. The crop includes the four relevant groups. The deployed Final pass help still said three more reads; that stale sentence is outside the crop and corrected in the release PR.
- **Preparation and reshoot steps:** Open Menu → Settings → Stacking. Scroll the settings panel down about 489 CSS px so Frame weights, Reference frame, Orientation group margin and Registration fit. Close with Done without changing values.
- **Composition:** CDP DIP x=214.2, y=167.4, width=890.1, height=460.8. No pointer or private paths; pageY=0.
- **Verification:** inspected the saved image for readable controls, complete
  labels and private data. Observations describe this capture only. Recheck
  the build and current values before a reshoot.

### assets/header-jobs-0123.jpg

#### 2026-10-23 21:21 UTC — initial capture

- **File:** SHA-256 `a6ff45b4654d6b56a5425d0ce8d75be7da8c0ace7b9ecff0dfdd3a14052bd132`; 746 × 856 pixels; JPEG.
- **Used by:** `docs/storage.html#jobs`.
- **Build, environment, source and URL:** October 23 shared environment above.
- **UI and observed state:** Automatic group only: 1 running and 4 queued. BlurXTerminator on SNR G132 HA was 62%, started 02:18 PM. SHO, FORAXX-SHO and RGB compositions were queued, followed by SII BXT + NXT. The last row extends below the scrollable panel. No user-started or paused jobs were present; this does not demonstrate both priority groups.
- **Preparation and reshoot steps:** Open the jobs chip while suitable work already runs. Capture the Automatic group without stopping, moving, pausing or starting work. Counts and progress will differ on a later capture.
- **Composition:** CDP DIP x=1027.1109, y=49.9625, width=373.9500, height=428.6610. Cropped job popover; no pointer or private paths.
- **Verification:** inspected the saved image for readable controls, complete
  labels and private data. Observations describe this capture only. Recheck
  the build and current values before a reshoot.

### assets/library-delete-project-0123.jpg

#### 2026-10-23 21:24 UTC — initial capture

- **File:** SHA-256 `39a047c350143b30df066f3766252601c574a815c2ee1cb035b4da6a5401b2ca`; 994 × 844 pixels; JPEG.
- **Used by:** `docs/grader.html#project-removal`.
- **Build, environment and source:** October 23 shared environment above;
  SNR G132, database `db-93617230`, project 6, target 6.
- **URL:** `https://psf-guard.atpn.co/#/?db=db-93617230&project=6&target=6&cardsize=1200`
- **UI and observed state:** 1 target, 8 exposure plans, 828 frames (642 accepted, 79 rejected, 107 pending). Active project linked to the SNR G132 plan. Confirmation field blank and Delete project disabled.
- **Preparation and reshoot steps:** Expand SNR G132 in Library, click Edit project, then Delete project.... Wait for the preview. Leave confirmation blank, capture, then Cancel the preview and project editor. Do not submit deletion.
- **Composition:** complete dialog, CDP DIP x=536.1031, y=302.5485, width=497.7938, height=422.9032, scale 1.
  No resizing, annotations, pointer or redactions. No private paths appear.
- **Verification:** inspected the saved image; labels and consequences are
  readable. Closed the preview without applying it. No catalog records changed.

### assets/library-move-target-0123.jpg

#### 2026-10-23 21:25 UTC — initial capture

- **File:** SHA-256 `683e49bd56257bbcb2f0145e592b8b9f9f910d9a7c99167e8f79f2a4a3e83448`; 994 × 1254 pixels; JPEG.
- **Used by:** `docs/importing.html#move-target`.
- **Build, environment and source:** October 23 shared environment above;
  SNR G132, database `db-93617230`, project 6, target 6.
- **URL:** `https://psf-guard.atpn.co/#/?db=db-93617230&project=6&target=6&cardsize=1200`
- **UI and observed state:** 828 exposures and 8 exposure plans would move to a new Inactive project. The current Planning plan would stop managing the target; its next activation could recreate the panel. The destination name was a temporary preview input, not a created project.
- **Preparation and reshoot steps:** Expand SNR G132 in Library, click Edit beside its target, then Move to another project.... Choose New project..., enter SNR G132 follow-up, and click Preview move. Capture, then Cancel; never click Apply move. Confirm the dialog closed.
- **Composition:** complete dialog, CDP DIP x=536.1031, y=200.0719, width=497.7938, height=627.8485, scale 1.
  No resizing, annotations, pointer or redactions. No private paths appear.
- **Verification:** inspected the saved image; labels and consequences are
  readable. Closed the preview without applying it. No catalog records changed.

## 0.13 release preparation — November 1, 2026

These are exact copies of existing recorded artifacts, not new Chrome captures.
[Reuse manifest](reused-013.json) lists source paths, source commit and SHA-256.
The files were visually inspected before reuse and were not resized or edited.

### settings-overview-013.png

- Source: PSF Guard `docs/images/rig-database-settings/rig-databases-desktop.png`
  as stored at main `5d7102fc`. Original capture: October 27, 2026.
- Build: implementation `2b86e78a0ad0b33b576918d761db66f5b8542fa3`;
  fresh fixture backend `775ef6a8ed3e6ef1109de2c34b425792b6bc6278`, reporting
  0.12.3. This shows features prepared for 0.13, not a tagged 0.13 binary.
- State: shared Settings Overview, disposable C925 and Ultra Cat databases.
  Planning availability is stubbed off; processing and database APIs use
  the real backend. No live catalogs or acquisition client.
- Environment/crop: macOS, Playwright Chromium, dark theme, 1280 × 900 CSS px,
  full viewport, output 1280 × 900. No cropping or pixel edits.
- Complete source record: [fixture captures](settings-fixture-captures-013.json),
  including backend/frontend hashes, timestamp and PNG hash.
- Reshoot: build matching frontend/backend and run
  `static/e2e/rig-database-navigation.spec.ts` through the main repo's
  `scripts/e2e-local.mjs`, one run at a time, using disposable fixtures.
  Follow `docs/images/rig-database-settings/README.md` for companion views.

### release-013-sho-rgb-stars.jpg

- Source: PSF Guard `docs/examples/heart-and-soul/images/sho-rgb-stars.jpg`
  as stored at main `5d7102fc`; processing build `50e2d76f`.
- This is a generated astronomy example, not a screenshot. Output 1600 ×
  1015 pixels; exact copy, with no further crop or resize for the site.
- Inputs: four existing panel stacks per filter, mean-binned 4× per axis
  with matching FITS/WCS changes, integrated on an expanded canvas with local
  background normalization. Across R/G/B/HA/OIII/SII: 1,243 accepted source
  exposures, 45 h 35 min. Narrowband sources calibrated, RGB uncalibrated.
- Processing: balanced SHO, RGB stars, paired star stretch; automatic
  background extraction; Auto MTF target median 0.2, shadows clip −2.8;
  inscribed common-coverage crop. SXT through licensed RC-Astro CLI 2.6.10;
  no BXT or NXT. Gaia calibration skipped: no fresh reference solve.
- Seiza 0.44.0 / stacking 0.51.0. Isolated tracked-job fixture; no source
  catalog or original panel stacks modified. The [example manifest](mosaic-examples-013.json)
  preserves source jobs, calibration, requests and checksums.
- Reproduce using the main repo's Heart and Soul example workflow and
  recorded inputs. Do not describe it as an unbinned or Gaia-calibrated result,
  a seam-free reference, or a measured continuum-subtraction example.

No fresh Chrome captures were taken in this preparation pass: after access
was enabled, computer use failed with a native-pipe startup error and no
Chrome browser connection was available. Planned replacements remain in
SCREENSHOT-PLAN.md until a capture agent records their actual state.

## 0.13 Chrome captures — November 1, 2026

Twenty genuine browser captures were taken on the existing server at
`https://psf-guard.atpn.co/`. Server information reported **0.13.0**; the
frontend meta build was **81e04f9707fc9166**. The deployed commit was not
available. Chrome reported version 155 on macOS; dark theme was in use.
Browser zoom was not independently recorded. Desktop viewport and DPR
changed when a fresh tab was needed; each entry below records the actual
viewport. Phone emulation was reset afterward.

Captures use Chrome `Page.captureScreenshot`, PNG, `scale: 1`, with the
listed CSS crop. No resizing, retouching or compositing was applied.
[Machine-readable manifest](captures-release-013-2026-11-01.json) records
timestamps, URLs, source states, dimensions and SHA-256 checksums. Earlier
entries for replaced images remain historical records.

No live settings, grades or catalog contents were changed. No import, build,
solve, scan, transfer, catalog install or backup was started. Inspector Value
was turned off again; temporary card size returned to Fit. The server had no
remote worker tokens and no active stack build during this pass.

### `settings-gpu-013.png`

- Source: `https://psf-guard.atpn.co/`
- Captured: `2026-11-02T00:48:11.409Z`; viewport 1522 × 947 CSS px, DPR 2.
- Crop: x=244, y=76, width=1044, height=810 CSS px; output 2088 × 1620 pixels.
- State: Performance > GPU. Use the GPU and all five passes on; Frames at once 3; Log GPU timings off. No settings changed. This page does not show a detected device or prove GPU use.
- SHA-256: `e6773d6e66425aaef90e58c3f46de7ab81ad7331431aa87d0d33670ebda72c95`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `workers-dispatch-013.png`

- Source: `https://psf-guard.atpn.co/`
- Captured: `2026-11-02T00:50:45.332Z`; viewport 1522 × 947 CSS px, DPR 2.
- Crop: x=244, y=76, width=884, height=842 CSS px; output 1768 × 1684 pixels.
- State: Workers for this server. Only This server connected; no remote worker tokens. RC-Astro Workers first; Stack builds This server only. No changes.
- SHA-256: `69b9ee0bb66c82463ed7376aaf959214406379e8f22828ede45e79f8dd1c861b`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-memory-013.png`

- Source: `https://psf-guard.atpn.co/`
- Captured: `2026-11-02T00:50:56.459Z`; viewport 1522 × 947 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=526 CSS px; output 2096 × 1052 pixels.
- State: CPU & memory. Interactive 75%, Background 70%, Processing memory 70%, 31.6 of 45.1 GiB available. Sliders not touched.
- SHA-256: `b88021a73b7387728abe5ba48ea70fda581c21d59d5606d941392c175549b8a4`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `stack-inspector-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-e075b4ec&project=4&target=4&current=561&cardsize=600`
- Captured: `2026-11-02T00:51:53.011Z`; viewport 1522 × 947 CSS px, DPR 2.
- Crop: x=0, y=0, width=1522, height=947 CSS px; output 3044 × 1894 pixels.
- State: California Nebula RGB 60 s; db-e075b4ec/project4/target4. Cached color ec7f6e2dd7899e1cd02e9e087ae47bc32d6e4e6eeda431734b6740a24b7d60db. 120 inputs, 2h, 9576x6388 at 12%. Value on; RA/Dec off; Nearby catalog only, no pixel solve. Pointer CSS670,450 = x5419 y2689; R0.36816 G0.26312 B0.19877. No build/solve started.
- SHA-256: `af0fe8dd6225ae6937baf2924f708ea89aa426783b6e8050a95a9db1b28e7254`
- Repeat: open the recorded project and mosaic/target scope. Use the completed card identified above; open only its inspection or processing disclosures, or scroll to the recorded coverage plot. Recheck cached status and counts before capturing. For the inspector, turn on Value, position the pointer as recorded, then turn Value off again.

### `stack-integrated-mosaic-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1&cardsize=600`
- Captured: `2026-11-02T00:56:21.873Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=0, y=0, width=1466, height=997 CSS px; output 2932 × 1994 pixels.
- State: Heart Mosaic, askar107phq db-a01c581c project21 mosaic=1; 4 panels. Completed RGB 10s (720 inputs/2h,1001 calibration stars) and cached SHO300s with RGB10s stars (1243 inputs/45h35m,999 calibration stars). HA163,OIII180,SII180,R/G/B240each. Keep blank edges; automaticSHO,automatic stars resolvedRGB. UI reports cached47/45steps. No rebuild/solve requested.
- SHA-256: `205ab50432e239ef412432f5c88438183a6cf4f0a1f176cb4092fa3bb83aa4b6`
- Repeat: open the recorded project and mosaic/target scope. Use the completed card identified above; open only its inspection or processing disclosures, or scroll to the recorded coverage plot. Recheck cached status and counts before capturing. For the inspector, turn on Value, position the pointer as recorded, then turn Value off again.

### `stack-color-pipeline-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1&cardsize=600`
- Captured: `2026-11-02T00:56:37.848Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=766, y=244, width=612, height=733 CSS px; output 1224 × 1466 pixels.
- State: Heart Mosaic SHO300s completed cached color, Applied settings. Five numbered steps, Combine and restore stars expanded. Automatic resolvesRGB stars; Gaia on before SXT; Star Stretch5, RGB reduction0. No edits applied.
- SHA-256: `2560b9876c4e3ce1c029d1e871eebfdf2d65ac6bd4b879536cf65331abae7744`
- Repeat: open the recorded project and mosaic/target scope. Use the completed card identified above; open only its inspection or processing disclosures, or scroll to the recorded coverage plot. Recheck cached status and counts before capturing. For the inspector, turn on Value, position the pointer as recorded, then turn Value off again.

### `stack-mosaic-snr-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1&cardsize=600`
- Captured: `2026-11-02T00:56:52.002Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=153, y=420, width=600, height=539 CSS px; output 1200 × 1078 pixels.
- State: Heart Mosaic HA300s mosaic. 169/169 processed,163 integrated,6 stack rejects,18 quality excluded,13h35m. Canvas96.1%,mean48.1 frames per covered pixel. Reference-first capture;8 checkpoints; no square-root forecast. Calibration applied:0bias,3dark,0dark-flat,0flat. Cached; no build started.
- SHA-256: `ff16c518851a8cd00cb5b6cd7cefa570cbe37645734c9146cb0d3282d729f01e`
- Repeat: open the recorded project and mosaic/target scope. Use the completed card identified above; open only its inspection or processing disclosures, or scroll to the recorded coverage plot. Recheck cached status and counts before capturing. For the inspector, turn on Value, position the pointer as recorded, then turn Value off again.

### `stack-mosaic-panels-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1&cardsize=600`
- Captured: `2026-11-02T00:57:22.353Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=32, y=92, width=1458, height=690 CSS px; output 2916 × 1380 pixels.
- State: Heart Mosaic four panel coverage. Latest separate panel stacks and sky positions from existing plate solves, north up. This is coverage, not the integrated canvas.
- SHA-256: `6f1ed324e96ef05a8bcd4d4e3f0c3f04728ef13e274dc07951d5d175debd9db5`
- Repeat: open the recorded project and mosaic/target scope. Use the completed card identified above; open only its inspection or processing disclosures, or scroll to the recorded coverage plot. Recheck cached status and counts before capturing. For the inspector, turn on Value, position the pointer as recorded, then turn Value off again.

### `settings-import-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:57:40.166Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=0, y=0, width=1522, height=574 CSS px; output 3044 × 1148 pixels.
- State: Settings > ultra cat > Import. Saved Scan rules collapsed, automatic import off, Save disabled. No preview/import started.
- SHA-256: `539e3d9313a61ce324221b90eaca5d3f7bdb5df00f760073cc3d8624d94083e0`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-phone-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:57:52.659Z`; viewport 390 × 844 CSS px, DPR 1.
- Crop: x=0, y=0, width=390, height=844 CSS px; output 390 × 844 pixels.
- State: Phone viewport390x844. Settings section selected ultra cat / Import; saved scan rules collapsed, automatic importoff,Save disabled. No edits.
- SHA-256: `36feb9de9d97b04a1f1873d9883023fbd26d60c3f0f281e1c6dd95855bef6ff5`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-overrides-013.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:58:08.892Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=260, y=29, width=1010, height=784 CSS px; output 2020 × 1568 pixels.
- State: Review > Grading & display > Quality analysis. Global both Off. ultra cat overrides Analyze new frames On and calibrated-copy measurement Off. Both are explicit overrides; no inherited field in this example. Save disabled. No settings or jobs changed.
- SHA-256: `5d12aff8870682e74f0adf1bd28d9e0e16b09f661070fc7133ed4b98fab2e105`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-storage-disk-use.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:58:49.633Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=727 CSS px; output 2096 × 1454 pixels.
- State: Storage & backups > Folders & limits, Disk use and Limits. Volume70%,separate limitsoff,WBPP90%. Saved values unchanged. WBPP retention shown in companion folders capture.
- SHA-256: `c0edf6ae70ae535bbc0867d9ba1c7ac35842b71f1982a3515ab306d4d56d9899`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-storage-folders.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:59:05.657Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=260, y=135, width=1012, height=839 CSS px; output 2024 × 1678 pixels.
- State: Folders and WBPP retention. Config-controlled cache; dedicated stack,master,WBPP paths. Intermediates7days,masters90days,keepforeveroff. Save storage settings disabled,0WBPP runs. No changes or cleanup.
- SHA-256: `90a237b030a71be100cdf5cb8ebe796f3caaf828f3377d42e33e83de07601e20`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-stack-previews.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T00:59:29.789Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=232, width=1048, height=756 CSS px; output 2096 × 1512 pixels.
- State: Processing > Stacking > Stack previews. Automatic refresh on,5minarrival,15mingrade,missingchannels on,oldchannels on,reapply on. Saved server choices, no toggles.
- SHA-256: `5ffd6ebeef4d774efc1351f5930c7d07d3109190bd1f4733e88c72d8a43590a4`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-calibration.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:00:18.235Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=0, y=80, width=1295, height=728 CSS px; output 2590 × 1456 pixels.
- State: Processing > Calibration > Matching. External masters Whenever one matches; External flat masters at another gain Off. Blank numeric inputs show defaults2deg,1mm,3C,24h. No settings changed.
- SHA-256: `2a1d20352cc608fef64de38e0d6cc56cf2cd75a0b7b9ea8057e1aa40ff3ecd42`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-pixinsight.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:00:48.685Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=482 CSS px; output 2096 × 964 pixels.
- State: Exports & integrations > PixInsight. WBPP3.1.1 configured at/opt/PixInsight/bin/PixInsight.sh,headless xvfb-run,WBPPfolder/mnt/barium/astrobin/_PsfGuard/wbpp,6.3TiBfree. Save disabled; no Check again or build.
- SHA-256: `579c54e3d9b9a9f4f9f7f6086d5010a38b7596a1c7695fbb36e0b6a042ca23af`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-backups.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:00:58.130Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=500 CSS px; output 2096 × 1000 pixels.
- State: Storage & backups > Backups > Back up now. Settings and catalogs selected,about890.4MB. Download destination blank; Include secrets disabled. No backup started.
- SHA-256: `be804edcac720159b0c1d1e2f3d7543586b85eb27b2b4ae847b68d32af512b89`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-catalogs.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:01:08.140Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=558 CSS px; output 2096 × 1116 pixels.
- State: Reference catalogs. Overlays,hinted solve,blind solve,color calibration ready. Gaia454MiB installed; Blind solving recommended selected. No install/update/validate.
- SHA-256: `7529cfe92bc7ab9edc56a60ceb4121bb0ed0bedd643e33bd90056b7f8887020c`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-autoimport-scan-rules.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:01:16.583Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=244, y=76, width=1048, height=882 CSS px; output 2096 × 1764 pixels.
- State: ultra cat Import. Scan rules expanded. Exclude and Include only empty (examples are placeholders); RequireLIGHToff,targetnameoff,positionon,minexposureblank,automaticimportoff,Save disabled. No edits.
- SHA-256: `a32f4e87bd4fa06c0f7e714d625aefb876aae05c57b22abeffe41fc2c7c5ba34`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

### `settings-database-options.png`

- Source: `https://psf-guard.atpn.co/#/stacks?db=db-a01c581c&project=21&mosaic=1`
- Captured: `2026-11-02T01:01:25.956Z`; viewport 1522 × 1003 CSS px, DPR 2.
- Crop: x=0, y=0, width=1522, height=514 CSS px; output 3044 × 1028 pixels.
- State: ultra cat Database & files. Database and three image folders; links to Import,Quality analysis,Calibrated-copy pairing;2944calibrationframes2326masters. No maintenance action. This deployed page has no Merge renamed lights button.
- SHA-256: `f1d23ccaf672b03ad13c4435e7c88465788b09b80273b8fffcc083a166a342c5`
- Repeat: open Menu → Settings and the page identified above. For database pages, expand ultra cat first. Scroll to the recorded section and open only the named disclosure. Preserve the saved values. For the phone image, use a 390 × 844 CSS viewport and reset it afterward.

## 0.13 worker setup — November 1, 2026

The user authorized registering this Mac, creating and saving its worker token,
and starting the menu-bar worker. The token is absent from these files and
records. Server dispatch policies were unchanged. No processing job was
started to stage the captures. The native app was built locally from 5d7102fc
and installed in the user’s Applications folder. Opening the app also opened
its existing local catalog and ran its normal startup background work.

### workers-connected-013.png

- **Captured at:** 2026-11-02T02:25:08.217Z
- **Source:** https://psf-guard.atpn.co/
- **Pixel dimensions:** [1768, 1784]
- **Viewport css:** [1522, 1003]
- **Device pixel ratio:** 2
- **Clip css:** {"x": 244, "y": 76, "width": 884, "height": 892}
- **Browser:** Chrome 155
- **Browser zoom:** not independently recorded
- **Server version:** 0.13.0
- **Frontend build:** 81e04f9707fc9166
- **Deployed commit:** unknown
- **Method:** Chrome Page.captureScreenshot, PNG, scale 1; no resizing or pixel edits
- **State:** Mac desktop connected; RC-Astro BlurXTerminator, NoiseXTerminator and StarXTerminator 2.6.10; Stack builds (Seiza stacking 0.51.0) as reported by the UI; PSF Guard 0.13.0, 16 threads, one task at a time. Files transfer through the server. RC-Astro Workers first; stack builds This server only. No processing task was started for verification.
- **Repeat:** Open Settings > Performance > Workers on the remote server. Confirm the Mac worker is connected. Dismiss the one-time token display before capture. Capture connections and both dispatch policies.
- **Os:** macOS 27.0.1
- **Theme:** dark
- **Sha256:** 529e6e0b89a9205891845df0ade6b77f5e553a1280ede66903fd4ab51632755a

### worker-desktop-013.jpg

- **Captured at:** 2026-11-02T02:25:33.222Z
- **Source:** Native PSF Guard.app, tauri://localhost
- **Pixel dimensions:** [2400, 1600]
- **Window points:** [1200, 800]
- **Display scale:** 2
- **Ui zoom percent:** 80
- **App version:** 0.13.0
- **Source commit:** 5d7102fc
- **Build:** Local cargo tauri build --debug --bundles app; ad-hoc signed
- **Method:** Native app screenshot API, original JPEG bytes; full window, no cropping, resizing or pixel edits
- **State:** Worker on this computer connected to https://psf-guard.atpn.co as Mac desktop. Stack builds and RC-Astro tools enabled, one concurrent task, Start worker at login off, Task files collapsed (default transfers). Worker token field is empty with Saved token placeholder. Pause, Restart and Stop controls visible; Save disabled. UI zoom restored to 100% after capture.
- **Repeat:** Open the native app, temporarily set UI zoom to 80%, then Settings > Performance > Workers. Confirm the saved token input is blank and the worker is connected. Capture the full window. Restore UI zoom to 100%.
- **Os:** macOS 27.0.1
- **Theme:** dark
- **Sha256:** 365f36de81e5778984e5e6bff5f889ef6fe802d7bc423298f93e6c5459d6ff03

## 0.13 Chrome captures — November 4, 2026

Twelve captures now illustrate Rigs Live, site groups, the Moon in night schedules,
forecasts, star measurements, detection and scoring settings, Visibility and an
already-running live stack. The server reported **0.13.0** and showed the new
site-group and per-filter Moon controls from app PR #1057. The deployed commit
and frontend asset were not readable; this version label does not prove a
published 0.13 release.

Chrome 156.0.8078.80 on macOS 27.0.1, dark theme, 90% browser zoom,
America/Los_Angeles time. Native window captures were 3956 × 2570 pixels.
The browser tab API failed, so CSS viewport and effective device pixel ratio
are unknown. Native Chrome controls supplied the captures. Images retain their
original cropped resolution; JPEG crops use quality 95. The redacted Nights
image uses lossless PNG. No browser chrome or exact site coordinates appear.

The Sites crop excludes all location fields. Nights also covers rounded site
coordinates with opaque rectangles. The image-generation editor changed other
text, so its result was rejected. Native CoreGraphics applied the final masks;
a pixel comparison against the same native-decoded source found no changes
outside the masks. Original and rejected images are not committed. Reshoots
must repeat the privacy check and masks before staging.

No live settings, catalog records, grades or plans were saved; no imports, scans
or processing jobs were started. The Iris Nebula stack was already rebuilding
automatically. Framing canvas zoom changed only the view.

The [manifest](captures-release-013-2026-11-04.json) records exact timestamps,
URLs, crop rectangles, dimensions, hashes and reshoot steps without storing
site coordinates. The native Chrome window became unavailable before the two
older color-processing reshoots. Those remain pending, along with disposable
night-edit/profile-import examples, a genuine continuum report and the older
state-dependent backlog. The partial Sequence capture did not show all required
chart state and was not published.

### rigs-live-013.jpg

- **Captured:** 2026-11-04T18:33:32.663204+00:00.
- **State:** Rigs > Live. Five rigs, all Never seen / No report yet. Tonight links are visible; this does not demonstrate an online rig.
- **Reshoot:** Open Rigs > Live; keep all rig rows visible.
- **File:** 2580 × 685 pixels; SHA-256 `4a49b2743b7e335fd96dbda9ee42530669a9a26532a480f4f0571e78d7b5b368`.

### rigs-nights-013.png

- **Captured:** 2026-11-04T18:33:46.588166+00:00.
- **State:** Five rigs; two nearby-site groups; From 11/04/2026, seven nights, columns November 3–9 because capture was before local noon. Updated 10:32 AM. Shared Cloud · Moon rows use saved Open-Meteo forecasts.
- **Reshoot:** Open Rigs > Nights. Select November 4, 2026 and seven nights. Record fresh computation and forecast times; mask all site coordinates after capture.
- **File:** 2580 × 1345 pixels; SHA-256 `5ae1ddd1206a424e2fb09645ba47d4f5b25029b287f08084dc2dcbc944f1d890`.

### rigs-night-schedule-013.jpg

- **Captured:** 2026-11-04T18:33:58.440646+00:00.
- **State:** starfront-redcat61, rig 7ba3e9a6-938c-4237-b864-3be4740d0c03, Wednesday November 4. Target Scheduler mode. IC 447 selected, 23:36–03:24, 35 frames (R 27, HA 8). R: Moon 77° away, 6° up; HA: 79° away, 23° up. Not this night expanded. Forecast fetched 10:20 AM, threshold 30%. Grid computation 10:32 AM.
- **Reshoot:** Select the RedCat November 4 cell, then IC 447. Expand Not this night. Scroll to include schedule, filter details and excluded targets. Do not mark or edit the night.
- **File:** 2525 × 1805 pixels; SHA-256 `22433d0db4983fc4b223b68cb49c6ca411ee8f2a99665606d1bc4cbc3aea2a8f`.

### settings-review-scoring-013.jpg

- **Captured:** 2026-11-04T18:35:30.687873+00:00.
- **State:** Settings > Review > Grading & display > Sequence scoring. Measured by PSF Guard; satellite penalty 0%, others 100%; fixed limits blank/off. Save defaults disabled.
- **Reshoot:** Open Settings, Review, Grading & display. Scroll to Sequence scoring without changing fields.
- **File:** 1860 × 2040 pixels; SHA-256 `9c2691b3022bebc23195df286f5cc8049015a4dc6f28a632f20cd0ffa71264cd`.

### settings-star-detection-013.jpg

- **Captured:** 2026-11-04T18:36:08.064021+00:00.
- **State:** Defaults Auto / High / None / Hocus Focus 4. Profiles 713cd923, daacea0c, 8f8e9c44, 46d7a6e3 and ea4f9634 have no settings recorded. First visible rig uses the defaults. These are current settings, not proof of a historical scan’s detector.
- **Reshoot:** Open Settings > Review > Grading & display > Star detection. Include defaults, profile cards and first rig. Do not import, reset or save.
- **File:** 1860 × 2290 pixels; SHA-256 `037a25a559712dc2f27f37a1417bbbf83070e71ab0fd965f6707979e26c64110`.

### site-forecast-013.jpg

- **Captured:** 2026-11-04T18:36:26.482506+00:00.
- **State:** Settings > Presets > Sites > Edit sfro. Open-Meteo, clear at or under 30%. Fetched November 4 at 10:20 AM; coverage through November 19, 4 PM; valid until November 4, 10:20 PM; next refresh 1:20 PM. Location timezone was This browser’s (America/Los_Angeles); location fields are outside crop.
- **Reshoot:** Edit the existing site and scroll to Cloud forecast. Crop below all location fields. Do not click Fetch now or Save.
- **File:** 1790 × 520 pixels; SHA-256 `475140331f8153901ee457a7dc69f49059f6e81ea70b6bd9ee81ca70435aaef9`.

### settings-stacking-013.jpg

- **Captured:** 2026-11-04T18:36:40.495930+00:00.
- **State:** Settings > Processing > Stacking. Reintegrate, Local background, By noise, Chosen by Seiza; orientation group margin 1°; Quadratic interpolation, Lanczos 3 resampling, Bayer drizzle off.
- **Reshoot:** Open Settings > Processing > Stacking, include navigation and current saved settings. Do not change controls.
- **File:** 2310 × 2280 pixels; SHA-256 `657c4df11fdab3854549b7d9f7babde0906f0a43d11510b5865f8270b6f2e2d4`.

### star-measurements-013.jpg

- **Captured:** 2026-11-04T18:37:09.240100+00:00.
- **State:** Frame 1166, db-93617230, project/target 6 SNRG132, R. October 8 at 02:21:19 browser local time. HFR 1.42 from both sources, stars N 26215 / P 26216. Existing accepted grade unchanged. Scoring source PSF Guard. Current profile ea4f9634 has no settings recorded; historical detector not verified.
- **Reshoot:** Open the recorded detail URL and crop Image Information with N/P markers. Do not grade, rescan or identify satellites.
- **File:** 580 × 495 pixels; SHA-256 `c3113a64498ce79e95d9fead76b544ba0d6aeb58a3f90d6ed7707acd2d58ee47`.

### scoring-popover-013.jpg

- **Captured:** 2026-11-04T18:38:08.874844+00:00.
- **State:** SNRG132 R, all sessions, 129 frames. PSF Guard measurement source; satellite penalty off, other penalties 100%, no limits. Saved defaults, no temporary change.
- **Reshoot:** Open Sequence for the recorded scope, then Scoring. Capture source choice, penalties and footer without moving sliders.
- **File:** 570 × 825 pixels; SHA-256 `2c302842105d006fe184b1978013504536d2aa7fde6d69a483ea85576d29a64c`.

### framing-visibility-013.jpg

- **Captured:** 2026-11-04T18:39:46.721743+00:00.
- **State:** Activated SNRG132 plan 7c177ae7-6cdc-43c0-b753-42816af0cb59, starfront-ultracat131. Visible 11.4 h, peak 59°, Moon 16%, 109° away, up 2.6 h. 30 h left, about six nights by clear hours. Target Scheduler does not finish within 14 nights (823 frames planned). No competing-plan row shown.
- **Reshoot:** Open the existing activated plan, select its rig in Visibility, and include chart and completion result. Do not activate, save or change plan settings.
- **File:** 2505 × 440 pixels; SHA-256 `63090f3fd5f5a65e3434bca796f5e66abe278a3e38832d0a33482d204694473d`.

### framing-nights-013.jpg

- **Captured:** 2026-11-04T18:39:46.721743+00:00.
- **State:** Same plan/rig as Visibility. Legend and the next 7 nights expanded, November 4–10, with up-and-clear hours and marks. Open-Meteo fetched 10:20 AM.
- **Reshoot:** Expand Legend and the next 7 nights beneath Visibility. Capture all seven rows without changing marks.
- **File:** 875 × 1390 pixels; SHA-256 `48830530a1ef8356f34c2aff9521acc7c70f763292490b10e0e2f45b343e24d3`.

### stack-live-013.jpg

- **Captured:** 2026-11-04T18:41:06.739408+00:00.
- **State:** NGC 7023 / Iris Nebula, R 300 s, automatic rebuild already running. 160/160 accepted frames; final pass Rejecting transients: pass 1/2, frame 25/160, overall 54%. Full restack: calibration changed. Worker attribution not shown.
- **Reshoot:** Open the recorded target’s Stacks while an automatic channel rebuild is already active. Include image, accepted count and final-pass progress. Do not start a job for a capture.
- **File:** 2530 × 2040 pixels; SHA-256 `86dc1ac36d6d47fbd15f7f1612b4f179ed36751244ee663f98ad74035a9e1c47`.

## 0.13 Chrome follow-up — November 4, 2026

Chrome controls worked after the restart. Five more images cover the import
form, both color-processing steps and two Sequence views. These are separate
views of actual state: Solved pointing scrolls away while the score summary
and chart stay visible. No settings, grades or catalog data changed.

Server Information again showed 0.13.0; deployed SHA and frontend asset remain
unknown. Chrome 156.0.8078.80, macOS 27.0.1, dark theme, 90% zoom,
1931 × 1313 CSS viewport, DPR 1.8, America/Los_Angeles. The
[follow-up manifest](captures-release-013-followup-2026-11-04.json) records
URLs, timestamps, pixel crops and hashes. These crops contain no site coordinates
or private paths. The earlier coordinate masks remain unchanged.

### stack-channel-processing-013.jpg

- **Captured:** 2026-11-04T19:13:03.193295+00:00.
- **State:** Iris Nebula LRGB 300 s, completed, 660 inputs / 55 h. Prepare inputs expanded. From each channel card; no inherited deconvolution or RC-Astro tools. Background extraction on, Subtract strength 1, Automatic maximum degree 2, Protect catalog emission on.
- **Reshoot:** Open the recorded Stacks URL, expand Processing stack and Prepare inputs. Keep the inherited-tool summary and all four background fit cards visible; do not apply processing.
- **File:** 1380 × 470 pixels; SHA-256 `b0b3f4b8a3ad80b9df79d2c36c9962bd644bd3cb097271acdecca43fafecc625`.

### stack-color-rc-astro-013.jpg

- **Captured:** 2026-11-04T19:13:03.193295+00:00.
- **State:** Same completed LRGB preview. Process linear color expanded; BlurXTerminator and NoiseXTerminator off, Gaia color calibration on. Correct only control is hidden while BlurXTerminator is off. Apply processing stack and Revert edits disabled.
- **Reshoot:** Open Process linear color. Capture the whole step, including both unchecked RC-Astro tools and Gaia color calibration. Do not change or apply settings.
- **File:** 1380 × 265 pixels; SHA-256 `bd034626bdc8b1e898807a9e0785e03eacfd2c8092c9c3821628befafd55c7e6`.

### import-image-folders-013.jpg

- **Captured:** 2026-11-04T19:18:41.662413+00:00.
- **State:** Settings > Databases & rigs > New / import > New Database from Images. Image folders selected; display name and folder path empty. Custom database path and background quality analysis off. Scan rules collapsed. Create & Import disabled.
- **Reshoot:** Open Settings > New / import and the image-folder form. Keep fields empty. Capture the full form and breadcrumb; close with Cancel without starting an import.
- **File:** 1045 × 970 pixels; SHA-256 `274401f13bc64a1557a95b901d82ef070f04132c0c920c168dd5292724f8f4d3`.

### sequence-docked-review-013.jpg

- **Captured:** 2026-11-04T19:18:51.491283+00:00.
- **State:** SNR G132, R All sessions (129). Current frame 1166, zero selected, newest first, 150 px cards, cutoff Score 50, Select By hand. Score bins 110 / 11 / 5 / 3 / 0; 33 cloud events. Scrolled to the older R cards; summary at y168 and chart at y227 stay below the toolbar. Solved pointing is above the viewport.
- **Reshoot:** Open the recorded Sequence URL and R All sessions (129). Scroll to frame 1166 with the summary and score chart docked below the toolbar. Do not select or grade frames.
- **File:** 1931 × 1060 pixels; SHA-256 `4f00a33fa0ab284c0ea1019f030ba08e96d85dcf4caf84c315401203115aa41e`.

### sequence-solved-pointing-013.jpg

- **Captured:** 2026-11-04T19:19:02.813948+00:00.
- **State:** Same R sequence and current frame 1166. Solved pointing expanded, current point ringed, chart range ±33 arcsec. Score chart highlights the same frame. View scrolled back to the pointing panel; current frame card is below the crop.
- **Reshoot:** Scroll back to Solved pointing and expand it. Include the R session selector, summary, score chart, pointing plot and first row of cards. This separate image shows pointing; the companion image shows the docked chart and current card.
- **File:** 1850 × 732 pixels; SHA-256 `6546dc0d7d15a4813ce96ec4085c36eba5c5585da6fed27d03f3d895060e4942`.

## 0.13 cloud and dew captures — November 4, 2026

Three Chrome captures document the weather changes in app PR #1059. The server
showed 0.13.0 and frontend asset `index-DQ0OvZFj.js`; its exact deployed commit
was not exposed. The controls matched source commit `469cad36`. This does not
mark 0.13 as released.

The [manifest](captures-weather-013-2026-11-04.json) records capture times, URLs,
state, dimensions, crop rectangles, hashes and reshoot steps. All final images
exclude geographic coordinates. Raw screenshots remain outside the repos;
no coordinates appear in this record. No settings or plans changed, and no
jobs or forecast requests were started. Each final crop was visually checked.

### rigs-dew-grid-013.jpg

- **Capture:** 2026-11-05T02:56:51.514036+00:00; 1025 × 199 px.
- **SHA-256:** `fada768978b54bef5aaf946d27b48f9a90dbe26cf2925fbdfa849b686469193c`.
- **State:** From November 4, seven nights through November 10, all five rig filters on; Updated 06:55 PM. Crop shows only the two sfro rigs, starfront-redcat61 and starfront-ultracat131, and Cloud/Dew/Moon bars. November 9 has 9.4 clear hours of 11.5 dark hours, with a dew drop; RedCat has 8.4 planned hours and UltraCat 8.3. November 7 shows cloud and dew icons. Saved cloud threshold 30%, dew limit 2 °C.
- **Reshoot:** Open Rigs > Nights at the recorded URL. Set From to 2026-11-04 and seven nights; leave all rig filters on. Capture the two sfro rows and Cloud/Dew/Moon bars. Exclude the site heading and coordinates. Dates will need to be stated in the caption because they are outside the crop. Forecast values will change; do not change the forecast to reproduce these numbers.
- **Privacy:** Geographic coordinates excluded by crop; no EXIF.

### night-dew-schedule-013.jpg

- **Capture:** 2026-11-05T02:57:48.387740+00:00; 1401 × 455 px.
- **SHA-256:** `2c4a7d86c513fd4062db76c759bb2448d929c87c947efdda42fed04c62a667c3`.
- **State:** starfront-redcat61, Monday November 9; Target Scheduler decides. Site time zone America/Chicago. Dark 06:37 PM–06:07 AM, 11.5 h; clear until 04:00 AM, 9.4 h. Open-Meteo fetched 06:53 PM (browser local time). Sh2 119 SII 07:06 PM–01:09 AM, 35 frames; IC 447 G 01:09 AM–03:56 AM, 31 frames. Legend: Cloud none over 30%; Dew within 2 °C 04:00 AM–07:00 AM. No target block selected and no tooltip visible.
- **Reshoot:** Open Rigs > Nights, choose From 2026-11-04 and seven nights, then select starfront-redcat61 on November 9. The URL does not store this selection. Scroll to show the title, forecast summary, whole schedule and legend. Exclude all site headings above the panel. Do not mark or edit the night.
- **Privacy:** Geographic coordinates excluded by crop; no EXIF.

### site-weather-forecast-013.jpg

- **Capture:** 2026-11-05T02:58:38.873326+00:00; 983 × 379 px.
- **SHA-256:** `a31c0357b9ea0e624266f7d3179b05a8a9b2aba67a04b0254a370813f86bc426`.
- **State:** Settings > Presets > Sites > Edit sfro, Weather forecast fieldset. Saved Open-Meteo, Clear at or under 30% cloud, No imaging within 2 °C of dew point. Fetched Nov 4 06:53 PM; covers until Nov 20 11:00 AM; Plans use it until Nov 5 06:53 AM; next refresh Nov 4 09:53 PM (browser local times). Fetch now focused for scrolling, not clicked. Location and Horizon above this crop are excluded.
- **Reshoot:** Open Settings > Presets > Sites > Edit sfro. Scroll to Weather forecast. Capture the entire fieldset, status and provider attribution. Exclude latitude, longitude, horizon and Save site. Do not edit values, click Fetch now or save. Close Settings after capture.
- **Privacy:** Geographic coordinates excluded by crop; no EXIF.

## 0.14 Chrome captures — November 17, 2026

Seven new captures illustrate Live, Sync setup, the Director beta card, server pairing, processing tools, offline maps and seasonal framing. The server reports **0.13.0**; its deployed commit and frontend/backend match are unknown. These are development-UI captures for 0.14 documentation, not proof of a released 0.14 binary. The locally prepared Live beta-badge removal and shorter sky-overlay key are not deployed in these images. The Live crop contains the table, excluding the old page-wide badge.

Source: signed-in Chrome at `https://psf-guard.atpn.co/`, on macOS. Dark theme; viewport 1931 × 1375 CSS pixels; measured browser zoom 90%. Browser version and device pixel ratio were not exposed. Captures use the browser screenshot API. The recorded clip arguments account for 90% zoom; their rendered pixel dimensions are recorded separately. Six initial crops were replaced after review found cut-off labels. JPEG files are unedited; no compositing, resizing, masks or annotations. All crops exclude site coordinates and credentials. No settings, plans, grades or credentials were saved; no downloads, processing jobs or acquisitions were started. Four background jobs appeared during the session. The temporary framing view was returned to Now and fitted to its footprint.

The machine-readable [capture manifest](captures-release-014-2026-11-17.json) records source URLs, timestamps, crops, dimensions and hashes. All final files were visually inspected.

### rigs-live-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:09:35.295Z
- **State:** Five rigs; all offline or never seen. Sync contacts and one stale stopped sequence; forecast unknown or stale.
- **Reshoot:** Open Rigs > Live and wait for all five rows. Crop the table and provider attribution.
- **Screenshot API clip:** `{"x": 225, "y": 172, "width": 1295, "height": 350}`.
- **File:** 1439 × 389 JPEG; SHA-256 `db658c770053dee038855581cfa16db0d16f0e3b8c6e1ddba5df098b18238374`.

### offline-sky-maps-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:09:50.749Z
- **State:** DSS and both NSNS sets installed in the old cache folder; Move offered. No download, move, removal or save performed.
- **Reshoot:** Open Settings > Storage & backups > Offline sky maps. Capture the three sets and folder controls.
- **Screenshot API clip:** `{"x": 350, "y": 65, "width": 950, "height": 710}`.
- **File:** 1056 × 789 JPEG; SHA-256 `522e364a6051e58913fd41dfe520f466f82748fecaa32c7c44a1c585a6db61c9`.

### processing-tools-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:11:08.934Z
- **State:** RC-Astro 2.6.10 ready on Mac desktop; Seiza model and ONNX Runtime not installed. No downloads or online license checks requested.
- **Reshoot:** Settings > Processing > Stacking; scroll to Processing tools at the bottom.
- **Screenshot API clip:** `{"x": 350, "y": 520, "width": 950, "height": 705}`.
- **File:** 1056 × 783 JPEG; SHA-256 `fb4699abb20a088a184d5624e10e35c87a6fd9615e0df1175e1d7753654db326`.

### rig-plugins-sync-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:10:35.303Z
- **State:** starfront-redcat61: Sync on, paired 0.4.0.22; image uploads off; Director unpaired. No credentials generated or settings changed.
- **Reshoot:** Settings > starfront-redcat61 > Rig setup > Plugins; capture the overview, Sync and Image uploads cards.
- **Screenshot API clip:** `{"x": 380, "y": 340, "width": 890, "height": 840}`.
- **File:** 989 × 933 JPEG; SHA-256 `f7e8ebd1dbfb277dbb13c7a359c67c2a319c2d560eac56b6b9db0a1a13e5e1a4`.

### rig-director-beta-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:10:41.602Z
- **State:** Director early beta: unpaired, equipment not reported, work not allowed, no open work.
- **Reshoot:** On the same Plugins tab, scroll to the PSF Guard Director card. Do not generate a code or allow work.
- **Screenshot API clip:** `{"x": 565, "y": 688, "width": 700, "height": 460}`.
- **File:** 778 × 511 JPEG; SHA-256 `e253607b9b8c1a867bc25d69539f10e2f3da90e4cd1c70fe5a457604b6b91004`.

### server-pairing-014.jpg

- **Source:** https://psf-guard.atpn.co/#/rigs
- **Time:** 2026-11-17T18:11:02.134Z
- **State:** No peer paired and no remote API key; server sync switch on. No pairing code or credential generated.
- **Reshoot:** Settings > starfront-redcat61 > Sync; scroll to Other PSF Guard servers.
- **Screenshot API clip:** `{"x": 350, "y": 790, "width": 950, "height": 435}`.
- **File:** 1056 × 483 JPEG; SHA-256 `b077a77eeaa23d10c09e82b99d3983b087cbcf752150be6e6d1a7ee1ccbf3d40`.

### framing-season-014.jpg

- **Source:** https://psf-guard.atpn.co/#/plan?db=db-a01c581c&project=21&plan=051751d1-6b05-444e-9485-afbc6177dd5b
- **Time:** 2026-11-17T18:03:31.064Z
- **State:** Heart Mosaic, askar107phq; NSNS SHO offline; Season, 30 minutes, Nov 17–Dec 17 2026; target visible all 31 nights. Stage 132.82 degrees across; four locked panels; no framing saved.
- **Reshoot:** Open Heart Mosaic > Framing. Expand Sky in view, select Season, keep 30 minutes, zoom out twice from 110-degree input, and scroll the right panel to the sky controls.
- **Screenshot API clip:** `{"x": 85, "y": 210, "width": 1760, "height": 960}`.
- **File:** 1956 × 1067 JPEG; SHA-256 `1eeef5752e98add06c084b9b292b92ce669c1b1a82132ffc68c16721c4bc1d24`.

### Shared capture for PSF Studio 0.15

On December 3, 2026 at 13:09 Pacific, Computer Use captured the running macOS
window titled **Golf of Mexico — PSF Studio**. The app bundle reported
`0.15.0-dev`. Its executable had SHA-256
`e7f70eac6987bcd0a3c61e96feb01b35af3f499ccb1989ac39a85cb9b8e03719`.
The installed binary's commit is unknown. The manual uses the controls at
`theatrus/psf-guard@e9697599` as the 0.15 reference.

- **Environment.** Native dark interface in English on macOS 27.2.1. Window
  capture at 3420 × 2046 physical pixels. Browser URL and browser zoom do not
  apply. The canvas reported 1902 × 1765 pixels, Fit at 25.1%, and no tiles
  still loading. The saved captures omit window tooltips and private file paths.
- **Source.** The saved server document titled **Golf of Mexico**. The public
  caption uses the name of the Gulf of Mexico region. The recipe was
  **Narrowband with RGB stars**, with **RGB stars** above **Nebula**. The stable
  RGB stars layer ID in this document was `d5f7033f-82f5-4f04-874b-ec5c4fa02654`.
  The catalog ID, rig and exposure totals were not verified.
- **Reshoot.** Open the existing document, select **Final picture**, choose
  **Selected row and final picture** and **Fit**, then select **Pan**. Scroll
  the layer tree to its top and expand both groups. Wait for the image and
  histogram to settle. The **Tone and color**, **Tone curve** and **Unsharp mask**
  adjustments were visible above the groups. HDR was off. The **Drawn** crop
  was 7585 × 5038 at (855, 143) with no rotation. The inspector showed TIFF,
  16-bit, and **Also save to the project**. The histogram reported 0.00% clipped
  to black and 0.01% to white. Capture the window with the menus closed.
  Reuse the saved edit to reproduce the appearance. No export or document edit
  was needed for this capture.

### psf-studio/assets/nebula.webp

#### 2026-12-03 13:09 Pacific — initial capture

Cropped the image itself from the shared capture at (870, 534), 1898 × 1260
physical pixels. Encoded at that size with cwebp quality 90. Used on the Studio
landing page and manual cover. Verified that the crop contains only the picture.
SHA-256 `fb7d94272d3beb6999e35abc3aa7239fa3559a4e4b2e8fe316a6d23a98a1a7a7`.

### psf-studio/assets/studio-picture.webp

#### 2026-12-03 13:09 Pacific — initial capture

Resized the full shared capture to 2200 × 1317, cwebp quality 88. Used on
the Guard product page, in Studio's editor tour and in the first-picture
walkthrough. Verified the selected row, rendered picture and export controls.
SHA-256 `24db1ed99292f968e03cc283ff678f6f71a3eb13be938592cbdc699e6c76435b`.

### psf-studio/assets/layers.webp

#### 2026-12-03 13:09 Pacific — initial capture

Cropped the layer tree at (10, 410), 754 × 1374 physical pixels, cwebp quality
90 at original size. Used in the editor tour and workspace reference. Checked
the order of the three adjustments, the RGB stars group and the nebula group.
SHA-256 `52b41f180ea9bd7f9aafdcb1c46b2566eefc999eebcf0a0f414c40eb63205f23`.

### psf-studio/assets/export.webp

#### 2026-12-03 13:09 Pacific — initial capture

Cropped the inspector at (2780, 246), 630 × 1262 physical pixels, cwebp
quality 90 at original size. Used in the editor tour and workspace reference.
Checked the histogram, file type, bit depth, crop dimensions and workspace
buttons. SHA-256 `9c529ffc8b9fbf90a6b08229bbdfb2a25ab4fa556d07e5f6655fdb879216aeaf`.

### psf-studio/assets/iris-hdr.webp

#### 2026-12-03 13:21 Pacific — initial capture

- **File and use.** WebP, 1467 × 660, SHA-256
  `d152e933ac368ae296c49f74ae2bad3ad76528b899554d7132ac9a9dc1da0d97`.
  Used in the Studio landing page's HDR section and in the processing reference.
- **Source.** Computer Use captured the **NGC 7023 — PSF Studio** window in
  the same macOS 0.15.0-dev build and environment as the narrowband capture.
  The open LRGB document showed L as gray and R, G and B as separate layers.
  The project ID, rig, exposures and saved revision were not verified.
  No browser route applies.
- **State and reshoot.** Open the saved NGC 7023 picture and select
  **Final picture**. The captured setup had HDR on, **Headroom** at 2.0
  stops, **Knee** at 0.75 and **Above white** at **Clip**. The histogram was
  on its linear scale and showed 0.00% clipped to black, 0.13% clipped to white
  and 1.45% above SDR white. The picture used the automatic crop at 9400 ×
  6293 pixels. Tool results for luminance and red were updating. The zoom
  was not recorded. A completed run can produce a different histogram.
- **Composition and verification.** From the 3420 × 2046 window capture,
  crop the nebula at (1730, 722), 900 × 700 physical pixels. Resize that
  crop to 849 × 660 with Lanczos resampling. Place the inspector crop from
  (2790, 250), 618 × 660, to its right. Encode with Pillow WebP quality 91.
  Verified the two stops, clipping values and displayed subject. The website
  figure reproduces the display capture as an SDR illustration.

### PSF Studio recipe walkthroughs, December 3, 2026

These nine images come from the three named server variants in
`psf-studio/walkthroughs.html`. The Studio home page also uses the full views.
The running macOS app was PSF Studio 0.15.0-dev, executable SHA-256
`e7f70eac6987bcd0a3c61e96feb01b35af3f499ccb1989ac39a85cb9b8e03719`.
All captures were made between 13:31 and 13:34 Pacific with the native Studio
control interface. The source is the rendered picture. No browser URL applies.

| Target and saved variant | Source revision | Recipe and capture state |
|---|---:|---|
| NGC 7023 · Iris Nebula — RGB walkthrough | NGC 7023 rev. 15, variant rev. 3 | RGB using the first R, G and B. Color calibration and Stretch on. Sharpening, Noise reduction, Star removal and the shared Background extraction off for those inputs. Green reduction 0.50 and Saturation 1.15. Two stops of headroom. A separate input-tool job was running. Studio listed no omitted steps in either captured pane. |
| Gulf of Mexico · Gulf of Mexico — HOO and RGB stars | Original rev. 134, variant rev. 3 at capture | Narrowband with RGB stars, HOO nebula, RGB stars group at 65%. Tone and color, Tone curve and Unsharp mask above the group. |
| SNR G132 · SNR G132 — SHO filaments | SNR G132 rev. 209, variant rev. 2 | Narrowband, SHO, separated stars excluded. Tone and color, Unsharp mask and HDR to SDR on. Color grading off. |

The Gulf of Mexico variant was renamed after capture to correct the spelling.
The original server record and earlier window captures used “Golf of Mexico.”
The images contain only the picture.

**Reshoot the full views.** Open the named variant on its target. Choose
**Final picture only** and **Fit**. Capture pane 0 with Studio's `capture`
method, `max_width` 1600 and `divide` 1. The 1902 × 1765 physical-pixel canvas
produced a 951 × 883 PNG. Keep the full 951-pixel width and crop the vertical
bounds listed below to remove the canvas margin. Encode with Pillow WebP,
quality 91, method 6.

**Reshoot the comparisons.** Use Studio's `sample` method with the listed
document-pixel region and `divide` 1 for each pane. Keep the same coordinates
in each pair. These SDR illustrations do not reproduce above-white HDR
brightness. Encode with the same WebP settings as the full views.

- **Iris.** Select the processed **R** input and press **D**. Sample panes 0
  and 1 at (4580, 2300), 1600 × 960. Resize each to 1200 × 720 with Lanczos.
  Check for the central dust and warm field stars at the same locations.
- **Gulf of Mexico.** Select **RGB stars** and press **Y**. Sample panes 0
  and 1 at (3840, 2150), 1600 × 960. Within each sample, crop at (425, 596),
  600 × 360, with no resizing. The first pane ends at the nebula. The second
  includes RGB stars at 65%. Both precede the picture-wide adjustments.
- **SNR G132.** Select the processed **OIII** input and press **D**. Sample
  panes 0 and 1 at (7020, 3580), 1600 × 960. Resize each to 1200 × 720 with
  Lanczos. Check the narrow OIII strands against the blue and violet rim.

| File under `psf-studio/assets/` | Output pixels | View or crop | SHA-256 |
|---|---|---|---|
| `iris-full.webp` | 951 × 637 | Full, y=123 through 759 | `e0818ad32f7eb5160ab1988a64964f494a83e4169dac37b21e55ab4935176786` |
| `iris-before.webp` | 1200 × 720 | R after its steps | `01e110b6dd34d143bb838ffb4b5767efc830b692bfc9b76e2d980b5ccd7e6c65` |
| `iris-after.webp` | 1200 × 720 | Final RGB | `797815ea2b69367e9e0d8818460d2b1b90dec09e88f4ae6985478850c73775fc` |
| `gulf-full.webp` | 951 × 631 | Full, y=126 through 756 | `96a1d854ea9f05b4dcd57cbacebd658b559988d59a4d09029701d0d56b8b86f5` |
| `gulf-before.webp` | 600 × 360 | Layers up to Nebula | `2c678486e50d14f2d875ee6671bd068af0e64f8bbd6609d7f10b5b5ce8f6ecc9` |
| `gulf-after.webp` | 600 × 360 | Layers up to RGB stars | `bf922480db76e76be15ab024365b35d8f23bab99e7540af5782f3f0f0b04e70d` |
| `snr-full.webp` | 951 × 629 | Full, y=127 through 755 | `494dc4ed5f84fd167e0c27c274c2a5a971d2b97d54a38315f1e234b6144694ae` |
| `snr-before.webp` | 1200 × 720 | OIII after its steps | `d1000e32416224a890e6a25c73b0e18550d60e8548e84be5741de3d2cdc497a3` |
| `snr-after.webp` | 1200 × 720 | Final SHO | `84f3c6f42706f9250a2fb410b2a38bdeca8a83ea187d1ae02650d74613d8b44c` |

### Iris Nebula RGB walkthrough, reshot after the tools finished

December 3, 2026, 13:56–13:57 Pacific. Same PSF Studio 0.15.0-dev binary
and macOS environment as the recipe walkthroughs. These images replace the
initial Iris comparison and add the isolated RGB stars. Open **Iris Nebula —
RGB walkthrough** on the NGC 7023 target (saved revision 12).
The source is the processed native document. No browser URL applies.

- **Input state.** The R, G and B channels had completed BlurXTerminator,
  NoiseXTerminator and StarXTerminator, followed by their configured background
  extraction, color calibration and stretch. The Studio MCP reported no
  remaining tool steps, pending inputs or omitted steps in the final pane.
- **Composition.** RGB with RGB stars. Color has Tone and color at +0.15 stop.
  RGB stars uses screen blending, Star stretch Amount 5.0 and displayed
  opacity 60%. Above the groups, Green reduction Amount 0.50, Saturation
  Amount 0.95 and Compress highlights with ceiling 1.00 and knee 0.72.
- **Reshoot details.** Select Final picture only. For the starless view,
  hide RGB stars. For stars alone, show RGB stars and hide Color. For the
  combined view, show both. With the same finishing adjustments visible,
  run `studio_sample` on pane 0 at (4580, 2300), 1600 × 960 document
  pixels, divide 1. Resize each PNG to 1200 × 720 with Lanczos.
- **Reshoot the full frame.** Show both groups, choose Fit and wait for idle.
  Run `studio_capture` on pane 0 with max_width 2100. The captured canvas
  was 1902 × 1931. From that PNG keep (0, 329), 1902 × 1273, then resize
  to 951 × 637 with Lanczos. The document's automatic crop was 9400 ×
  6293. Encode all four files with Pillow WebP quality 91, method 6.

| File under `psf-studio/assets/` | Output pixels | SHA-256 |
|---|---|---|
| `iris-before.webp` | 1200 × 720 | `b1c522256410141d5dd767939d81d47e98e1a7d706a623f259872cc6c30dddf5` |
| `iris-stars.webp` | 1200 × 720 | `660644d11de14b3bb2050566f12cff07eca3081fa44d5015f59a5085f3e1e5bf` |
| `iris-after.webp` | 1200 × 720 | `00d0b43aa7c19b192ba1159cac8395331e348ae0e887a378646ef715342c6962` |
| `iris-full.webp` | 951 × 637 | `82b91bd6f43f09ac520402b0d09769f0cd0a3adbf9f38cfe7a2be7784b933b32` |

### How RGB layers build the Iris picture, December 3, 2026

`psf-studio/assets/model-rgb-layers.webp` shows two regions of one native
PSF Studio window. The three visible additive layers each contribute one
channel at 100%. The picture detail includes the Color group's adjustments
and the separate RGB stars group at 60%.

- **Source.** Iris Nebula — RGB walkthrough, server revision 20. Capture
  time 16:28 Pacific. macOS displayed PSF Studio 0.15.0-dev, executable
  SHA-256 `e7f70eac6987bcd0a3c61e96feb01b35af3f499ccb1989ac39a85cb9b8e03719`.
  The window showed Final picture only. The native Up to date indicator
  confirmed that the canvas matched the document. No tool steps, omitted
  steps or tile loads were pending. The screenshot was read-only.
- **Crop.** From the 3420 × 2148 physical-pixel window, take the RGB layer
  rows at (14, 1712), 749 × 341, and the picture at (1692, 690), 831 × 341.
  Put the rows on the left and the picture on the right at their original
  scale. Encode as WebP, quality 94, method 6. The figure has no overlays.
- **Verification.** Native window JPEG SHA-256
  `6c1612b3b667078bfa17f02821e8511e9fa705f09d51f578115fa56fd5436b25`.
  Published 1580 × 341 WebP SHA-256
  `6a7837782c6819839498668c692a15fbfe45c5474093d3c08795403d69f260b5`.

### Iris luminance stretch comparison · 2026-12-03

- `psf-studio/assets/stretch-iris-linear.webp`, `stretch-iris-midtones.webp` and `stretch-iris-asinh.webp` are calculated SDR illustrations of the same NGC 7023 L (300 s) channel stack in the 0.15 walkthrough. They show the input before document processing. The 9,576 × 6,388 stack was oriented with its recorded 180° sky transform. Each image uses the same rectangle, x 2,400, y 2,240, 4,200 × 2,600 pixels.
- Black = 760 and white = 4,000 in stack sample units. After common linear normalization and clipping, the three renderings apply the identity, Midtones (0.22, endpoints 0 and 1), and Asinh (strength 80). Formulas are from seiza-stretch at `d3a71106`, pinned for Studio 0.15. All three received the same sRGB encoding and Lanczos downsampling to 1,008 × 624. No color, sharpening, denoising or local contrast has been added.

### Follow one Iris input into the picture, December 3, 2026

These examples use a stand-alone copy of the RGB walkthrough at revision 20
with its prepared channel stacks and tool results. They show the RGB stage
before the luminance layer was added. Studio reported no pending tool steps,
omitted steps, failed samples, or tile loads in the captured views. The
application and system version match the December 3 RGB-layer capture.
The separate capture window used a temporary bundle identifier. The
installed app and both capture bundles had the same executable
`__TEXT,__text` SHA-256
`d0beb668c67ef89c6e8db7b9704f108767cfe8f43d578cbcee03fe33dc2fc781`.

- **The input and the picture.** Expand R, select its Stretch row, choose
  **Selected row and final picture**, and center the view on (5290, 2820)
  at 41% zoom. Scroll the tree until the R input and its Stack row are both
  visible. The Layered, HDR stretch has Background 0.15 and Sky floor 0.08.
  The native window showed **Up to date** and **No problems**. On the left
  are the tool and stretch rows. Studio draws the stretched R input in
  monochrome and returns the extracted stars through a separate group
  in the final color picture.
- **Native crops.** From the 3420 × 2046 window JPEG, keep the tree at
  (22, 217), 726 × 856. Keep the first pane label at (877, 285), 647 × 70,
  and its field at (962, 782), 647 × 786. The second pane uses those same
  coordinates shifted right by 951 pixels. Place each field below its
  own native label and the two panes beside the tree. Resize the 2020 × 856
  figure to 1616 × 685 with Lanczos. Encode at WebP quality 94, method 6.
- **Layer opacity.** Select Final picture only. Sample document region
  (4580, 2300), 1600 × 960, at divide 1. Reduce only **R as red** from 100%
  to 50%, wait for the updated picture and sample the same region. From
  each CPU-rendered PNG, keep (268, 120), 1060 × 840 and resize to
  700 × 555. Put 100% on the left and 50% on the right. Encode with WebP
  quality 91, method 6. Restore the layer to 100%.

| File under `psf-studio/assets/` | Output pixels | SHA-256 |
|---|---|---|
| `model-red-input.webp` | 1616 × 685 | `2f3bbbecca63d96482d1cb13a56b7967f601d6a273141fba15437240f16a7541` |
| `model-red-opacity.webp` | 1400 × 555 | `eecb8984a34997bfbe9e014162f9c91ac1c0a467ca1fa6e26d63848e5617c47a` |

### Full-resolution HDR export of Iris · 2026-12-03

`psf-studio/assets/iris-display-hdr.avif` is a native PSF Studio 0.15 export of the same 8,560 × 5,731 LRGB crop used for the final display comparison. The export uses Final picture with HDR on, two stops of headroom and only the Compress highlights layer hidden. Format: AVIF, HDR. The local file was copied byte for byte for viewing on a compatible HDR display. ffprobe reports 10-bit full-range 4:4:4 AV1, Rec. 2020 primaries and matrix, and SMPTE ST 2084 (PQ). Length: 13,438,618 bytes. SHA-256: `6d1e9c4fcf88764bec752af53ac8fdb8a7567a53f633fa7d552fe5b959d83890`.

### Cropped Iris LRGB walkthrough and HDR comparison, December 3, 2026

The following files supersede the earlier Iris walkthrough images. The
photographer finished the picture with a drawn crop of 8560 × 5731 at
document position (133, 618), without rotation. **Color** contains four
visible input layers, in order from top to bottom: **L as luminance** at
100% with luminance blending, then R, G and B at 100% with additive
blending. The picture includes the separate **RGB stars** group at a
displayed 60% opacity with screen blending. Above the groups, **Saturation**
is 0.95, **Compress highlights** uses a ceiling of 1.00 and a knee of
0.72, and **Unsharp mask** uses amount 0.50 and radius 1.00. The picture
has two stops of HDR headroom.

- **Source.** NGC 7023. Captured on macOS 27.2.1 from a frozen stand-alone
  copy of the photographer's completed LRGB document and prepared tool
  results, 16:37–16:47 Pacific. The capture application used the installed
  0.15.0-dev executable with a distinct temporary bundle identifier and
  signature. Its executable text matches the installed build recorded above.
  The complete copy's 1600 × 960 sample was byte-for-byte identical to the
  corresponding read-only sample from the photographer's document,
  SHA-256 `737750935ef64ee01726128dbdf9b49c1e6941fe431d4be83dbb5abfd1072954`.
- **Walkthrough details.** Select **Final picture** and **Final picture only**.
  Wait until the tools and tiles finish, the drawn pane matches the
  requested pane, and Studio reports no omitted steps or failed samples.
  With **Compress highlights** on, sample (4580, 2300), 1600 × 960
  document pixels, divide 1. Hide **RGB stars** for the starless view.
  To isolate the stars, show **RGB stars** and hide the **Color** group
  with all four of its layers. For the matched RGB view, show both groups
  and hide only **L as luminance**. Restore L to show the finished picture.
  Resize each CPU-rendered PNG to 1200 × 720 with Lanczos.
- **Whole picture.** With both groups and L visible, choose **Fit**. The
  native `studio_capture` for pane 0 at `max_width` 2100 produced a
  1902 × 1765 canvas. Keep (0, 246), 1902 × 1273, to remove the black
  margins. Resize to 951 × 637 with Lanczos.
- **L in the Color group.** Scroll the tree to the expanded **Color** group
  so its four adjustments and four layer names are visible. From the
  3420 × 2046 native window JPEG keep the tree at (16, 280), 744 × 1010,
  and the adjacent picture detail at (1504, 614), 1096 × 1010. Put the tree
  on the left and resize the combined image to 1472 × 808 with Lanczos.
  The same window had **Final picture** selected, both groups visible,
  and **Compress highlights** on. Native window JPEG SHA-256
  `b2a229c8180806e381b373994615fd2aab09cd588518b1e70263017fe4e0a8ac`.
- **Compare highlight compression.** Capture one native window with
  **Compress highlights** visible, and another after hiding just that
  adjustment. Keep HDR on, two stops of headroom, the same drawn crop,
  Unsharp mask on, both groups visible, and Final picture selected. The
  native **Up to date** and **No problems** indicators were present when
  each screenshot was captured. Both views had no pending tools, tiles,
  omitted steps, failed samples or exports. Take (1595, 677), 900 × 700,
  from each 3420 × 2046 native window JPEG and resize the field to 849 ×
  660 with Lanczos. Put the histogram and controls at (2790, 249), 618 ×
  660, to its right at native scale. Both figures are SDR representations
  of the display.
- **Histogram readings.** Studio drew **Histogram · Final picture** on
  a linear scale. The histogram sampled 1,048,576 pixels in each state.
  With compression on, zero samples were clipped to black or white and
  zero were above SDR white. With compression off, zero were clipped to
  black or white and one was above SDR white (0.0000954%). The native
  inspector rounded the latter to 0.00%. Mean luminance was 0.134618923
  with compression on and 0.134619147 with it off. Median luminance was
  0.122959897 in both. The on/off source JPEGs have SHA-256
  `2bd2eee74aafe33c189feb17ca119b624e13fb4940793f1a0ffc07b949ba7916`
  and `0901cde1c25ed0d563fde993e17fafc0555a63aa71df175fbf214d2c7104ce39`.
- **HDR image.** With compression hidden, Studio exported the full drawn
  crop via **AVIF, HDR**. The exported 8560 × 5731 file is 10-bit 4:4:4,
  with BT.2020 primaries, a BT.2020 non-constant-luminance matrix and the
  SMPTE ST 2084 (PQ) transfer function. Restore **Compress highlights**
  after the comparison.

Use WebP quality 91, method 6, except for the small UI type in
`model-luminance-layer.webp`, which uses quality 94 and method 6.

| File under `psf-studio/assets/` | Output pixels | SHA-256 |
|---|---|---|
| `iris-before.webp` | 1200 × 720 | `b1418256030d073e38674c6c98ae7cb57bb56517c81acb22cdb0b8d32966f132` |
| `iris-stars.webp` | 1200 × 720 | `5830baf9d6c14a1405c539a3a4e3139879e2f2cdb6f954003f105434e0d3e637` |
| `iris-after.webp` | 1200 × 720 | `125980cf8102ef5139871af57a7d3e40b8aaf224b5d649ca121d7d8c9080bdd3` |
| `iris-rgb.webp` | 1200 × 720 | `318bed56623ed2378e80e4aca87ffd7e57b34911492f0b85e715b5442dc02400` |
| `iris-full.webp` | 951 × 637 | `56eda84f23e3fc1387d0ba83f5b45ac38fbad2d9118a5282d928ebd84d9a2e1e` |
| `iris-hdr.webp` | 1467 × 660 | `9cdb5b66096b5c9469a8bf09cd8b0dd3b3f4dad93783ec8928d75528c3ff8dc9` |
| `iris-hdr-open.webp` | 1467 × 660 | `83e36b168f3f5029dc2e943d9614ada726b3613cc9c5cc388d44f67b07ebab02` |
| `model-luminance-layer.webp` | 1472 × 808 | `6010c8c8d13136de704c5f89c20d3ac89761b97fe7fa8316c0f87ce0e6afdb26` |

The saved document for reshooting the final series is **Iris Nebula — LRGB
walkthrough** on the NGC 7023 target. The full-size, uncompressed-highlight
AVIF source for the HDR example has SHA-256
`6d1e9c4fcf88764bec752af53ac8fdb8a7567a53f633fa7d552fe5b959d83890`.

### Iris luminance with two GHS passes · 2026-12-03

The three views in **Stack two GHS passes on Iris** use the same 300 s NGC
7023 L stack and crop as the Iris luminance stretch comparison. These are
calculated grayscale SDR images before the picture’s color mix. The example
uses the Studio 0.15 curve implementation from `seiza-stretch` 0.7.0, as
pinned on PSF Guard main at `0e503bcd`.

1. Apply the stack’s recorded 180° sky orientation. From the 9,576 × 6,388
   plane take the rectangle starting at (2,400, 2,240), 4,200 × 2,600.
   Normalize stack values 760 through 4,000 to 0 through 1 and clip at both
   ends. Use one f32 gray channel throughout all three stages.
2. Apply Midtones with Shadows 0, Midtone 0.22 and Highlights 1. The first
   figure reuses `stretch-iris-midtones.webp` from the original comparison.
3. Apply Generalized hyperbolic to that result with Stretch factor 1.05,
   Local intensity 4, Symmetry point 0.08, Protect below 0.04, Protect above
   0.48, Black point 0 and White point 1. Use this result for
   `stretch-iris-ghs-dust.webp`.
4. Apply another Generalized hyperbolic stretch to the previous floating-point
   result with Stretch factor 0.75, Local intensity 4, Symmetry point 0.55,
   Protect below 0.25, Protect above 0.78 and endpoints 0 and 1. Use this
   result for `stretch-iris-ghs-folds.webp`. Sky floor is zero for all stages.
5. For each web figure, encode the output light as sRGB, round to 8 bits,
   resize to 1,008 × 624 using Lanczos and save as WebP at quality 90,
   method 6. For the numerical example, average 5 × 5 pixels centered at
   (1,785, 1,236) and (1,785, 1,259) in the full-resolution crop before
   display encoding or resizing. The first GHS pass gives 0.4925 and 0.6067.
   The second gives 0.4217 and 0.6213.

### Marked OIII and luminance stretch studies · 2026-12-03

These are native PSF Studio 0.15 SDR renders from the local Gulf of Mexico,
SNR G132 and Iris stacks. Build from PSF Guard main at `0e503bcd` with the
macOS MCP packaging change. Native executable SHA-256
`7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`.
Each exercise used a detached copy of the prepared local document, tile
store, sources and tool results. No server variant was overwritten. Iris
used L. The narrowband studies used the prepared OIII input with the
star-removal result present. The Gulf stack contained 21 × 300 s and SNR
G132 contained 240 × 600 s.

**Reshoot the marked field and passes.** Select the first Stretch on that
input and use the single selected-row view. Set picture HDR off. Leave
additional core compression and Sky floor at zero. Use Studio’s own input
domain. Record the native `studio_sample` of pane 0 at divide 1 for each
pass, at the document rectangle below. Wait for each row to finish drawing
with no omitted steps, pending tools or failed samples. A single fit-view
`studio_capture` after the first curve supplies each locator. The fitted
canvas image was 1040 × 883. Remove the vertical margins listed below,
resize to width 800 and box the sampled document region in gold.

| Input | Document rectangle (left, top, width, height) | Fit canvas rows kept (inclusive) | A, B and C centers relative to the rectangle |
|---|---|---|---|
| gulf | 3410, 2180, 1632, 1000 | 96–786 | (1207, 631) / (1207, 646) / (811, 884) |
| snr | 7020, 3580, 1600, 960 | 98–784 | (590, 519) / (590, 543) / (1225, 728) |
| iris | 4640, 2220, 1800, 1120 | 93–789 | (1420, 652) / (780, 757) / (780, 816) |

In the narrowband figures A and B mark 5 × 5 pixel patches and C outlines a
32 × 32 comparison patch. Use Studio’s eyedropper at A for Symmetry point and
at the center of C for Protect below. The native eyedropper averages 5 × 5
pixels. The A–B differences quoted in the lessons use the medians of the two
small native samples. They measure separation on the displayed channel.

| Target | First input curve | Following GHS settings (factor, local intensity, picked symmetry point, protect below, protect above) |
|---|---|---|
| Gulf of Mexico | Asinh, strength 10, endpoints 0 and 1 | 0.72, 3, 0.3207921, 0.0207376, 0.68 |
| SNR G132 | Median anchor, Background 0.10, Black point σ 4, Curves boost and Highlight compression 0 | 0.95, 5, 0.3987817, 0.0682567, 0.72 |
| Iris Nebula | Midtones, 0 / 0.22 / 1 | Dust at A: 0.88, 4, 0.2841473, 0.055, 0.72. Fold at B in the result: 0.60, 3, 0.8481566, 0.23, 0.96. |

Use GHS endpoints 0 and 1 throughout. For each narrowband starting view,
switch the first model to None. For each rejected example replace the second
row with factor 4, local intensity 8, Symmetry point picked on C, Protect
below 0.005 and Protect above 0.70. It is an alternative to the second
pass. In each control comparison, crop 200 × 86 original pixels around A
and C, enlarge each patch identically to 440 × 189 with nearest-neighbor
sampling and keep the displayed brightness unchanged. The ticks at A and
the box at C mark the sampling region in both columns.

| Target and stage | Median A | Median B | Median C (32 × 32) | 99th percentile C |
|---|---:|---:|---:|---:|
| gulf linear | 0.1231 | 0.0734 | 0.0076 | 0.0197 |
| gulf first | 0.3455 | 0.2270 | 0.0254 | 0.0653 |
| gulf ghs | 0.4204 | 0.2262 | 0.0199 | 0.0528 |
| gulf strong | 0.9056 | 0.8661 | 0.4837 | 0.7177 |
| snr linear | 0.1163 | 0.0448 | 0.0081 | 0.0096 |
| snr first | 0.4020 | 0.2072 | 0.0684 | 0.0748 |
| snr ghs | 0.4467 | 0.1424 | 0.0406 | 0.0444 |
| snr strong | 0.9201 | 0.8503 | 0.4026 | 0.5698 |

**Native controls.** Capture the target’s macOS window by window ID with the
relevant input row selected and the same crop centered. Each original window
was 3420 × 2046 physical pixels (1710 × 1023 points). Crop the inspector
from x 2792 to 3412 and y 560 to 1316. For the first row stop at y 1127 for
Iris and Gulf and y 1221 for SNR. Outline Add stretch on the first row and
circle the native eyedropper for each measured value on the later rows.
All labels, values, buttons and icons are from the captured inspector.

**Model examples.** Compare native samples in the same documents at the
same zoom, with all other input steps held fixed. For Gulf take the native
field-relative rectangle (755, 360, 840, 420), for SNR (245, 310, 840,
420), and for Iris (400, 490, 930, 465). Resize each half to 508 × 254
with Lanczos. Keep slider values in the corresponding model caption.
Additional native first-row settings are Automatic midtones 0.17 / −2.8,
Layered background 0.15 and contrast 0.45, Layered HDR background 0.15
and core compression 0.70, percentile Asinh 0.001 / 0.999 / strength 10,
Linear 0.015 / 0.82 and Histogram transformation 0.005 / 0.36 / 0.38
(shadows, midtone, highlights). Other model settings use Studio defaults.
The paired ticks mark A in the oxygen fields and B in Iris.

**Other annotations.** For the saved Iris color view, use the existing native
`iris-after.webp` and mark A (1110, 429), B (630, 508) and C (630, 552).
These map to the same document locations as the marks on the new L input
figures. The original three-curve Iris illustration, recorded separately
above, keeps its original rendering. Add leaders on each 1008 × 624 WebP
at (585, 322), (411, 273) and (412, 330) for the faint dust, dark notch
and bright core. The later GHS sequence uses the native prepared L input
and replaces the earlier calculated crop. Resize each new marked native
pass to width 1280, preserving aspect ratio. Sample and mark before
publishing. Encode native pass and locator WebPs at quality 92, inspectors
and control strips at 96, and the model pairs at 93 (Pillow, method 6).

| File under `psf-studio/assets/` | Dimensions | SHA-256 |
|---|---|---|
| `model-example-asinh.webp` | 1032 × 293 | `dc1dabac7c11f1f4c0aa2af0ffa389ce865153c28d64d37ece72fbd6b878806a` |
| `model-example-automatic-midtones.webp` | 1032 × 293 | `c5c4a94e1eba70c06ad24698bac79083a275769e82e2c1bfb9b787bd294f535d` |
| `model-example-ghs.webp` | 1032 × 293 | `9bb6208ad99855956e17626d3115f3b9dc0e191eef7a9a5f1b9af23b829d43cd` |
| `model-example-histogram-transformation.webp` | 1032 × 293 | `e78e085c5ce18bece4668cc44c37eb6bbe7b8c791fcb06ce992a482d8805c681` |
| `model-example-layered-hdr.webp` | 1032 × 293 | `174103f798552f5fc7a2ea925646564db93935ff2bf474181fd1ce6a5de3036e` |
| `model-example-layered.webp` | 1032 × 293 | `6db570eb5b903ba1c142a87f9656bd4da6c3755f2ba12e1e041262063951f814` |
| `model-example-linear.webp` | 1032 × 293 | `37aec48a008751e0925a911b837e45a580ab52bdeb7f60e3730af1ecd12a2a0d` |
| `model-example-median-anchor.webp` | 1032 × 293 | `d41b31cf57d46476f685e99564d6d59e6b1d9c24b2ae659e73a1cae147b71281` |
| `model-example-midtones.webp` | 1032 × 293 | `4406f40eb8eed8f264d5716896dda4731198cb414ef69995bec251742085dc95` |
| `model-example-none.webp` | 1032 × 293 | `4343db38befe4b0c1f02e30a889da431c13c1e4d6211112d9a2b9345522bc59c` |
| `model-example-percentile-asinh.webp` | 1032 × 293 | `9014cf56cb16f38a5e240535fe042afc8ab4346a9eebc54655d9b99bc63f22aa` |
| `stretch-iris-asinh.webp` | 1008 × 624 | `3677e8890d92e5b55fa537ee6db52ed988bb5bc6c0e830288714831e675a881e` |
| `stretch-iris-ghs-base.webp` | 1280 × 796 | `06bcf9ae3f3ea7f2993ce18334a9eb20fee7e4fdde1ff31cd0edd7f3d1499446` |
| `stretch-iris-ghs-dust.webp` | 1280 × 796 | `9c94d4590a45c27d84e731ae9b02e76379c2e0ebfb9f63c063885d0e6771e245` |
| `stretch-iris-ghs-folds.webp` | 1280 × 796 | `b7cebc6ac43d63ce89dd44a7b9c06b6ef645a35b50f3c77aac63ce798e891d0e` |
| `stretch-iris-linear.webp` | 1008 × 624 | `462f5303edaabf99080df26f80d7c473b8491258364129407226d6de4cac206b` |
| `stretch-iris-midtones.webp` | 1008 × 624 | `67bb6704d2a06d5181fc207336f870573058bbf8fc2f5408fb038b31f5b6d443` |
| `study-gulf-controls-first.webp` | 620 × 567 | `9c81ab1cdf3b5e48d3ce43c826cc8f0ce7d9466422e3d988278adf39ba43de21` |
| `study-gulf-controls-ghs.webp` | 620 × 756 | `6302a594f8c22dedb9f94e4bbb4242c8086242af85675fedc11d477a5584d7d3` |
| `study-gulf-first.webp` | 1280 × 784 | `0bee623e529e0008c8155a54aae02bea29d2d515432d3660c4869f8b1f17211b` |
| `study-gulf-ghs.webp` | 1280 × 784 | `242d47173c056421794c9cf94e8d2b9942540caa3a6068b1879f46122a221086` |
| `study-gulf-limit.webp` | 940 × 470 | `d03267d44fb8886675e39eb20a2d550a36b160d5101a935008026ce0a187f0b8` |
| `study-gulf-linear.webp` | 1280 × 784 | `7f0cfc67229b380467cb3d625fdcb178385abb07540e9d8a077f2bcce02d3e3a` |
| `study-gulf-locator.webp` | 800 × 532 | `72150658eaf27ef5e4f3b9db08048e1b74387d8e4a901be10129d1510fca3b43` |
| `study-iris-color-marks.webp` | 1200 × 720 | `282937c15d29bee12fe0209d35d92c0d8836858b8f4a668da156f0031ca82c19` |
| `study-iris-controls-first.webp` | 620 × 567 | `7fef9ac3974216679cd0d42b6db6fbf5509cd2d1754812d19864ed6005ae1e21` |
| `study-iris-controls-folds.webp` | 620 × 756 | `0f60c3c33543ed62be3e2d8ec136fd0f679cccbae16386b6eac2b03de2d013a2` |
| `study-iris-controls-ghs.webp` | 620 × 756 | `0c0e8abb41f03ad65af2bba9065334d728fe953918a723f2be6beb769b7b403f` |
| `study-iris-locator.webp` | 800 × 536 | `31dd03bc326ca77aac4e4a8d3510dc94d27bfd49f5d8d3dfbea43700995c7e3e` |
| `study-snr-controls-first.webp` | 620 × 661 | `bd5966d56d90a03326738e6a0d72efd78ea44106bce56f8bad1736710aa114aa` |
| `study-snr-controls-ghs.webp` | 620 × 756 | `2b95c3d130b224bdcaec65ed8029946be834430704a345b73d07ca5d382a3677` |
| `study-snr-first.webp` | 1280 × 768 | `7416ff6486dae0ba85f5d038c4aefe9877b973bcbd517194c2221df5dee7cca7` |
| `study-snr-ghs.webp` | 1280 × 768 | `d6950b6ccb62e4c6dd2e6a849a480aa7d9a67dd400ece2ccdd0fba956e8d83bd` |
| `study-snr-limit.webp` | 940 × 470 | `3bb26be5372d4a7201735b52aabbd50b68131505a06e28b850c08b3231a2f9b4` |
| `study-snr-linear.webp` | 1280 × 768 | `6900d5bf54ca4d42be3c94e2611d4cac15ea6dabb38b9b90bff83b9a60aedc98` |
| `study-snr-locator.webp` | 800 × 528 | `a99dec77347e7dd9d5a8e20e5a358244b8d4ba1609630c67cda13f301e64e74f` |

## Iris luminance in the final picture and edit history · December 3, 2026

Source and build. The cropped, processed Iris LRGB workspace and PSF Studio 0.15 native build are the same ones identified in the stretch studies above. Work in a detached copy with its prepared sources. Keep the starless L input, the L as luminance layer at 100%, the separate RGB stars group at 60% and the SDR finish. Use the two GHS settings from the Iris study. Leave the two later GHS steps on while revisiting the first Midtones step.

Playback capture. Select the first Stretch on L. Press D for Selected row and final picture. Use a 1710 × 1023 pt window at 2×, centered on document pixel (5540, 2780) at zoom 0.26. In Midtones keep Shadows 0, Highlights 1 and Sky floor 0. Start Midtone at 0.50. Set it to 0.48, then continue in increments of –0.02 down to 0.22 through the native control connection. For each of the 15 values, wait for both panes to finish and check that no processing steps were omitted. Capture the native inspector and selected luminance view and sample the exact same 1800 × 1120 document rectangle at (4640, 2220) on the Final picture pane with divide 1.

Assembly. The movie uses the corresponding native color sample on the left. On the right, crop the 3420 × 2046 px window at (875, 980) to (1545, 1300) for the grayscale view and at (2792, 566) to (3412, 960) for the inspector. The enlarged pointer, click ring and instructions are annotations over these real states. Hold the start and finish for comparison. Encode 180 frames at 24 fps, H.264, 1440 × 810, with no audio. The poster uses the 0.22 state. The print comparison shows matching final-picture crops at 0.50 and 0.22.

History capture. In the same practice window, scroll down the left tree until History appears. Click the first symmetry-point change from 0.26 to 0.28. Wait until the selected-row and Final picture panes are up to date. Capture the Retina window. Place its History crop (8, 435) to (592, 840) alongside its Final picture crop (1780, 772) to (2680, 1554). The selected row and dimmed later edits are native UI. Preserve their order and highlighting.

| File in `psf-studio/assets` | Dimensions | SHA-256 |
| --- | --- | --- |
| `iris-live-stretch.mp4` | 1440 × 810 | `3c94b16c6b41a78eb3e5da412dc6842eef8ae572e0549137377845c26780c0e3` |
| `iris-live-stretch-poster.webp` | 1440 × 810 | `96a95beaec7d4c84f3653dc1c4ac7a28350cfa5c333f282ade856cc2c31ad2bd` |
| `iris-live-stretch-endpoints.webp` | 1440 × 530 | `98f525115d2b27c89e108a3b36b5c585ee0367f43f4d4e92f9dc2d91e6db0673` |
| `iris-edit-history.webp` | 1312 × 592 | `e01a48b98abaf79821f5ac27388f5da2f180d28b0da68d3482430ad14195f925` |

### Iris landmarks for the first stretch

Use the cropped, finished LRGB canvas in `iris-full.webp` from the Iris SDR reshoot above (951 × 637 px, SHA-256 `56eda84f23e3fc1387d0ba83f5b45ac38fbad2d9118a5282d928ebd84d9a2e1e`). Preserve its full framing. On that capture, mark the faint brown dust at (278, 253), the bright reflection core at (587, 240) and the relatively quiet field between stars at (844, 379). The dots and their leader lines identify the three landmarks. The finished `iris-stretch-landmarks.webp` is 951 × 637 px, SHA-256 `71843243eee2244f539eb13dfddb786314996a81149296fa2e47537cc59b47d6`.

## Iris layer outputs during one Midtone drag · December 3, 2026

This cut replaces the first Iris animation with a view of the contributing layers. Use the same detached cropped Iris workspace, native build, 1710 × 1023 pt Retina window and first L stretch described above. Keep both later GHS passes enabled, L as luminance at 100%, RGB stars at its saved opacity (60% in the UI) and the SDR finishing adjustments on.

At all 15 Midtone settings from 0.50 to 0.22, select **L as luminance**, **Color** and **RGB stars** in turn. With each selected, wait for Studio to finish and check the pane reports **Layers up to** the requested row with no missing tools or steps omitted from the render. Sample the same 1800 × 1120 document pixels from (4640, 2220) at divide 1. Keep the Final picture samples and native inspector states from the first playback capture. Sample the result through Unsharp mask at both endpoints and compare it to Final picture. They match pixel for pixel.

The layer diagram follows the document’s actual grouping and top-first order. Its thumbnails show the cumulative output through each row. Group the three whole-picture adjustments under one heading and the four Color-only adjustments under Color. For the moving L thumbnail, crop the native selected-row pane of each original split-window capture from (975, 1018) to (1443, 1309). For the numeric controls crop the actual window from (2792, 687) to (3412, 906). The portrait player uses the Midtone line from that inspector. For the **Stars alone** inset, hide Color temporarily, select RGB stars and sample the same rectangle at both L settings. The two isolated star images match pixel for pixel. Enlarge the 250 × 150 px rectangle at (1480, 360) within that sample for the inset. Show Color again afterward.

Lay out the diagram, cumulative thumbnails, final picture and native slider in landscape and portrait. Animate the annotated click and drag using the 15 measured states. Hold Midtone at 0.22 while highlighting the contributing rows in bottom-to-top order. Encode each 17-second cut as 408 frames at 24 fps, H.264 with no audio. The posters use the 0.22 state. For the print sheet compare the five rows at both endpoints, using the native document-resolution samples of the first L row in the bottom pair.

| File in `psf-studio/assets` | Dimensions | SHA-256 |
| --- | --- | --- |
| `iris-live-stretch.mp4` | 1600 × 900 | `3ee4f1b301a2979fa21b29608fbfce282d978ab4866cd06328f2e35c9951ef49` |
| `iris-live-stretch-mobile.mp4` | 800 × 1240 | `c772f4b44d5563dfa35b839ec11a06d43d798fa08cb95601f18abcd1b409a8ae` |
| `iris-live-stretch-poster.webp` | 1600 × 900 | `653a4caaadc1ce95adb38f9c6b23467b19eae6c60a8ee78fd5e50427289065e4` |
| `iris-live-stretch-mobile-poster.webp` | 800 × 1240 | `844633fcac13d6c0b61a7becdc2cd84dfe10107ec9c67142ae6153aadc4b4cf8` |
| `iris-live-layer-path.webp` | 1456 × 1150 | `d83ee01f994dddd2de3df3e1a714ae15b46e41ba39931b5771da3ce55f2fde6a` |

## Illustrated Studio walkthroughs · December 3, 2026

These captures accompany the numbered steps in *Process your first picture*, *Process a picture with a recipe* and *Stretch a channel or a picture*. Each row below records the source view, crop in source pixels, finished WebP size and the control or feature to mark. Coordinates in this record start at the top left. The guides mark controls and sample areas directly on the image.

### Source pictures and capture conditions

- PSF Studio 0.15.0-dev for Apple silicon, psf-guard commit `0e503bcda5e33a52054d82a4f8c6ceb4a18e101b`. The main capture executable had SHA-256 `7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`. The separately identifiable window used for native dialogs had the same code with a local bundle ID and ad hoc signature, SHA-256 `002beea09476bc1693fa350c0c4e91754008b6889550f4b31cdd746dbbce248d`.
- Native document windows were 1710 × 1023 points, captured at 3420 × 2046 physical pixels. Menus and file dialogs came from Computer Use. Canvas samples came directly from the bundled `psf-studio-mcp` helper. For processing captures, wait for `studio_wait_idle`, then check `studio_state` for completed tool steps, matching wanted and drawn panes and no omitted results. Capture the selected native window. For a registered sample, call `studio_sample` with divide 1.
- **Iris** uses a local copy of **Iris Nebula — LRGB walkthrough** with the user's saved L/R/G/B mix, separated RGB stars, finishing adjustments and drawn 8560 × 5731 crop. **Gulf** uses **Gulf of Mexico — HOO and RGB stars** at saved 65% group opacity. **SNR** uses **SNR G132 — SHO filaments**. The processing examples ran on separate local document copies. The server picker and save popover used an existing linked document.
- For the Iris opacity comparison, select Final picture and sample document rectangle (5550, 3070, 720, 420) with RGB stars first at 100%, then at the saved 60% (underlying opacity 0.6015625). Use the exact same sample and callout for both. In Gulf select RGB stars and press Y. The three samples use (4265, 2746, 600, 360), in pane order from the nebula to the final picture. For the SNR line comparison, select OIII, Ha and SII in turn in the D layout. The gray inputs and the final SHO pane use (7020, 3580, 1600, 960). The callout brackets the same filament bend in all four sources.
- To repeat the first-picture edit, add a **Tone and color** adjustment above the whole Iris picture in a local practice copy. Set Exposure to +0.25, select that row and press Y. Compare Undo after changing the value and Redo after undoing it. For the mixed-stretch exercise, add **Output stretch** inside **Color** and choose **All of Color** and **Luminance**. The demonstration used GHS, factor 0.45, local intensity 3, symmetry 0.29 and protection 0.06 to 0.75. Open the mask brush on this row. For the edge close-up, paint a stroke through (5160, 2890), (5375, 3075) and (5510, 3270) with radius 510, hardness 0.25 and opacity 0.65. Choose **Overlay** then **On**, use the D layout at zoom 0.38, centered at (5350, 3050), and capture the fade on the left of the core. This overlay, the L menu on Color and the editable title came from the separately signed local Iris window (executable SHA-256 `360e6c7a6b09b6f17cec1d6985c8cdf8b9d081f7570c8c9294ec463c4abfbe89`). Other Iris processing screenshots reproduce the published variant.
- In the server picker choose the Iris Nebula project, NGC 7023 target and **Iris Nebula — LRGB walkthrough** document. For the variant popover and the Gulf export controls, open the HOO document, return to Final picture and wait for the full rendering. Click its save mark to reveal **Save as a variant**. The completed-export status came from actually exporting the unlinked Gulf copy as a 16-bit TIFF with the drawn 7585 × 5038 crop.
- File chooser captures use the four first L/R/G/B stacked FITS inputs of the Iris document. Stage copies with readable `Iris_L.fits`, `Iris_R.fits`, `Iris_G.fits` and `Iris_B.fits` names. Choose **Choose stack files…**. Capture once before selecting, then Shift-select all four in list view. To repeat the Mac installation capture, mount the read-only 0.15 disk image built from the source revision above and open its Finder window. For the Windows file choices, show both installer filenames from the matching Windows x64 Actions build, artifact `15810096820`. That screenshot identifies the two packaged Windows installers in a file listing.
- The PSF Guard link was captured from the actual **StackColorPreviewPanel** React component and normal site styles at the same source revision, using its M31 component-test data (three completed RGB stacks). Render it at 1210 × 880 in Chrome 158.0.8127.108. The first-use dialog was captured from Studio by opening a test link for an unconnected local Guard origin at `http://localhost:3000`. Capture the address and **Add and open**. The demonstration stopped at the confirmation.
- Terminal screenshots use real zsh/tmux transcripts displayed in xterm.js (94 columns, Menlo 21 px, line height 1.2). For registration, type the documented two-line `codex mcp add` command and capture before Return. For configuration, inspect `codex mcp get psf-studio` with the documented path supplied as a temporary CLI configuration value. Capture the transport, command and argument fields. For the instance list, run `studio_list` through the bundled helper, project the actual instance and title fields for the three example windows, and mark the Iris row. This session used codex-cli 0.170.0. Instance numbers change on relaunch.
- Sources beginning with `assets/` are earlier published Studio captures. Their original build, native sampling and registration are recorded earlier in this file. The new WebPs crop and annotate those pixels. The per-step links to an existing stretch study use its original marked image. To repeat the new callouts, apply thin rounded outlines to the listed regions and encode WebP at quality 91 with the indicated aspect ratio.

### Screenshot crops and reshoot states

| Image under `psf-studio/assets/` | Source view and pixels | Crop (left, top, right, bottom) | Mark on reshoot | WebP |
|---|---|---|---|---|
| `step-add-l.webp` | l-menu, 3420 × 2046 | 13, 457, 590, 796 | Layer menu opened on Color, with L marked above the RGB inputs. | 577 × 339 |
| `step-add-server.webp` | new-server, 3420 × 2046 | 1238, 850, 2186, 1269 | Studio’s first-time connection dialog with the server address and Add and open marked. | 948 × 419 |
| `step-adjustment.webp` | adjustment-menu, 3420 × 2046 | 13, 456, 588, 1022 | The Adjustment menu open, with Tone and color marked. | 575 × 566 |
| `step-background.webp` | Iris / stretch-l, 3420 × 2046 | 2786, 684, 3412, 977 | Layered, HDR with the Background control marked. | 626 × 293 |
| `step-brush-canvas.webp` | mask-overlay, 3420 × 2046 | 847, 770, 1562, 1496 | Studio’s red painted-mask overlay fades into the unpainted dust at the marked edge, left of the bright core. | 715 × 726 |
| `step-brush-feather.webp` | Iris / brush, 3420 × 2046 | 605, 189, 2491, 291 | Mask brush toolbar with the Feather control marked. | 1150 × 62 |
| `step-choose-files.webp` | open-page, 3420 × 2046 | 1029, 534, 1700, 713 | Choose stack files under New picture from stack files. | 671 × 179 |
| `step-clipped.webp` | Iris / clip, 3420 × 2046 | 1690, 542, 2246, 912 | Blue clipping overlay at the marked dark pixels in Iris. Most nearby dust remains gray. | 556 × 370 |
| `step-core.webp` | Iris / stretch-l, 3420 × 2046 | 2786, 820, 3412, 1146 | Core compression marked above Core from, σ and Core size, px. | 626 × 326 |
| `step-crop.webp` | Iris / crop, 3420 × 2046 | 682, 257, 2700, 1910 | The saved Iris crop in the Crop tool. The outlined upper-left handle and the thirds grid locate the frame. | 1150 × 942 |
| `step-crop-size.webp` | Iris / crop, 3420 × 2046 | 1515, 198, 2781, 299 | Crop toolbar with the frame dimensions 8560 × 5731 px at the right. | 1150 × 92 |
| `step-d-layout.webp` | Iris / l-split, 3420 × 2046 | 1125, 61, 1494, 150 | Selected row and final picture selected in the canvas layout controls. | 369 × 89 |
| `step-document.webp` | iris-target, 3420 × 2046 | 1974, 551, 2813, 924 | NGC 7023 selected in Targets, its Iris Nebula LRGB walkthrough document selected in the adjacent column. | 839 × 373 |
| `step-export-crop.webp` | export-gulf, 3420 × 2046 | 2784, 1116, 3406, 1251 | Crop choices Auto, Whole and Drawn above the dimensions used for export. | 622 × 135 |
| `step-export-status.webp` | Gulf / export-done, 3420 × 2046 | 2789, 975, 3389, 1229 | The actual completed export status reads Exported Gulf of Mexico.tif. | 600 × 254 |
| `step-export-workspace.webp` | export-gulf, 3420 × 2046 | 2785, 1374, 3413, 1518 | Export workspace in the Workspace section of Final picture. | 628 × 144 |
| `step-file-names.webp` | file-names, 1760 × 896 | 379, 134, 708, 369 | Four FITS filenames ending in B, G, L and R identify the channels of the same Iris field. | 329 × 235 |
| `step-file-save.webp` | save-file, 740 × 408 | 24, 45, 720, 387 | The macOS Save dialog with the output filename entered and the Save button marked. | 696 × 342 |
| `step-files-open.webp` | files, 1760 × 896 | 1366, 764, 1750, 884 | The Open button enabled after selecting the four channel files. | 384 × 120 |
| `step-files-selected.webp` | files, 1760 × 896 | 365, 145, 1350, 375 | Four Iris FITS files selected together in Studio’s file chooser. | 985 × 230 |
| `step-fit.webp` | Iris / l-split, 3420 × 2046 | 1456, 66, 1691, 148 | Fit near the 1:1 control for 100% zoom. | 235 × 82 |
| `step-floor-l.webp` | Iris / stretch-l, 3420 × 2046 | 2786, 681, 3412, 1157 | Luminance Layered, HDR controls with Background and Sky floor marked. | 626 × 476 |
| `step-floor-r.webp` | Iris / stretch-r, 3420 × 2046 | 2786, 681, 3412, 1157 | Red Layered, HDR controls with Background and Sky floor marked. | 626 × 476 |
| `step-guard-link.webp` | guard-link, 1210 × 880 | 0, 19, 687, 139 | Combine channel stacks in PSF Guard with the Open M31 in PSF Studio link outlined. | 687 × 120 |
| `step-gulf-opacity.webp` | Gulf / stars, 3420 × 2046 | 2786, 554, 3412, 910 | Opacity 65% on the RGB stars group, above its Star stretch controls. | 626 × 356 |
| `step-gulf-pane-0.webp` | Gulf / three-0, 600 × 360 | 0, 0, 600, 360 | Layers up to Nebula at the same position in the Gulf. The outline marks a comparison patch in the dust. | 600 × 360 |
| `step-gulf-pane-1.webp` | Gulf / three-1, 600 × 360 | 0, 0, 600, 360 | Layers up to RGB stars at the same position in the Gulf. The outline marks a comparison patch in the dust. | 600 × 360 |
| `step-gulf-pane-2.webp` | Gulf / three-2, 600 × 360 | 0, 0, 600, 360 | Final picture at the same position in the Gulf. The outline marks a comparison patch in the dust. | 600 × 360 |
| `step-gulf-rgb.webp` | Gulf / stars, 3420 × 2046 | 2786, 1180, 3412, 1559 | RGB stars group uses Screen blending and the separated B, G and R star inputs. | 626 × 379 |
| `step-gulf-sxt.webp` | Gulf / removal, 3420 × 2046 | 2786, 555, 3412, 1104 | RC-Astro StarXTerminator set to run on R, G, B together. | 626 × 549 |
| `step-histogram.webp` | Iris / hist, 3420 × 2046 | 2786, 224, 3412, 587 | The final Iris histogram peaks at the left. Its clipping readout is marked beneath the chart. | 626 × 363 |
| `step-import-workspace.webp` | open-page, 3420 × 2046 | 1031, 936, 1832, 1069 | Import workspace on the Studio start page. | 801 × 133 |
| `step-installer-mac.webp` | installer, 1840 × 872 | 72, 63, 665, 257 | The PSF Studio app in its disk image, beside the Applications shortcut. | 593 × 194 |
| `step-installer-win.webp` | win-installers, 1840 × 872 | 389, 103, 1000, 262 | The Windows build includes a Setup EXE and an en-US MSI. The filenames pictured come from the 0.15 development build. | 611 × 159 |
| `step-iris-starless.webp` | assets/iris-before.webp, 1200 × 720 | 0, 0, 1200, 720 | Starless Iris with the blue fold and adjoining dark notch outlined. | 1150 × 690 |
| `step-iris-stars.webp` | Iris / stars, 3420 × 2046 | 2786, 556, 3412, 962 | RGB stars group with its saved opacity marked. | 626 × 406 |
| `step-iris-stars-full.webp` | Iris / dark-full, 720 × 420 | 0, 0, 720, 420 | The same Iris star field at 100% group opacity. The box encloses the same comparison patch. | 720 × 420 |
| `step-iris-stars-saved.webp` | Iris / dark-saved, 720 × 420 | 0, 0, 720, 420 | The same Iris star field at 60% group opacity. The box encloses the same comparison patch. | 720 × 420 |
| `step-iris-title.webp` | Iris / stars, 3420 × 2046 | 260, 64, 922, 155 | The window title identifies the Iris Nebula LRGB walkthrough variant. | 662 × 91 |
| `step-layers-gulf.webp` | Gulf / palette, 3420 × 2046 | 8, 1348, 593, 1708 | Nebula with Ha as red and OIII as teal. | 585 × 360 |
| `step-layers-snr.webp` | SNR G132 / palette, 3420 × 2046 | 8, 987, 593, 1481 | The expanded SHO Nebula group with SII as red, Ha as green and OIII as blue. | 585 × 494 |
| `step-luminance.webp` | assets/model-luminance-layer.webp, 1472 × 808 | 0, 0, 1472, 808 | L as luminance at 100% above the additive red, green and blue layers, beside the finished Iris. | 1150 × 631 |
| `step-mixer.webp` | Iris / mixer, 3420 × 2046 | 2786, 564, 3412, 1200 | Color mixer with the saved red, green and magenta channel changes marked. | 626 × 636 |
| `step-models.webp` | settings, 3420 × 2046 | 989, 1268, 2433, 1397 | Seiza noise model in Settings, with its installed status at the right. | 1150 × 103 |
| `step-open-document.webp` | iris-target, 3420 × 2046 | 2622, 1566, 2811, 1674 | Open enabled after selecting the saved server document. | 189 × 108 |
| `step-open-server.webp` | open-page, 3420 × 2046 | 1033, 1260, 1850, 1439 | Choose a server and target on the Studio start page. | 817 × 179 |
| `step-output.webp` | Iris / output, 3420 × 2046 | 2786, 655, 3412, 1240 | GHS Output stretch on Color with the Luminance channel strategy and Symmetry point marked. | 626 × 585 |
| `step-output-scope.webp` | Iris / output, 3420 × 2046 | 2786, 1585, 3412, 1783 | All of Color highlighted under Applies to for the selected Output stretch. | 626 × 198 |
| `step-palette-gulf.webp` | Gulf / palette, 3420 × 2046 | 2786, 557, 3412, 1069 | Nebula inspector with HOO selected and the contributing input channels below. | 626 × 512 |
| `step-palette-snr.webp` | SNR G132 / palette, 3420 × 2046 | 2786, 594, 3412, 1106 | Nebula inspector with SHO selected and the contributing input channels below. | 626 × 512 |
| `step-pass-gulf.webp` | assets/study-gulf-controls-ghs.webp, 620 × 756 | 0, 120, 620, 531 | GHS inspector with Stretch factor and Local intensity marked for Gulf of Mexico. | 620 × 411 |
| `step-pass-snr.webp` | assets/study-snr-controls-ghs.webp, 620 × 756 | 0, 120, 620, 531 | GHS inspector with Stretch factor and Local intensity marked for SNR G132. | 620 × 411 |
| `step-presence.webp` | Iris / tone, 3420 × 2046 | 2786, 993, 3412, 1303 | Texture, Clarity, Dehaze, Vibrance and Saturation for the Iris Color group. | 626 × 310 |
| `step-problems.webp` | problems, 3420 × 2046 | 2630, 66, 3414, 468 | The Problems popover reports None for this completed picture. | 784 × 402 |
| `step-quarter.webp` | Iris / quarter, 3420 × 2046 | 2786, 585, 3412, 918 | The selected Tone and color adjustment shows Exposure at +0.25 stop. | 626 × 333 |
| `step-recipe.webp` | recipe-menu, 3420 × 2046 | 8, 389, 590, 990 | Recipe above the menu of broadband and narrowband choices. | 582 × 601 |
| `step-recipe-gulf.webp` | recipe-menu, 3420 × 2046 | 10, 387, 590, 990 | Narrowband with RGB stars highlighted in the Recipe menu. | 580 × 603 |
| `step-recipe-iris.webp` | recipe-menu, 3420 × 2046 | 10, 387, 590, 990 | RGB with RGB stars highlighted in the Recipe menu. | 580 × 603 |
| `step-recipe-snr.webp` | recipe-menu, 3420 × 2046 | 10, 387, 590, 990 | Narrowband highlighted in the Recipe menu. | 580 × 603 |
| `step-redo.webp` | Iris / undone, 3420 × 2046 | 951, 65, 1154, 154 | Redo enabled after undoing the exposure change. | 203 × 89 |
| `step-register.webp` | term-register, 1300 × 128 | 0, 1, 849, 86 | Terminal command with the quoted path to the MCP helper inside PSF Studio.app. | 849 × 85 |
| `step-remove-iris.webp` | Iris / tools, 3420 × 2046 | 2786, 552, 3412, 1330 | Star removal is on. The selected L step uses RC-Astro StarXTerminator. | 626 × 778 |
| `step-rename.webp` | edit-title, 3420 × 2046 | 279, 68, 1289, 149 | Iris variant title in edit mode beside the Return and Escape instructions. | 1010 × 81 |
| `step-run-tools.webp` | Iris / tools, 3420 × 2046 | 2786, 972, 3405, 1157 | Run tools in the Star removal inspector. | 619 × 185 |
| `step-runtime.webp` | settings, 3420 × 2046 | 989, 1647, 2433, 1772 | ONNX Runtime below the Seiza models in Settings. | 1150 × 100 |
| `step-scope.webp` | Iris / tone, 3420 × 2046 | 2786, 1474, 3412, 1626 | All of Color selected under Applies to. | 626 × 152 |
| `step-sdr.webp` | Iris / sdr, 3420 × 2046 | 2786, 555, 3412, 872 | Compress highlights with Compress to and Knee marked. | 626 × 317 |
| `step-server-picture.webp` | export-gulf, 3420 × 2046 | 294, 67, 893, 148 | Gulf of Mexico document open in Studio with the cloud mark beside its title. | 599 × 81 |
| `step-sharp.webp` | Iris / unsharp, 3420 × 2046 | 2786, 552, 3412, 960 | Final Unsharp mask with Amount and Radius marked. | 626 × 408 |
| `step-snr-ha-0.webp` | SNR G132 / ha-0, 1600 × 960 | 330, 320, 998, 740 | The same bend marked in the Ha channel. | 668 × 420 |
| `step-snr-oiii-0.webp` | SNR G132 / oiii-0, 1600 × 960 | 330, 320, 998, 740 | The same bend marked in the OIII channel. | 668 × 420 |
| `step-snr-oiii-1.webp` | SNR G132 / oiii-1, 1600 × 960 | 330, 320, 998, 740 | The same bend marked in the final SHO picture. | 668 × 420 |
| `step-snr-sii-0.webp` | SNR G132 / sii-0, 1600 × 960 | 330, 320, 998, 740 | The same bend marked in the SII channel. | 668 × 420 |
| `step-snr-sxt.webp` | SNR G132 / removal, 3420 × 2046 | 2786, 579, 3412, 1085 | StarXTerminator selected for SII, Ha and OIII together. | 626 × 506 |
| `step-stack-panes.webp` | Iris / stack, 3420 × 2046 | 687, 800, 2769, 1513 | The linear red stack with a view stretch at left and the same dust and bright core in the finished image at right. | 1150 × 394 |
| `step-stack-row.webp` | assets/model-red-input.webp, 1616 × 685 | 0, 0, 581, 684 | Stack at the bottom of the expanded red input, below sharpening and the other input steps. | 581 × 684 |
| `step-stdio.webp` | term-config, 1300 × 128 | 0, 0, 914, 111 | MCP configuration output showing the stdio transport, the helper command and an empty argument list. | 914 × 111 |
| `step-stretch-panes.webp` | Iris / l-split, 3420 × 2046 | 685, 805, 2772, 1514 | Processed luminance at left, final color at right, with the Iris reflection core marked in the selected input. | 1150 × 391 |
| `step-stretch-row.webp` | assets/model-red-input.webp, 1616 × 685 | 0, 0, 581, 401 | The selected Stretch row near the top of the red input steps. | 581 × 401 |
| `step-tiff.webp` | export-gulf, 3420 × 2046 | 2784, 842, 3406, 1128 | TIFF format and 16-bit depth selected in Final picture. | 622 × 286 |
| `step-titles.webp` | term-titles, 1300 × 128 | 0, 0, 772, 104 | Live studio_list titles with the Iris Nebula LRGB walkthrough instance marked. | 772 × 104 |
| `step-tone.webp` | Iris / tone, 3420 × 2046 | 2786, 561, 3412, 1001 | Tone and color with Exposure and Contrast marked above Whites and Blacks. | 626 × 440 |
| `step-undo.webp` | Iris / lift, 3420 × 2046 | 951, 65, 1154, 154 | Undo enabled after changing Exposure. | 203 × 89 |
| `step-variant.webp` | save-menu, 3420 × 2046 | 290, 72, 1190, 221 | Save mark beside the Gulf picture title and the open Save as a variant menu. | 900 × 149 |
| `step-workflow.webp` | assets/model-red-input.webp, 1616 × 685 | 0, 0, 582, 685 | Red input tree with Star removal, Noise reduction and Sharpening outlined above Stack. Read from the bottom up. | 582 × 685 |
| `step-y-example.webp` | Iris / quarter, 3420 × 2046 | 686, 925, 2770, 1412 | Three registered views at +0.25 stop, with the Iris core outlined in the middle pane. | 1150 × 269 |

## Find the above-white part of the Iris core · December 3, 2026

Capture the saved **Iris Nebula — LRGB walkthrough** in PSF Studio 0.15.0-dev for Apple silicon, psf-guard commit `0e503bcda5e33a52054d82a4f8c6ceb4a18e101b`. The native executable has SHA-256 `7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`. The source was a detached copy of the cropped Iris workspace documented in “Cropped Iris LRGB walkthrough and HDR comparison.” Keep its LRGB layers, saved stars opacity, drawn 8560 × 5731 crop, two stops of headroom, picture Knee 0.75 and Above white set to Clip.

Use a 1710 × 1023 pt native window at 2× scale. Choose the single **Final picture** pane and **Fit**. Wait for both the histogram and picture to finish. Capture the window, hide only **Compress highlights** using its visibility control, wait again and capture it a second time. The native Fit captures had no pending tools, missing steps, failed samples or work in progress. Both histograms sampled 1,048,576 pixels. With the layer visible, zero samples exceeded SDR white. With it hidden, one sample exceeded SDR white and none were clipped. Native Fit PNG hashes, visible then hidden: `b01e5e2cdee6ad1234375f49f4c8b2267d2feb30c7960a51da340eb496a7fc0f`, `590ee1e4605fd93c95c664ee044e58c0fd84570dbfae0deb7a37f003cb2b78af`.

Enlarge the bright core with center (5498, 2805) in document pixels and zoom 3.0. Turn on **In HDR range** and wait for the same readiness checks. The false-color capture uses Studio’s native overlay. The PNG hash is `db91949f346bdf04da038244137482d1560df22b625d3ff601f4e14f6754ecd8`. Crop rectangles below are left, top, right and bottom of the 3420 × 2046 native window PNGs. Resize with Lanczos and keep annotations outside the marked samples.

| Site image | Source and crop | Annotation and output |
| --- | --- | --- |
| `iris-hdr-layer.webp` | Both Fit captures, (21, 648, 585, 752) from each | Arrange the visible row above the hidden row on a 780 × 226 canvas. Label SDR and HDR in the margin and circle each visibility icon. WebP quality 94. |
| `iris-hdr-locator.webp` | Fit, compression hidden, (697, 468, 2760, 1852) | Resize to 850 × 570. Draw the ring at (530, 216) on the resized image, around the core enlarged in the next view. WebP quality 92. |
| `iris-hdr-range.webp` | Zoom 3.0, compression hidden, overlay on, (745, 380, 2575, 1770) | Resize to 850 × 646. Mark the amber rim at native (1430, 499) and the magenta center at (1450, 1240). WebP quality 92. |
| `iris-hdr-export.webp` | Fit, compression hidden, (2790, 612, 3408, 1248) | Keep the inspector at 618 × 636, from HDR through the selected AVIF format and drawn crop dimensions. WebP quality 95. |

The neutral reference patches are generated test images. Rebuild the SDR PNG and 10-bit PQ AVIF with `scripts/studio-hdr-reference.py`. Their neutral linear-light levels are 0, 0.18, 1, 2 and 4 times reference white. The PQ image uses the same 203-nit white as Studio’s HDR AVIF writer.

## Pixel math templates, results and oxygen coverage · December 3, 2026

Use PSF Studio 0.15.0-dev for Apple silicon from psf-guard commit `0e503bcda5e33a52054d82a4f8c6ceb4a18e101b`. The native executable has SHA-256 `7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`. These captures used detached copies of the saved walkthroughs. Keep the prepared stacks, registered tool outputs, input stretches and layer order. The examples are local working states.

| Source picture | Comparison and framing in document pixels (left, top, width, height) |
| --- | --- |
| Iris Nebula — LRGB walkthrough, `db-93617230-p1-t1-c0428e86-new-4c5f8e76` | Set picture HDR off. Append Pixel math to the Color group, above its Color mixer. The group uses luminance and excludes the returned RGB stars. Compare the group before and after this step at (4090, 2350, 2048, 1320). |
| Gulf of Mexico — HOO and RGB stars, `db-e075b4ec-p12-t12-215c00a1-new-c1324781` | Append Pixel math to the HOO Nebula group for Foraxx, HOO. For the broadband examples, add a Color part using the same document’s R, G and B inputs and append Pixel math to that group. Compare the selected group at (3420, 2250, 2020, 1320). |
| SNR G132 — SHO filaments, `db-93617230-p6-t6-c0428e86-0a05b391` | Append Pixel math to the Nebula group. Use SII/red, Ha/green, OIII/blue for Foraxx, SHO. For the separate Green reduction example, set the three input colors to Ha/red, OIII/green, SII/blue. Keep the saved group opacity and input stretches. Compare at (7140, 3510, 1680, 1120). |

For each template, use the exact mode and expressions in the Studio 0.15 template of that name. Keep the same registration and scale on both sides. Use the Before, selected row and final picture layout, center the canvas on the region at zoom 0.32 and wait for Studio to finish updating. Check the requested and drawn rows agree and the status has no failed samples, missing tool results or omitted steps. Read pane 0 before the step and pane 1 after it with the bundled MCP’s `studio_sample`, using display divisor 1. Use the same before sample for repeated comparisons of the same group and framing. The native CPU-rendered sample is at full document resolution. Resize it to 840 pixels wide using Lanczos and save the result plates as JPEG quality 92 with 4:4:4 chroma. This lets the PDF embed the photographic images directly. The site and PDF supply the before/after labels. Each template replaces the previous formula on the same step.

For the range comparison on Iris, use `t * 2` in One for RGB. Sample the selected step first with As computed, then with Rescale after the full-picture measurement finishes. The median red value in this crop was 0.56164 and 0.26800 respectively. For the SNR mask, start with the saved SHO picture and disable the test Pixel math step on Nebula. Add a top Pixel math adjustment with `mtf(0.25, t)` and assign a new shared mask to it, Strong. Set the mask expression to `rescale(OIII, 0.1, 0.5)`, Reach 1.00, Smoothing 0.0 px, without touch-ups. Capture Before and selected row on the adjustment. For the gray field select the shared mask and use its Mask view in the single pane. The marked sky had zero coverage.

Native UI crops use a 1710 × 1023 pt Retina window captured at 3420 × 2046 pixels. Crop coordinates in the table are left, top, right and bottom. The menu is a fresh crop of the Gulf menu source from “Illustrated Studio walkthroughs” in this record. The new-mask control uses the SNR Unsharp mask layer’s inspector. The single field shows Midtones in Iris. Capture the complete template list with a one-expression Pixel math row selected on SNR, the Split fields with Ha into red on Gulf, and the mask inspector with OIII filament selected. Use WebP quality 95, method 6, for controls. Source names in the table identify the image that was captured. For result rows, `-0` denotes the preceding pane and `-1` the selected step. Mark positions use fractions of the source width and height, with label offsets in final image pixels.

| Published asset | Native source | Crop or annotation | Output (px) |
| --- | --- | --- | --- |
| `math-menu.webp` | `adjustment-menu.jpg` | Native crops (15,466,588,527) and (15,1338,588,1476), joined with a 6 px gap; mark Adjustment and Pixel math. | 573 × 205 |
| `math-new-mask.webp` | `snr/new-mask-ui.png` | Native crop (2798, 1349, 3409, 1556), outlined [(139, 129, 595, 192)] | 611 × 207 |
| `math-single-field.webp` | `iris/midtones-ui.png` | Native crop (2795, 568, 3409, 894), outlined [(3, 248, 605, 312)] | 614 × 326 |
| `math-templates.webp` | `snr/templates-ui.png` | Native crop (2795, 892, 3409, 1303), outlined [] | 614 × 411 |
| `math-split-fields.webp` | `gulf/ha-red-ui.png` | Native crop (2795, 689, 3409, 1112), outlined [(195, 5, 294, 65)] | 614 × 423 |
| `math-mask-field.webp` | `snr/mask-preview-ui.png` | Native crop (2792, 233, 3409, 619), outlined [] | 617 × 386 |
| `math-iris-midtones-0.jpg` | `iris/midtones-0.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-exposure-1.jpg` | `iris/exposure-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-midtones-1.jpg` | `iris/midtones-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-contrast-1.jpg` | `iris/contrast-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-saturation-1.jpg` | `iris/saturation-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-white-balance-1.jpg` | `iris/white-balance-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-invert-1.jpg` | `iris/invert-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-gulf-foraxx-hoo-0.jpg` | `gulf/foraxx-hoo-0.png` | Native sample 2020 × 1320, full field resized to 840 px wide | 840 × 549 |
| `math-gulf-foraxx-hoo-1.jpg` | `gulf/foraxx-hoo-1.png` | Native sample 2020 × 1320, full field resized to 840 px wide | 840 × 549 |
| `math-gulf-ha-red-0.jpg` | `gulf/ha-red-0.png` | Native sample 2020 × 1320, full field resized to 840 px wide | 840 × 549 |
| `math-gulf-ha-red-1.jpg` | `gulf/ha-red-1.png` | Native sample 2020 × 1320, full field resized to 840 px wide | 840 × 549 |
| `math-gulf-oxygen-gb-1.jpg` | `gulf/oxygen-gb-1.png` | Native sample 2020 × 1320, full field resized to 840 px wide | 840 × 549 |
| `math-snr-green-reduction-0.jpg` | `snr/green-reduction-0.png` | Native sample 1680 × 1120, full field resized to 840 px wide | 840 × 560 |
| `math-snr-green-reduction-1.jpg` | `snr/green-reduction-1.png` | Native sample 1680 × 1120, full field resized to 840 px wide | 840 × 560 |
| `math-snr-foraxx-sho-0.jpg` | `snr/foraxx-sho-0.png` | Native sample 1680 × 1120, full field resized to 840 px wide | 840 × 560 |
| `math-snr-foraxx-sho-1.jpg` | `snr/foraxx-sho-1.png` | Native sample 1680 × 1120, full field resized to 840 px wide | 840 × 560 |
| `math-iris-midtones-1-marked.jpg` | `iris/midtones-1.png` | Native sample 2048 × 1320, full field resized to 840 px wide; markers [('Dust', 0.49, 0.53, -63, 57), ('Dark pocket', 0.255, 0.39, -57, -63)] | 840 × 541 |
| `math-gulf-ha-red-1-marked.jpg` | `gulf/ha-red-1.png` | Native sample 2020 × 1320, full field resized to 840 px wide; markers [('Bright rim', 0.125, 0.3, 47, -65), ('Dark lane', 0.49, 0.65, 77, 60)] | 840 × 549 |
| `math-snr-mask-marked.jpg` | `snr/mask.png` | Native sample 1680 × 1120, full field resized to 840 px wide; markers [('Filament', 0.19, 0.37, 50, 78), ('Sky', 0.82, 0.69, -46, 63)] | 840 × 560 |
| `math-snr-masked-picture-0-marked.jpg` | `snr/masked-picture-0.png` | Native sample 1680 × 1120, full field resized to 840 px wide; markers [('Filament', 0.19, 0.37, 50, 78), ('Sky', 0.82, 0.69, -46, 63)] | 840 × 560 |
| `math-snr-masked-picture-1-marked.jpg` | `snr/masked-picture-1.png` | Native sample 1680 × 1120, full field resized to 840 px wide; markers [('Filament', 0.19, 0.37, 50, 78), ('Sky', 0.82, 0.69, -46, 63)] | 840 × 560 |
| `math-iris-as-computed.jpg` | `iris/as-computed.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |
| `math-iris-rescale.jpg` | `iris/rescale.png` | Native sample 2048 × 1320, full field resized to 840 px wide | 840 × 541 |

## Paint, gradient and brightness masks in Studio

Captured December 3, 2026, in PSF Studio 0.15 on macOS. The native executable from `theatrus/psf-guard` commit `0e503bcda5e33a52054d82a4f8c6ceb4a18e101b` has SHA-256 `7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`. The 1710 × 1023 pt Retina window produced screenshots at 3420 × 2046 px. The control images below use crops of these windows. The picture and mask images are settled region captures from Studio’s bundled MCP helper, using `studio_sample` at display divisor 1. These are SDR renderings.

Use detached local copies of **Iris Nebula — LRGB walkthrough** (the cropped, luminance-balanced document, store `db-93617230-p1-t1-c0428e86-new-4c5f8e76`) and **Gulf of Mexico — HOO and RGB stars** (store `db-e075b4ec-p12-t12-215c00a1-new-c1324781`). Keep each saved layer stack and use a separate copy for each example. Set the picture to SDR. Add the new adjustment above the whole composition at full layer opacity. For the result, select that row, press **Y** and wait for each pane to draw the requested row with no tools or steps missing. Capture Before and the selected adjustment’s result at the same region. For a painted or radial mask, select the adjustment’s mask row under **Masks**, use a single pane and **Mask**, wait for the grayscale mask and sample that pane. Studio omits a brightness range from its grayscale mask preview, so use the Saturation inspector and the two picture panes for this example.

- **Painted Iris dust.** Set Tone and color Exposure to +0.80. At zoom 0.32, use a stroke through document pixels (4935, 2880), (5100, 3050) and (5000, 3260). Radius is 250 document pixels, hardness 0.25 and brush opacity 0.80. For the toolbar shot, select the same adjustment in one pane, choose Mask brush, Paint and Size 40 px, Feather 75%, Opacity 80%. Studio reports 250 document pixels for this brush radius at the captured zoom and Retina scale. Capture the toolbar and sample document region (4090, 2350), size 2048 × 1320, for the mask and both picture panes.
- **Radial Gulf rim.** Set Tone and color Exposure to −0.25. Draw a radial, adding gradient from (3670, 2646) to (4210, 3010). The ellipse has radii 540 and 364 pixels, zero rotation, Feather 50% and 100% gradient opacity. Select Mask gradient on the adjustment for the Radial, Add and Feather controls. Sample (2820, 1950), size 2048 × 1320, for the mask and both picture panes. The grayscale source was captured with exactly this gradient before lowering Exposure to the published value. Exposure changes the picture inside the gradient and leaves its geometric coverage intact.
- **Iris midtones by brightness.** From the same Iris picture add Saturation, set it to 1.60, then capture the inspector before adding a range. Choose Mask by brightness. Set From 0.22, To 0.48 and Softness 0.09 and capture the inspector again. Use the same Iris region and paired panes as the painted example. The only new enabled adjustment in this comparison is Saturation.
- The SNR G132 computed mask example reuses the four original `math-*` figures in the Pixel math capture record. That record gives the SHO document, OIII expression, grayscale mask, masked result and the positions of the two marks.

All control boxes below are in native screenshot pixels, given as (left, top, right, bottom). Outline boxes are relative to their crop. Where several areas are joined, keep their native scale, align them at the left with an 8 px gap, mark the controls and encode as WebP quality 95. For each paired or grayscale region, resize the complete 2048 × 1320 image to 880 × 567 and export JPEG quality 92, 4:4:4. Marks list their label, fractional x and y in that region, then the label offset in output pixels.

| Published image | Captured source | Crops and outlines, or marks | Output pixels |
| --- | --- | --- | --- |
| `mask-iris-brush-controls.webp` | `iris/paint-toolbar-ui.png` | `[((610, 213, 1238, 292), []), ((1242, 213, 1635, 292), [(4, 7, 389, 72)]), ((1644, 213, 1946, 292), [(84, 4, 200, 71)]), ((1963, 213, 2361, 292), [(7, 7, 391, 72)])]` | 628 × 340 |
| `mask-iris-brightness-button.webp` | `iris-range/sat-new-ui.png` | `[((2793, 572, 3406, 676), [(3, 45, 597, 100)]), ((2793, 1174, 3406, 1298), [(5, 53, 601, 115)])]` | 613 × 236 |
| `mask-iris-brightness-range.webp` | `iris-range/sat-controls-ui.png` | `[((2793, 1174, 3406, 1367), [(4, 43, 600, 186)])]` | 613 × 193 |
| `mask-iris-brush-before.jpg` | `iris/paint-result-0.png` | `[('Dust fold', 0.49, 0.53, 67, 63), ('Dark pocket', 0.255, 0.39, -40, -59)]` | 880 × 567 |
| `mask-iris-brush-after.jpg` | `iris/paint-result-1.png` | `[('Dust fold', 0.49, 0.53, 67, 63), ('Dark pocket', 0.255, 0.39, -40, -59)]` | 880 × 567 |
| `mask-iris-brush-coverage.jpg` | `iris/paint-mask.png` | `[('Dust fold', 0.49, 0.53, 67, 63), ('Dark pocket', 0.255, 0.39, -40, -59)]` | 880 × 567 |
| `mask-gulf-radial-before.jpg` | `gulf/gradient-dim-0.png` | `[('Bright rim', 0.415, 0.527, -66, 65), ('Dark inlet', 0.79, 0.79, 32, -58)]` | 880 × 567 |
| `mask-gulf-radial-after.jpg` | `gulf/gradient-dim-1.png` | `[('Bright rim', 0.415, 0.527, -66, 65), ('Dark inlet', 0.79, 0.79, 32, -58)]` | 880 × 567 |
| `mask-gulf-radial-coverage.jpg` | `gulf/gradient-mask.png` | `[('Bright rim', 0.415, 0.527, -66, 65), ('Dark inlet', 0.79, 0.79, 32, -58)]` | 880 × 567 |
| `mask-iris-brightness-before.jpg` | `iris-range/sat-result-0.png` | `[('Warm dust', 0.295, 0.19, -54, 65), ('Blue core', 0.68, 0.22, 54, 54)]` | 880 × 567 |
| `mask-iris-brightness-after.jpg` | `iris-range/sat-result-1.png` | `[('Warm dust', 0.295, 0.19, -54, 65), ('Blue core', 0.68, 0.22, 54, 54)]` | 880 × 567 |
| `mask-gulf-radial-controls.webp` | `gulf/gradient-dim-controls-ui.png` | `[((610, 213, 1236, 292), [(493, 3, 621, 71)]), ((1240, 213, 1604, 292), [(108, 3, 221, 71)]), ((2793, 773, 3406, 837), [(3, 7, 596, 59)])]` | 626 × 238 |

## Start a picture with a built-in recipe

Captured December 3, 2026, in PSF Studio 0.15 on macOS. The native executable from `theatrus/psf-guard` commit `0e503bcda5e33a52054d82a4f8c6ceb4a18e101b` has SHA-256 `7c5f79c541882e82e96683ac737d6cda35f26aa548b49df3f15b86c1c86bfd32`. The window measured 1710 × 1023 pt and produced a 3420 × 2046 px Retina capture. Source windows were saved in `/tmp/studio-start-recipes.L7ohSp/first/`. All coordinates below are native window pixels in (left, top, right, bottom) order, including the gold outlines.

For the first three images, open the four 9576 × 6388 mono stacks `Iris_L.fits`, `Iris_R.fits`, `Iris_G.fits` and `Iris_B.fits` together from `/tmp/studio-walk-steps.QN91Jn/Iris channel stacks/` in a new local document. Keep the initial stretches, SDR display and Fit framing. Choose **RGB**. Close **Picture setup** with **Show the canvas**, expand **Color** and capture the settled window. Switch to **LRGB**, open **Picture setup** and capture the selected recipe card. Return to the canvas, expand **Luminance** and **Color**, and capture the matching window. Check that all four inputs are present and each pane has drawn the requested result.

For the last image, open a detached copy of **Iris Nebula — LRGB walkthrough**, store `db-93617230-p1-t1-c0428e86-new-4c5f8e76`, with its prepared inputs and separated stars. Apply **RGB with RGB stars** to the copy. Open **Picture setup** and expand the two groups under **Combine**. Capture their initial arrangement before adding L inside Color. This capture reuses the previously separated stars.

| Published image | Source window | Crop and annotation | Output pixels |
| --- | --- | --- | --- |
| `start-recipe-choices.webp` | `LRGB-setup.png` | Crop the Recipe heading (712,470,1148,524) and the three card titles in their displayed order (716,535,1152,616), (1152,535,1588,616) and (1588,535,2024,616). Stack the four crops at native scale with 7 px gaps. Outline the selected LRGB title (1155,537,1583,613). | 436 × 318 |
| `start-recipe-rgb-mix.jpg` | `RGB-canvas.png` | Crop the tree (12,518,583,995) and mark Color (23,535,577,632). Pair it with the Iris core (1485,765,2285,1485). | 990 × 517 |
| `start-recipe-lrgb-mix.jpg` | `LRGB-canvas.png` | Crop the tree (12,518,583,1233). Mark Luminance (23,535,577,632) and Color (23,766,577,864). Use the same core crop (1485,765,2285,1485). | 990 × 517 |
| `start-recipe-iris-groups.webp` | `iris-stars-setup.png` | Crop (15,867,582,1801). Mark RGB stars (25,877,574,983) and Color (25,1350,574,1450). | 567 × 934 |

Use a 4 px gold outline on the original window crops. For each tree and canvas pair, align the crops at the top with an 8 px gap on a dark background. Scale the joined image with Lanczos and export JPEG quality 93, 4:4:4. Export the two control crops as WebP quality 95.

## PSF Guard 0.15 release and Studio snapshot guide · December 4, 2026

### Studio on macOS

Captured native Studio windows from commit `37188c01835d7e81e6d0c8940f163d37f200433f` (same source tree as `b8654179`). The executable’s SHA-256 is `6124553c13e4cb9e6cb0f5526086986799f634fcb2ca11f2601d22c0fcd429bb`. The window was 1220 × 1582 pt including the title bar, captured at 2440 × 3164 px. The source was a separate, local single-channel picture made from the real Sh2 157 H-alpha stack with `psf-guard-cli studio --channel ha=<stack.fits> --no-open`. The local input measured 6248 × 4176 px. These figures use no server connection.

Start with the H-alpha layer at 100% opacity and no prior edits. Take a snapshot named **Full nebula**. Set the layer to 65%, then restore **Full nebula**. Studio adds **Before “Full nebula”**. The next table uses native screenshot pixels, measured from the top left. Gold rounded outlines are four pixels wide, relative to the crop. Save the control crops at WebP quality 96 and the image crop at quality 94.

| Published file in psf-studio/assets | State and reshoot | Crop and annotation |
| --- | --- | --- |
| snapshot-take.webp | Select **Full nebula**. Show the two snapshot names, **Take snapshot** and the restored **Opened** entry in History. | From (12, 1038), 585 × 430. Outline (9, 57) to (239, 125). |
| snapshot-restore.webp | Click **Before “Full nebula”**. The layer returns to 65% and History shows the opacity edit. | From (12, 1038), 585 × 470. Outline (8, 121) to (364, 213). |
| highlight-region.webp | With **Full nebula** restored, use the local Studio helper to mark a picture region at (2550, 1120), 550 × 470 image pixels. Capture the native window with the yellow ellipse and number 1 visible. | From (780, 1080), 900 × 660. Scale to 720 × 528. The yellow mark is drawn by Studio. |
| gradient-strength.webp | Return to the 65% treatment and clear the highlight. Select the H-alpha layer. Add a radial gradient from (2825, 1355) to (3350, 1800), strength 40%, feather 50%. Show its inspector. | From (1814, 2418), 602 × 103. |

### PSF Guard in Chrome

Captured in Google Chrome 158.0.8127.109 on macOS with Playwright 1.64.1, using a 1× device scale and 100% zoom. The server was a local 0.15.0 release-prep build from `b8654179` with its own registry and cache. The browser used the production frontend build. Files below are in `assets/`.

| Published file | Source, state and reshoot | Viewport and crop |
| --- | --- | --- |
| lights-only-015.webp | Open the export dialog for Alpha M44 in the isolated end-to-end catalog. Leave **Include ungraded lights** on and turn **Include calibration frames** off. Capture the summary and both checkboxes before downloading. | 1480 × 1020. Capture the 482 × 750 dialog element and keep its upper 482 × 269 px. |
| processing-tools-015.webp | Open **Settings › Processing › Processing tools**. This Mac has RC-Astro and both Seiza models ready on the server. Capture the installed tool rows. | 1480 × 1020. From (275, 402), 990 × 391 px. |
| overscan-015.webp | Create an isolated catalog from the first B-filter M44 FITS frame in the end-to-end fixture. Open **Settings › Processing › Calibration › Rigs** and expand the Ultracat108 / ASI6200MM Pro rig. Capture its Overscan section with the default fields and disabled save button. | 1480 × 1020. Capture the entire Overscan section element, 976 × 551 px. |
| templates-015.webp | In the same catalog, open **Rig setup › Target Scheduler templates**. Capture the B template and its one-plan usage count. The row shows gain 100, offset 30, binning 1 and exposure 60 s. | 1480 × 1020. Capture the templates section element, 756 × 162 px. |
| studio-browser-015.webp | In the isolated imaging-rig fixture build a B stack from the three Project Alpha lights with calibration off and ungraded lights included. Prepare the picture from that server stack, save it as **Praesepe in blue** with its stack fingerprint and open its saved revision in PSF Guard. Select **Final picture** and wait for the server-rendered star field to load. | 1440 × 960. From (40, 84), 1360 × 760 px. |
| osc-split-015.webp | Create an isolated catalog with three 60 s synthetic RGGB FITS lights, filter L-eXtreme, 768 × 512 pixels. Build the stack and let its suggested dual-narrowband split finish. Capture the selector and the list of produced channels on the project's Stacks page. This is a control illustration using generated test inputs. | 1440 × 960. Capture the **Split into** control and its explanatory text as one element, 1274 × 81 px. |

## Studio HDR guide · Starfront UltraCat 131 · 2026-12-07

The eight `psf-studio/assets/uc131-{heart,g132}-*` files are picture exports
and derived comparison maps. Source catalog: `starfront-ultracat131`,
`db-93617230`. The examples use new local documents, independent of the
saved project pictures.

| Example | Guard stack (group 0) | Final HDR to SDR settings |
|---|---|---|
| Heart of the Soul Nebula · Hα | Project 2, 196 × 600 s, job `46db9cdfa4df53d0145811380860f2e15b35962dded5b3c2c0830fd4c9bb6b97` | Starts at 0.80, Scale 32 px, Detail 0 |
| SNR G132 · OIII | Project 6, 240 frames, job `36a11444a22c7f4b7fa858576247eec01140c750b54b24deb27c8c44487139fd` | Starts at 0.68, Scale 16 px, Detail 0.25 |

Use group-0.fits from each job. From the 9576 × 6388 linear stack, take the
first 6384 stored rows and average 6 × 6 blocks to 1596 × 1064 before
stretching. The example exports all use that same field and resolution.

- **HDR AVIF and gain-map JPEG.** Open the reduced stack in PSF Studio
  (macOS standalone bundle, version 0.15.0-dev). Show the band as a single
  neutral white layer at full opacity. Use the first Layered, HDR stretch
  with Background 0.15, two stops of picture headroom and Knee 0.75.
  Export the final picture in AVIF, HDR and JPEG with a gain map. Also export
  a float FITS as the reference for the compression map.
- **SDR JPEG.** Add the final HDR to SDR adjustment with the settings above.
  Export a second float FITS while picture HDR is still on. Then turn
  picture HDR off and export the final picture as JPEG.
- **Compression map.** Compare the two float renders at matching pixels.
  For the neutral channel, undo the extended sRGB transfer curve and take
  log2(light before / light after), flooring both light values at 1e-7.
  Over the dedicated SDR rendition dimmed to 57% of its grayscale code value,
  mark reductions of at least 0.05 stop amber and at least 0.5 stop magenta.
  The maps isolate the adjustment; the change in picture HDR at export is
  excluded. No GUI overlay, resizing after export, or additional crop.

## Finished color pictures in the HDR guide · 2026-12-07

All four color treatments come from saved PSF Studio documents on
Supergateway, in the Starfront UltraCat 131 catalog (`db-93617230`).
Read-only copies supplied the figures. All crop coordinates below are in
export pixels, measured from the top left.

- **Heart of the Soul Nebula, revision 19**, document
  `96fbc543-a491-4ff9-95e5-9bc2d20d889e`. The record had no attached
  exports. Open the saved revision on a copy of its prepared tile store and
  sidecars in macOS PSF Studio (standalone bundle 0.15.0-dev). Keep the
  HOO, Foraxx nebula group, gray Hα stars, two stops of headroom and hidden
  HDR to SDR layer. Export Final picture to HDR AVIF and gain-map JPEG.
  On that local copy, show the existing HDR to SDR layer (Starts at 0.80,
  Scale 64 px, Detail 0), turn picture HDR off and export JPEG. All three
  `heart-foraxx-r19-*` exports are 9506 × 6288. The inline field is the SDR
  JPEG reduced to 1440 × 953. The `heart-r19-*-detail` figures show
  (3517, 1760, 2400, 1350) from the gain-map JPEG's primary image and the
  dedicated SDR JPEG respectively, reduced to 800 × 450.
- **SNR G132, revision 33**, document
  `0a05b391-089f-451b-8730-40cca7f90def`. The three `g132-ohs-r33-*`
  downloads are the original 9514 × 6293 archived files. The SHA-256
  hashes in the revision's export records begin `43e50d4e` for the AVIF,
  `0e549d5f` for the gain-map JPEG and `7f6f7d7a` for the SDR-only JPEG.
  The inline field is the SDR-only JPEG reduced to 1440 × 952. Extract the
  embedded gain plane from the gain-map JPEG with ExifTool's
  `-b -GainMapImage`. For both knot details crop (1600, 1100, 3200, 1800)
  from the SDR image and gain plane, then reduce to 800 × 450.
- **SNR G132, revision 229**, and **SNR G132 — SHO filaments, revision 4**
  (document `fbf3933a-2ddf-4e6f-bad9-0c5bc9c13c81`). Use the existing
  1024 × 677 project previews with SHA-256 prefixes `58d5d620` and
  `e1ac3556`. The first is OHS with its Color group at 15.09% opacity.
  The second is the saved SHO variant with separated stars excluded.
  Both have 2.5 stops of headroom. Convert the entire previews to WebP.

All inline WebPs use Lanczos filtering when reduced, quality 89 and the
source ICC profile when present. The grayscale gain-plane crop has no
contrast adjustment.


## Studio recipe, processing and workspace captures · 2026-12-11

Captured the complete macOS Studio window from the 0.15.5-labeled development
bundle in Applications. The bundle includes the interface from
[PSF Guard #1218](https://github.com/theatrus/psf-guard/pull/1218).
The figures were reduced to 1600 px wide in sRGB. Open a figure to
read the controls at that size. The gold reference is the open SNR G132
picture, revision 49. The other captures use local documents with snapshots
before edits. The two recipe confirmation figures show the pending decision.

| Figure | Source and reshoot state |
|---|---|
| `processing-blackpoint.jpg` | G132 gold, Starfront UltraCat 131. Add Black point above the composition. Compare the selected layer with the final picture. |
| `processing-color-noise-equalize.jpg` | G132 gold, Starfront UltraCat 131. Add Color noise reduction. Select the layer and show it with the final picture. |
| `processing-dark-structure.jpg` | G132 gold, Starfront UltraCat 131. Add Multiscale HDR, choose Dark structure, then compare the selected layer with the final picture. |
| `processing-glow-blackpoint.jpg` | G132 gold, Starfront UltraCat 131. Add Glow, set Amount 0.22, Radius 26 and Black point 0.21. |
| `processing-linear-fit.jpg` | G132 gold, Starfront UltraCat 131. Select Linear fit under Ha. Show this input with the final picture. |
| `processing-local-equalize.jpg` | G132 gold, Starfront UltraCat 131. Add Local histogram equalization and select its layer. |
| `processing-star-removal-after.jpg` | G132 gold, Starfront UltraCat 131. Select Star removal on Ha. Set Removes stars to After the stretch. |
| `recipes-add-to-picture.jpg` | G132 gold, Starfront UltraCat 131. Request Synthetic luminance in Add to this picture. Capture the change list and its confirmation. |
| `recipes-ha-oiii-stars.jpg` | G132 gold, Starfront UltraCat 131. Use Narrowband with stars colored from Ha and OIII. Select the Stars from Ha and OIII group. |
| `recipes-narrowband-core.jpg` | G132 gold, Starfront UltraCat 131. Use RGB with a narrowband core. Select its Bright core mask and show it beside the final picture. |
| `recipes-nb-synthetic-lum.jpg` | G132 gold, Starfront UltraCat 131. Use Narrowband with a synthetic luminance. Select Weighted sum after processing. |
| `recipes-sulfur-gold.jpg` | G132 gold, Starfront UltraCat 131. Capture the open saved G132 gold picture on Final picture with the expanded layer tree. |
| `stretch-link-with.jpg` | G132 gold, Starfront UltraCat 131. Select the first Stretch under Ha with OIII linked. |
| `tools-adjustment-menu.jpg` | G132 gold, Starfront UltraCat 131. Select Final picture and open the Adjustment menu under Combine. |
| `tools-canvas-strip.jpg` | G132 gold, Starfront UltraCat 131. Take the Crop tool in hand. Mark the tool rail alongside the canvas. |
| `tools-export-workspace.jpg` | G132 gold, Starfront UltraCat 131. Select Final picture and turn on HDR with two stops. Show the crop and export controls at right. |
| `tools-inspection-bar.jpg` | G132 gold, Starfront UltraCat 131. Select Final picture. Mark the layouts, rotation and inspection controls on the top bar. |
| `tools-linear-inspector.jpg` | G132 gold, Starfront UltraCat 131. Select Ha and show it beside the final picture. Keep the input inspector visible. |
| `tools-snr-loupe.jpg` | G132 gold, Starfront UltraCat 131. Show the OIII Signal to noise overlay and Loupe numbers. Sample near the bright knot. |
| `workspace-empty-edges.jpg` | G132 gold, Starfront UltraCat 131. Select the OIII Stack row. The inspector includes the status of the stack’s empty border. |
| `workspace-trimmed-crop.jpg` | G132 gold, Starfront UltraCat 131. Select Final picture and Trimmed. Keep the chosen crop and the canvas in view. |
| `mask-select-color.jpg` | G132 gold, Starfront UltraCat 131. Create a computed mask and set Select a color with hue 211, width 65 and soft edge 0.22. |
| `mask-grow-stars.jpg` | G132 gold, Starfront UltraCat 131. Use the red stars as the input to a computed mask. Set Grow by to 5 px and Smoothing to 2 px. |
| `mask-catalog-objects.jpg` | G132 gold, Starfront UltraCat 131. Create a catalog mask for LBN 648 and set Soft edge to 0.30. Use the mask and picture layout. |
| `math-color-mask.jpg` | G132 gold, Starfront UltraCat 131. Create a computed mask using hue and brightness expressions. Show its inspector beside the mask and picture. |
| `recipes-picture-setup.jpg` | Iris Nebula, Starfront UltraCat 131. In Picture setup choose LRGB with a Masked stretch. Capture the confirmation before clicking Use this recipe. Mark the confirmation button. |
| `iris-color-calibration.jpg` | Iris Nebula, Starfront UltraCat 131. Select Color calibration under R. Chroma LRGB and IMX455 mono match the rig’s filters and ASI6200MM Pro. Studio measured 188 calibration stars. |
| `recipes-weighted-sum.jpg` | Iris Nebula, Starfront UltraCat 131. On the calibrated Iris copy, apply LRGB with a super luminance and finish running the tools. Select the derived input’s Weighted sum. |
| `stretch-masked-compare.jpg` | Iris Nebula, Starfront UltraCat 131. Apply LRGB with a Masked stretch on the calibrated copy. Confirm the recipe and select the first Stretch under L. Mark the Stretch selector. |
| `stretch-bright-core-match.jpg` | Iris Nebula, Starfront UltraCat 131. On the calibrated LRGB super-luminance copy, add Second stretch for a bright core. Select the new layer and run Match at the edge. |
| `tools-stretch-inspector.jpg` | Iris Nebula, Starfront UltraCat 131. Select the first Stretch under L. Keep both the selected input and final color picture in view. |
| `processing-short-exposures.jpg` | Iris Nebula, Starfront UltraCat 131. Compare the Guard red stacks of 300 s and 120 s from project 1. Prepare both as the red channel in separate exposure groups. Select the 300-second Stack and set Fill from to R 120 s. Capture after the tools finish. |
| `step-export-crop.jpg` | Heart of the Soul Nebula, Starfront UltraCat 131. From a local copy of saved revision 19, select Final picture and Trimmed. Mark the crop choices and dimensions at right. |
| `tools-stacker-setup.jpg` | Heart of the Soul Nebula, Starfront UltraCat 131. On Open a picture, scan the 2026-11-05 light folder (26 OIII frames). Scroll to method, drizzle and frame selection. |
| `tools-stacker-details.jpg` | Heart of the Soul Nebula, Starfront UltraCat 131. On the same scan, scroll up to include the filter table, matching calibration counts and Automatic mode. |

## Tulip Nebula comparison on the Guard and Studio sites

The two 1800 × 1200 WebP images in `psf-studio/assets/tulip-hso-*.webp`
are model input and output previews. They come from the
[Seiza model guide](https://github.com/theatrus/seiza-server/tree/f53ae7b56ad0cb307d3e5218e2774c1f8ceab5e5/frontend/public/model-examples/trainer-mtf).
The Askar 107PHQ stack of Sh2-101 maps Hα, S II and O III to red, green
and blue. Seiza 0.72.5 ran Sharpen S102 with stars at 0.50, rest at 0.45
and rolloff at 1. Both previews use the same luminance stretch.

To refresh the pair, copy both original and sharpened WebPs from the
same guide revision. Keep the 2× view centered on the dust lanes with
the transform origin at 60% 65%. Check the 50% split and both endpoints
at 390 × 900 and 1440 × 900 on the Guard home page, its Studio page
and the Studio home page.

## Iris Steps movie and reference frames · December 28, 2026

- Source: Starfront UltraCat 131, NGC 7023, seven LRGB stacks from the saved
  neutral-sky Iris edit. This is a separate local workspace with 21 key
  frames. PSF Studio development build for theatrus/psf-guard#1411, based on
  6efe62dde. The Steps writer produced the movie directly from the document.
- State: HD, 24 fps, Fade, titles on, Step settings set to Changed. The
  viewport is the 1920 × 1080 video frame. There is no window capture or
  additional crop. The clips are iris-masks-hdr.mp4 (HDR10) and
  iris-masks-sdr.mp4 (H.264, SDR copy of the HDR render using the same
  Mobius mapping as the previous Iris movie). The poster is from 89 s.
- To repeat the comparison in processing.html, open Video → Steps.
  Use What the step edits for RGB Star stretch at 1.8×, with Before s at
  1.6. At 1.35× centered on pixel 5100, 3000, show the brightness mask
  of the Saturation adjustment, then the effect at 0.29 with Before s at
  1.6. From is 0, To is 0.035 and Softness is 0.085.
- Extract full frames from the SDR copy with ffmpeg, one JPEG per time
  using -q:v 1. Under psf-studio/assets, iris-steps-linear.jpg is 38.3 s,
  iris-steps-stars.jpg is 41.2 s, iris-steps-mask.jpg is 60 s,
  iris-steps-before.jpg is 63.4 s and iris-steps-after.jpg is 66.6 s.
  The labels in the movie identify the view and adjustment.
