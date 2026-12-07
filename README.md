# psf-guard-docs

The websites for [PSF Guard](https://psf-guard.com) and its desktop image
editor, [PSF Studio](https://psf.studio). Both products are developed in
[the PSF Guard repository](https://github.com/theatrus/psf-guard).

## Structure

This repository contains plain static HTML and CSS files with a dependency-free
Node build for shared website elements. The generated HTML is checked in, and
what is in the repository is exactly what is served.

```
index.html          PSF Guard landing page
studio/             PSF Studio product page for PSF Guard users
psf-studio/         Independent static root for psf.studio
psf-studio/guide.html       Step-by-step first-picture walkthrough
psf-studio/hdr.html         HDR editing, highlight compression and export examples
psf-studio/walkthroughs.html  Three target walkthroughs and an MCP-assisted edit
psf-studio/stretches.html   Stretch models, channel choices and worked comparisons
psf-studio/pixel-math.html  Expression syntax, functions, templates and worked examples
psf-studio/workspace.html   Workspace, file, canvas and keyboard reference
psf-studio/processing.html  Processing steps and adjustments
psf-studio/psf-studio-manual.pdf  All chapters as a printable manual
docs/               Documentation pages (shared sidebar nav)
docs/importing.html  FITS/XISF import, automatic import, quality backfill, and sync
docs/stacking.html   Stacks view, stacking method, automatic refresh
docs/calibration.html  Library, frame browser, nights and catalog maintenance
docs/calibration-grading.html  Frame grades and light coverage
docs/calibration-flats.html  Dust measurements and flat groups
docs/calibration-masters.html  Matching, masters and calibration settings
docs/wbpp.html       PixInsight WBPP runs from the server
docs/planning.html   Plans and the plan workspace; framing, activation, rigs and
                     collaboration have pages of their own
docs/storage.html    Storage folders, disk limits, processor shares, job queue
css/site.css        PSF Guard site theme
assets/             Logo/favicon (hand-authored SVG) + screenshots
scripts/build.mjs   Shared top bar and docs navigation generator
404.html            Not-found page (uses root-absolute paths)
```

## Publishing

The `main` branch contains the deployed content. The checked-in static files
are served as-is from the repository root and published to psf-guard.com by
external infrastructure. Configure the second hostname, psf.studio, to serve the
`psf-studio/` directory as its document root. Each hostname serves its own
`robots.txt` and `sitemap.xml`. Both sites can be served directly from the
checked-in files.

To preview each hostname locally, run these commands from the repository root
in separate terminals. Links between the sites point to their public domains.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
python3 -m http.server 8001 --bind 127.0.0.1 --directory psf-studio
```

Open [the Guard product page](http://127.0.0.1:8000/studio/) and
[the Studio site](http://127.0.0.1:8001/).

## Updating content

Follow the [documentation writing guide](CONTRIBUTING.md). It covers direct
instructions, natural wording, technical accuracy and checks before committing.

- Edit the Studio chapters in `psf-studio/*.html`. Run `npm run build` to
  refresh navigation and tables of contents. After changing the manual or
  its figures, run `npm run manual` and check the resulting PDF. This command
  prints from the same HTML chapters with headless Chrome. It uses Google
  Chrome on macOS or `chromium` on PATH elsewhere. Set `CHROME_BIN` to use
  a different Chrome or Chromium executable.
- Capture Studio figures from the native app and save them in
  `psf-studio/assets/`. Record the source window, build, view and crop in the
  [capture record](assets/screenshot-captures.md).
- Guard screenshots come from a live PSF Guard server or the main repository's
  `docs/` folder. Refresh one by replacing its file in `assets/`. Record each
  capture's source, UI state and reshoot steps in the
  [capture record](assets/screenshot-captures.md), alongside the image change.
- Run `npm run build` after modifying the shared top bar or documentation
  navigation, then commit the generated HTML files along with the template
  changes.
- After editing a stylesheet, run `npm run build` and commit the updated HTML.
  Both sites use a hash of the file contents in the stylesheet URL so browsers
  fetch the new CSS when they load the updated page.
- Run `npm run check` before publishing to verify that the checked-in HTML is
  in sync with the template and that local links and image references resolve.
- Feature and CLI documentation tracks the main repository's `README.md`
  file, while the screening documentation tracks `docs/SCREENING.md`.
- For a desktop release, update the version and the package links in the
  download sections of `index.html` and `psf-studio/index.html`. Check the URLs
  against the published assets. Windows uses the combined setup EXE on both
  sites. List Guard and Studio separately for macOS and Linux. Keep the Linux Studio
  installer available for opening project links from Guard.
- Other download links use `releases/latest/download/...` for the versionless CLI
  binaries and link to the releases page for versioned installers, so you
  do not need to update these on a normal release.

